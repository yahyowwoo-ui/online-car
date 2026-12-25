# Машины NITRO RUSH. Собственные формы: кузов строится гладкой поверхностью (carlib.py), детали — carparts.py.
# Запуск: blender -b --factory-startup -P scripts/make-cars.py -- [--render папка] [--only sport,coupe] [--draft]
# Пишет public/models/<имя>.glb (средняя и дальняя), <имя>-hi.glb (подробная) и blender/cars.blend.
import bpy, bmesh, json, math, os, struct, sys, time
T0 = time.time()
from mathutils import Matrix, Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from carlib import *
from carparts import *
from cardefs import CARS

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = lambda n: ARGV[ARGV.index(n) + 1] if n in ARGV else None
CLASSES = ['paint', 'coat', 'metal', 'matte', 'glass', 'lens', 'lamp', 'tail', 'reverse', 'amber']


def lin(v):
    v /= 255
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

# вершины группами по материалу; одинаковые вершины общие, нормали сглажены до угла 32°
def pack(parts, name):
    """parts: [(имя детали или None, Part)] → буферы и таблица диапазонов [класс, деталь, начало, длина]"""
    pos, nrm, col, idx, ranges, centers = [], [], [], [], [], {}
    data = {}
    for key, part in parts:
        bm, src, memo = part.bm, getattr(part, 'src', None), {}
        skin = {MI['line'], MI['black']}
        bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        bmesh.ops.dissolve_degenerate(bm, dist=2e-5, edges=bm.edges[:])
        bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
        bm.normal_update()
        around = {}
        for f in bm.faces:
            a = f.calc_area()
            for v in f.verts: around.setdefault(tuple(round(c, 4) for c in v.co), []).append((f.normal, a))
        lo, hi = [9] * 3, [-9] * 3
        for f in bm.faces:
            if f.calc_area() < 1e-9: continue
            cls, rgb = MATS[NAMES[f.material_index]]
            tri = []
            for v in f.verts:
                n = Vector()
                for g, a in around[tuple(round(c, 4) for c in v.co)]:
                    if g.dot(f.normal) > 0.85: n += g * a
                n = n.normalized() if n.length > 1e-12 else f.normal
                if src and f.material_index not in skin:
                    k = (v.index, f.index) if False else (tuple(round(c, 4) for c in v.co), tuple(round(c) for c in f.normal * 2))
                    if k not in memo: memo[k] = src.smooth_normal(v.co, f.normal)
                    n = memo[k] or n
                p = (v.co.x, v.co.z, -v.co.y)
                for i in range(3): lo[i], hi[i] = min(lo[i], p[i]), max(hi[i], p[i])
                tri.append((tuple(round(c, 4) for c in p), tuple(round(clamp(c, -1, 1) * 32767) for c in (n.x, n.z, -n.y)), tuple(round(lin(c) * 255) for c in rgb)))
            data.setdefault((CLASSES.index(cls), key), []).extend(tri)
        if key: centers[key] = [round((a + b) / 2, 3) for a, b in zip(lo, hi)]
    for (c, key) in sorted(data, key=lambda k: (k[0], k[1] or '')):
        ids, start = {}, len(idx)
        for v in data[c, key]:
            if v not in ids:
                ids[v] = len(pos) // 3
                pos.extend(v[0]); nrm.extend(v[1] + (0,)); col.extend(v[2] + (c * 28,))
            idx.append(ids[v])
        ranges.append([c, key or '', start, len(idx) - start])
    return dict(name=name, pos=pos, nrm=nrm, col=col, idx=idx, ranges=ranges, centers=centers)

def write_glb(file, nodes, extras):
    blob, views, accs, meshes, gn = b'', [], [], [], []
    def push(fmt, arr, typ, comp, target, stride=0, **kw):
        nonlocal blob
        d = struct.pack('<%d%s' % (len(arr), fmt), *arr)
        views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(d), target=target, **(dict(byteStride=stride) if stride else {})))
        accs.append(dict(bufferView=len(views) - 1, componentType=comp, count=len(arr) // dict(SCALAR=1, VEC3=3, VEC4=4)[typ] if not (stride and typ == 'VEC3') else len(arr) // 4, type=typ, **kw))
        blob += d + b'\0' * (-len(d) % 4)
        return len(accs) - 1
    for n in nodes:
        # координаты в 16 битах: точность 0,1 мм, файл вдвое легче
        P, S = n['pos'], 3.0
        q = [x for i in range(0, len(P), 3) for x in (*[max(-32767, min(32767, round(c / S * 32767))) for c in P[i:i + 3]], 0)]
        lo, hi = [min(q[i::4]) for i in range(3)], [max(q[i::4]) for i in range(3)]
        big = len(P) // 3 > 65535
        at_ = dict(POSITION=push('h', q, 'VEC3', 5122, 34962, stride=8, normalized=True, min=lo, max=hi), NORMAL=push('h', n['nrm'], 'VEC3', 5122, 34962, stride=8, normalized=True),
                   COLOR_0=push('B', n['col'], 'VEC4', 5121, 34962, normalized=True))
        meshes.append(dict(name=n['name'], primitives=[dict(attributes=at_, indices=push('I' if big else 'H', n['idx'], 'SCALAR', 5125 if big else 5123, 34963))]))
        gn.append(dict(name=n['name'], mesh=len(meshes) - 1, scale=[S, S, S], extras=dict(ranges=n['ranges'], centers=n['centers'], **(extras if n is nodes[0] else {}))))
    js = json.dumps(dict(asset=dict(version='2.0', generator='NITRO RUSH make-cars.py (Blender)', copyright='NITRO RUSH'), extensionsUsed=['KHR_mesh_quantization'], extensionsRequired=['KHR_mesh_quantization'],
                         scene=0, scenes=[dict(nodes=list(range(len(gn))))], nodes=gn, meshes=meshes, accessors=accs, bufferViews=views, buffers=[dict(byteLength=len(blob))]), separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    with open(file, 'wb') as h:
        h.write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(blob)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(blob), 0x004E4942) + blob)


def build(name, C, q):
    body = Body(C, q)
    r = C['R'] + C.get('gap', 0.045)
    for z in C['axle']: body.arch(z, r, C['hub'] - C['W'] * 0.62)
    extra = {}          # отрывные детали: имя → Part
    P = lambda k: extra.setdefault(k, Part())
    if q > 0.3: C['details'](body, P, q)
    body.part.src = body.part_lens.src = body
    parts = [(None, body.part), (None, body.part_well), (None, body.part_lens)]
    if q > 0.3:
        cab = C['cab']
        if q > 0.7:  # средняя модель видна издалека: у неё стёкла тёмные и салон не нужен
            parts.append((None, body.liner(cab[1] - 0.15, cab[0] + 0.1)))
            I = interior(C, P('steer'), **C.get('inside', {}))
            C['steer'] = I.steer
            parts.append((None, I))
    for part in getattr(extra.get('~'), 'kids', []): parts.append((None, part))
    extra.pop('~', None)
    parts += sorted(extra.items())
    return parts

def show(parts, name, loc):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    for _, p in parts:
        t = bpy.data.meshes.new('t')
        p.bm.to_mesh(t)
        bm.from_mesh(t)
        bpy.data.meshes.remove(t)
    bm.to_mesh(me)
    me.shade_smooth()
    me.set_sharp_from_angle(angle=0.55)
    for n in NAMES: me.materials.append(material(n, name))
    o = bpy.data.objects.new(name, me)
    o.location = loc
    bpy.context.scene.collection.objects.link(o)
    return o

SHOW = dict(sport=(190, 12, 16), coupe=(16, 60, 170), hatch=(235, 165, 10), sedan=(14, 110, 120), police=(238, 238, 236), jeep=(24, 92, 44), bus=(214, 92, 14))
def material(n, car):
    cls, rgb = MATS[n]
    key = n if cls != 'paint' else n + '_' + car.split('.')[0]
    m = bpy.data.materials.get(key)
    if m: return m
    m = bpy.data.materials.new(key)
    if cls == 'paint': rgb = [a * b / 255 for a, b in zip(SHOW.get(car, (180, 20, 20)), rgb)]
    m.use_nodes = True
    s = m.node_tree.nodes['Principled BSDF']
    c = [lin(v) for v in rgb] + [1]
    s.inputs['Base Color'].default_value = c
    m.diffuse_color = c
    met, rough, coat = dict(paint=(0.35, 0.32, 1), coat=(0, 0.3, 1), metal=(1, 0.2, 0), matte=(0, 0.75, 0), glass=(0, 0.03, 0), lens=(0, 0.02, 0), lamp=(0, 0.3, 0), tail=(0, 0.2, 0.6), reverse=(0, 0.2, 0.6), amber=(0, 0.2, 0.6))[cls]
    s.inputs['Metallic'].default_value, s.inputs['Roughness'].default_value, s.inputs['Coat Weight'].default_value = met, rough, coat
    if cls in ('glass', 'lens'):
        s.inputs['Alpha'].default_value = 0.55 if cls == 'glass' else 0.12
        m.surface_render_method = 'BLENDED'
    if cls in ('lamp', 'tail'):
        s.inputs['Emission Color'].default_value = c
        s.inputs['Emission Strength'].default_value = 1.5 if cls == 'lamp' else 0.8
    return m


bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
only, cars = opt('--only'), []
for name, C in CARS.items():
    if only and name not in only.split(','): continue
    hubs = [[s * C['hub'], C['R'], z] for z in C['axle'] for s in (1, -1)]
    lod = {}
    for tag, q in (('hi', 1.0), ('body', 0.42), ('far', 0.17)):
        if '--draft' in ARGV and tag != 'hi': continue
        lod[tag] = build(name, C, q)
    whi, cal = wheel(C['R'], C['W'], C['rim'], 1.0)
    if '--draft' not in ARGV:
        wlo, _ = wheel(C['R'], C['W'], C['rim'], 0.4)
        far = lod['far']
        for z in C['axle']:
            t = Part()
            t.lathe((C['hub'], C['R'], z), [(-C['W'] / 2, C['R'], 'rubber'), (C['W'] / 2, C['R'], 'rubber'), (C['W'] / 2, C['R'] * 0.66, 'steel')], 10, 'x', mirror=True)
            far.append((None, t))
        mid, fr, wl = pack(lod['body'], 'body'), pack(far, 'far'), pack([(None, wlo)], 'wheel')
        hi, wh, ca = pack(lod['hi'], 'body'), pack([(None, whi)], 'wheel'), pack([(None, cal)], 'caliper')
        P = hi['pos']
        size = [round(max(P[a::3]) - min(P[a::3]), 3) for a in range(3)]
        ex = dict(R=C['R'], wheels=hubs, size=size, roof=C['roofy'], cab=C['cab'][0], **{k: C[k] for k in ('exhaust', 'plateF', 'plateR', 'flag', 'steer', 'gauge', 'media') if k in C})
        d = os.path.join(ROOT, 'public', 'models')
        write_glb(os.path.join(d, name + '.glb'), [mid, wl, fr], ex)
        write_glb(os.path.join(d, name + '-hi.glb'), [hi, wh, ca], ex)
        T = lambda n: len(n['idx']) // 3
        print('CAR', name, 'hi', T(hi), '+4x', T(wh), '| body', T(mid), 'wheel', T(wl), 'far', T(fr), '| KB', *[os.path.getsize(os.path.join(d, name + s + '.glb')) // 1024 for s in ('', '-hi')], 'size', size, 'parts', sorted(hi['centers']))
    else:
        print('CAR', name, 'faces', sum(len(p.bm.faces) for _, p in lod['hi']))
    X = len(cars) * 3.4
    obs = [show(lod['hi'], name, (X, 0, 0))]
    for k, h in enumerate(hubs):
        for j, w in enumerate((whi, cal)):
            o = show([(None, w)], name + '.w%d%d' % (k, j), Vector((X, 0, 0)) + B(*h))
            o.rotation_euler.z = math.pi if h[0] < 0 else 0
            obs.append(o)
    print('T', name, round(time.time() - T0), flush=True)
    cars.append((name, obs, X))

if not only:
    os.makedirs(os.path.join(ROOT, 'blender'), exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(ROOT, 'blender', 'cars.blend')), compress=True)

out = opt('--render')
if out:
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE'
    sc.eevee.taa_render_samples = 16
    sc.view_settings.view_transform = 'AgX'
    w = sc.world = bpy.data.worlds.new('w')
    w.use_nodes = True
    N, L = w.node_tree.nodes, w.node_tree.links
    # студия: светлый верх, тёмный пол и яркие полосы ламп — по отражениям видно форму
    tc, sep, ramp = N.new('ShaderNodeTexCoord'), N.new('ShaderNodeSeparateXYZ'), N.new('ShaderNodeValToRGB')
    L.new(tc.outputs['Generated'], sep.inputs[0]); L.new(sep.outputs['Z'], ramp.inputs[0]); L.new(ramp.outputs[0], N['Background'].inputs[0])
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0.0, (0.05, 0.05, 0.055, 1)
    e[1].position, e[1].color = 1.0, (0.5, 0.55, 0.62, 1)
    for p, c in ((0.02, 0.12), (0.06, 0.55), (0.3, 0.75), (0.55, 0.35), (0.62, 1.6), (0.75, 1.6), (0.8, 0.4)):
        x = e.new(p); x.color = (c, c, c * 1.03, 1)
    N['Background'].inputs[1].default_value = 0.9
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.rotation_euler = 3, (0.7, 0.25, 0.6)
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    sc.camera, cam.data.lens = cam, 62
    views = dict(f=(0.62, 1.35, 9.2), r=(math.pi - 0.6, 1.5, 9.2), s=(math.pi / 2, 0.75, 10.2), b=(math.pi, 1.7, 8.6), n=(0.0, 1.1, 8.8), t=(0.5, 6.4, 7.0))
    sc.render.resolution_x, sc.render.resolution_y = 760, 440
    if '--thumb' in ARGV:  # картинки для списка машин: прозрачный фон
        sc.render.film_transparent = True
        sc.render.resolution_x, sc.render.resolution_y = 624, 336
        N['Background'].inputs[1].default_value = 1.5
        views = dict(m=(0.85, 1.5, 8.6))
    for name, obs, X in cars:
        for _, o2, _ in cars:
            for o in o2: o.hide_render = o2 is not obs
        for v, (yaw, h, dist) in views.items():
            if opt('--views') and v not in opt('--views'): continue
            a = Vector((X + math.sin(yaw) * dist, -math.cos(yaw) * dist, h))
            cam.location = a
            cam.rotation_euler = (Vector((X, 0, 0.58 if name not in ('jeep', 'bus') else 0.98)) - a).to_track_quat('-Z', 'Y').to_euler()
            sc.render.filepath = os.path.join(out, f'{name}-{v}.png')
            bpy.ops.render.render(write_still=True)

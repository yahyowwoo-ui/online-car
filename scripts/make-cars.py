# Свои машины игры, сделанные в Blender. Все формы заданы здесь, чужих моделей нет.
# Запуск: blender -b --factory-startup -P scripts/make-cars.py -- [--render папка] [--only sport,coupe]
# Пишет public/models/<имя>.glb и blender/cars.blend (его можно открыть и посмотреть).
# Координаты как в игре: X — влево, Y — вверх, Z — вперёд; в Blender это (x, -z, y).
# Узлы GLB: body, wheel (наружная сторона +X), far. COLOR_0 — линейный цвет, _PAINT — оттенок краски (0 = не красится).
import bpy, bmesh, json, math, os, struct, sys
from mathutils import Matrix, Vector

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ARGV = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = lambda n: ARGV[ARGV.index(n) + 1] if n in ARGV else None

# материал: (цвет sRGB, оттенок краски)
MATS = {
    'paint': ((255, 255, 255), 1.0), 'paint2': ((255, 255, 255), 0.7),
    'white': ((243, 241, 234), 0), 'stripe': ((246, 244, 238), 0), 'blue': ((30, 74, 168), 0),
    'line': ((26, 27, 32), 0), 'dark': ((46, 48, 55), 0), 'black': ((17, 18, 21), 0),
    'glass': ((44, 70, 94), 0), 'chrome': ((196, 201, 208), 0), 'steel': ((122, 127, 136), 0),
    'lamp': ((255, 246, 212), 0), 'amber': ((255, 150, 32), 0), 'tail': ((196, 26, 24), 0),
    'tire': ((30, 31, 35), 0), 'rim': ((206, 210, 216), 0), 'rimd': ((74, 78, 87), 0),
    'wood': ((178, 116, 62), 0), 'case': ((150, 62, 44), 0), 'board': ((255, 201, 31), 0),
}
# блеск: сколько неба отражает материал (пишется в альфу цвета, читает car.js)
GLOSS = dict(paint=0.8, paint2=0.6, white=0.7, stripe=0.8, blue=0.8, glass=1, chrome=1, steel=0.6, rim=0.8, rimd=0.5, lamp=0.7, tail=0.6, amber=0.5, black=0.12, dark=0.15, board=0.6)
NAMES = list(MATS)
MI = {n: i for i, n in enumerate(NAMES)}
B = lambda x, y, z: Vector((x, -z, y))
lerp = lambda a, b, t: a + (b - a) * t


def outward(bm):
    bm.normal_update()  # без этого после сдвига вершин стороны считаются по старым нормалям
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.normal_update()


class Part:
    def __init__(self):
        self.bm = bmesh.new()

    def face(self, pts, mat):
        f = self.bm.faces.new([self.bm.verts.new(B(*p)) for p in pts])
        f.material_index = MI[mat]
        return f

    def add(self, bm):
        me = bpy.data.meshes.new('t')
        bm.to_mesh(me)
        bm.free()
        self.bm.from_mesh(me)
        bpy.data.meshes.remove(me)

    # коробка; bev — фаска, tz/tx — во сколько раз сужен верх, rx — наклон вокруг X, mirror — такая же справа
    def box(self, c, s, mat, bev=0, tx=1, tz=1, rx=0, mirror=False):
        for sg in ((1, -1) if mirror else (1,)):
            bm = bmesh.new()
            bmesh.ops.create_cube(bm, size=1)
            for v in bm.verts:
                x, y, z = v.co.x * s[0], v.co.z * s[1], -v.co.y * s[2]
                if y > 0:
                    x, z = x * tx, z * tz
                y, z = y * math.cos(rx) - z * math.sin(rx), y * math.sin(rx) + z * math.cos(rx)
                v.co = B(x + c[0] * sg, y + c[1], z + c[2])
            if bev:
                bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=1, affect='EDGES', clamp_overlap=True)
            for f in bm.faces:
                f.material_index = MI[mat]
            outward(bm)
            self.add(bm)

    # цилиндр; axis: x (колесо, вырез) или z (фары, выхлоп)
    def cyl(self, c, r, l, mat, seg=12, axis='z', r2=None, mirror=False, cap=None):
        for sg in ((1, -1) if mirror else (1,)):
            bm = bmesh.new()
            bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=l)
            for f in bm.faces:
                f.material_index = MI[cap if cap and len(f.verts) > 4 else mat]
            for v in bm.verts:
                x, y, z = v.co
                q = (z * sg, y, x) if axis == 'x' else (x, y, z)
                v.co = B(q[0] + c[0] * sg, q[1] + c[1], q[2] + c[2])
            outward(bm)
            self.add(bm)


# ---------- кузов: сечения вдоль Z ----------
# станция: (z, низ, верх, полуширина, высота ребра на боку)
STR = 0.17  # полуширина полосы на капоте
SUB = (3, 2, 3, 2)  # на сколько граней делим верх, плечо, верх и низ борта
def ring(st, tuck, shoulder, crown):
    z, yb, yt, w, ym = st
    sh = min(shoulder, (yt - yb) * 0.3)
    half = [(STR, yt + crown), (w - 0.13, yt), (w - 0.025, yt - sh), (w, ym), (w - tuck, yb)]
    # сечение скругляем сплайном через опорные точки; src — к какому участку относится каждая грань
    pts, src = [half[0]], []
    for i in range(4):
        a, b, c, d = half[max(0, i - 1)], half[i], half[i + 1], half[min(4, i + 2)]
        m = SUB[i]
        for j in range(1, m + 1):
            t = j / m
            pts.append(tuple(0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3) for q in (0, 1)))
            src.append(i)
    return [(-x, y, z) for x, y in reversed(pts)] + [(x, y, z) for x, y in pts], [3 - i for i in reversed(src)] + [4] + [5 + i for i in src] + [9]

# плавная линия кузова: промежуточные сечения по монотонному кубическому сплайну (без «волн» и перелётов)
def smooth(sts, step=0.2):
    sts = sorted(sts, key=lambda s: s[0])
    zs, n = [s[0] for s in sts], len(sts)
    def tang(q):
        h = [zs[i + 1] - zs[i] for i in range(n - 1)]
        d = [(sts[i + 1][q] - sts[i][q]) / h[i] for i in range(n - 1)]
        m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]) for i in range(1, n - 1)] + [d[-1]]
        return m
    M = {q: tang(q) for q in range(1, 5)}
    out = []
    for i in range(n - 1):
        h = zs[i + 1] - zs[i]
        k = max(1, round(h / step))
        for j in range(k):
            t = j / k
            out.append((zs[i] + h * t,) + tuple((2 * t ** 3 - 3 * t * t + 1) * sts[i][q] + (t ** 3 - 2 * t * t + t) * h * M[q][i] + (3 * t * t - 2 * t ** 3) * sts[i + 1][q] + (t ** 3 - t * t) * h * M[q][i + 1] for q in range(1, 5)))
    return (out + [sts[-1]])[::-1]

def at(sts, z):
    for a, b in zip(sts, sts[1:]):
        if b[0] <= z <= a[0]:
            t = (a[0] - z) / (a[0] - b[0])
            return tuple(lerp(p, q, t) for p, q in zip(a, b))
    raise ValueError(z)

def hull(p, C, low=False):
    sts = [tuple(s) for s in C['body']]
    lines = []
    if not low:
        sts = smooth(sts)
        for z in C.get('doors', []):
            lines.append((z + 0.009, z - 0.009))
            sts += [at(sts, z + 0.009), at(sts, z - 0.009)]
            sts.sort(key=lambda s: -s[0])
        sts.sort(key=lambda s: -s[0])
    bm = bmesh.new()
    global SUB
    SUB = (1, 1, 1, 1) if low else (3, 2, 3, 2)
    rg = [ring(s, C.get('tuck', 0.07), C.get('shoulder', 0.07), C.get('crown', 0.03)) for s in sts]
    seg = rg[0][1]
    rs = [[bm.verts.new(B(*q)) for q in r[0]] for r in rg]
    n = len(rs[0])
    low_m, belt = C.get('low', 'paint'), C.get('side', 'paint')
    for i in range(len(rs) - 1):
        a, b = rs[i], rs[i + 1]
        door = any(abs(sts[i][0] - u) < 1e-5 and abs(sts[i + 1][0] - v) < 1e-5 for u, v in lines)
        for q in range(n):
            k = seg[q]
            f = bm.faces.new((a[q], b[q], b[(q + 1) % n], a[(q + 1) % n]))
            m = 'paint'
            if k in (0, 8):
                m = low_m
            elif k in (1, 7):
                m = belt
            elif k == 4 and C.get('stripe'):
                m = 'stripe'
            elif k == 9:
                m = 'black'
            if door and k in (0, 1, 7, 8):
                m = 'line'
            f.material_index = MI[m]
    bm.faces.new(rs[0]).material_index = MI[C.get('nose', 'paint')]
    bm.faces.new(rs[-1]).material_index = MI[C.get('tailcap', 'paint')]
    outward(bm)
    p.add(bm)

# ---------- кабина: стёкла в рамках ----------
# bot/top — точки по Z спереди назад; окна сбоку между соседними точками
def cabin(p, K, low=False):
    bm = bmesh.new()
    bot, top, yb, yr, wb, wr = K['bot'], K['top'], K['yb'], K['yr'], K['wb'], K['wr']
    n = len(bot)
    yb = yb if isinstance(yb, (list, tuple)) else [yb] * n
    yr = yr if isinstance(yr, (list, tuple)) else [yr] * n
    roof, frame = K.get('roof', 'paint'), K.get('frame', 'paint')
    V = {}
    for i in range(n):
        for s in (1, -1):
            V['b', i, s] = bm.verts.new(B(wb * s, yb[i], bot[i]))
            V['t', i, s] = bm.verts.new(B(wr * s, yr[i], top[i]))
    G = MI['glass']
    solid = K.get('solid', [])
    def add(ks, m):
        f = bm.faces.new([V[k] for k in ks])
        f.material_index = m
        return f
    add((('b', 0, 1), ('b', 0, -1), ('t', 0, -1), ('t', 0, 1)), G)
    add((('b', n - 1, -1), ('b', n - 1, 1), ('t', n - 1, 1), ('t', n - 1, -1)), G)
    rf = []
    for i in range(n - 1):
        for s in (1, -1):
            add((('b', i, s), ('t', i, s), ('t', i + 1, s), ('b', i + 1, s)), MI[frame] if i in solid else G)
        rf.append(add((('t', i, 1), ('t', i, -1), ('t', i + 1, -1), ('t', i + 1, 1)), MI[roof]))
    outward(bm)
    if any(f.normal.z < 0 for f in rf):  # открытая снизу оболочка: крыша должна смотреть вверх
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    if not low:
        ed = {e for f in rf for e in f.edges if len([g for g in e.link_faces if g in rf]) == 1}
        bmesh.ops.bevel(bm, geom=list(ed), offset=K.get('bev', 0.06) * 1.5, segments=3, profile=0.6, affect='EDGES', material=MI[roof])
        gl = [f for f in bm.faces if f.material_index == G]
        r = bmesh.ops.inset_individual(bm, faces=gl, thickness=K.get('pillar', 0.045), depth=-0.012, use_even_offset=True)
        for f in r['faces']:
            f.material_index = MI[frame]
    p.add(bm)


def boolean_cut(p, cutter):
    def ob(bm, name):
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        for m in NAMES:
            me.materials.append(bpy.data.materials.get(m) or bpy.data.materials.new(m))
        o = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(o)
        return o
    a, b = ob(p.bm, 'a'), ob(cutter.bm, 'b')
    m = a.modifiers.new('cut', 'BOOLEAN')
    m.operation, m.object, m.solver = 'DIFFERENCE', b, 'MANIFOLD'
    me = bpy.data.meshes.new_from_object(a.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    p.bm.clear()
    p.bm.from_mesh(me)
    for o in (a, b):
        bpy.data.objects.remove(o)


# накладка над колесом
def arch(p, x, y, z, r0, r1, x0, x1, mat, a0=0.02, seg=16):
    for sg in (1, -1):
        bm = bmesh.new()
        rows = []
        for i in range(seg + 1):
            a = lerp(a0, math.pi - a0, i / seg)
            cs, sn = math.cos(a), math.sin(a)
            f = min(1, 0.35 + 1.3 * max(0, sn))  # к низу накладка прижимается к кузову
            X1 = lerp(x0 + 0.06, x1, f)
            rows.append([bm.verts.new(B(sg * X, y + r * sn, z + r * cs)) for r, X in ((r0, x0), (r0, X1), (lerp(r0 + 0.02, r1, f), X1 - 0.03 * f), (lerp(r0 + 0.03, r1 + 0.02, f), x0))])
        for a, b in zip(rows, rows[1:]):
            for k in range(4):
                bm.faces.new((a[k], b[k], b[(k + 1) % 4], a[(k + 1) % 4]))
        bm.faces.new(rows[0])
        bm.faces.new(rows[-1])
        for f in bm.faces:
            f.material_index = MI[mat]
        outward(bm)
        p.add(bm)


# ---------- колесо ----------
def wheel(R, W, style):
    p, bm = Part(), bmesh.new()
    seg = 24
    x = W / 2
    rr = R * style.get('rim', 0.68)
    prof = [(-x, R * 0.55, 'black'), (-x, R * 0.93, 'tire'), (-x + 0.03, R, 'tire'), (x - 0.03, R, 'tire'), (x, R * 0.93, 'tire'),
            (x, rr + 0.02, 'tire'), (x - 0.01, rr, 'rim'), (x - 0.075, rr * 0.92, 'rimd')]
    rows = [[bm.verts.new(B(px, r * math.cos(i * 2 * math.pi / seg), r * math.sin(i * 2 * math.pi / seg))) for i in range(seg)] for px, r, _ in prof]
    for j in range(len(rows) - 1):
        for i in range(seg):
            f = bm.faces.new((rows[j][i], rows[j][(i + 1) % seg], rows[j + 1][(i + 1) % seg], rows[j + 1][i]))
            f.material_index = MI[prof[j + 1][2]]
    bm.faces.new(rows[-1]).material_index = MI['black']
    bm.faces.new(rows[0]).material_index = MI['black']
    outward(bm)
    p.add(bm)
    p.cyl((x - 0.07, 0, 0), rr * 0.66, 0.02, 'steel', 20, 'x')  # тормозной диск
    p.cyl((x - 0.055, 0, 0), rr * 0.3, 0.02, 'black', 12, 'x')
    n, col, wd = style.get('n', 5), style.get('col', 'rim'), style.get('w', 0.3)
    if style.get('disc'):  # гладкий колпак
        p.cyl((x - 0.045, 0, 0), rr * 0.93, 0.05, col, 14, 'x', r2=rr * 0.7)
        p.cyl((x - 0.012, 0, 0), rr * 0.36, 0.04, 'chrome', 8, 'x', r2=rr * 0.24)
        return p
    for i in range(n):
        a = i * 2 * math.pi / n
        bm = bmesh.new()
        q = []
        for r, w, dx in ((rr * 0.1, wd * rr * 0.5, -0.012), (rr * 0.97, wd * rr * 0.72, -0.02)):
            for s in (1, -1):
                for d in (0, -0.05):
                    q.append(bm.verts.new(B(x + dx + d, r * math.cos(a) - s * w / 2 * math.sin(a), r * math.sin(a) + s * w / 2 * math.cos(a))))
        for k in ((0, 2, 6, 4), (0, 4, 5, 1), (2, 3, 7, 6)):
            bm.faces.new([q[j] for j in k]).material_index = MI[col]
        outward(bm)
        c = Vector((x - 0.03, 0, 0))
        for f in bm.faces:
            m = f.calc_center_median()
            axis = B(x - 0.04, m.z, -m.y)
            mid = sum((v.co for v in bm.verts), Vector()) / 8
            if f.normal.dot(m - mid) < 0:
                f.normal_flip()
        p.add(bm)
    p.cyl((x - 0.008, 0, 0), rr * 0.24, 0.035, style.get('cap', 'dark'), 8, 'x', r2=rr * 0.17)
    return p


# ---------- описания машин ----------
def mirrors(p, x, y, z, mat='paint'):
    p.box((x + 0.03, y - 0.03, z), (0.12, 0.03, 0.05), 'dark', mirror=True)
    p.box((x + 0.12, y + 0.02, z), (0.13, 0.1, 0.1), mat, 0.02, mirror=True)
    p.box((x + 0.12, y + 0.02, z - 0.052), (0.1, 0.07, 0.01), 'glass', mirror=True)

def handles(p, x, y, zs, mat='line'):
    for z in zs:
        p.box((x, y, z), (0.03, 0.028, 0.15), mat, mirror=True)

def d_sport(p):
    p.box((0, 0.2, 2.2), (1.72, 0.05, 0.3), 'dark', 0.015)                      # сплиттер
    p.box((0, 0.33, 2.24), (0.8, 0.13, 0.06), 'black')
    p.box((0.66, 0.33, 2.235), (0.3, 0.15, 0.06), 'black', mirror=True)
    p.box((0.63, 0.485, 2.2), (0.46, 0.055, 0.1), 'lamp', 0.015, mirror=True)     # узкие фары
    p.box((0.63, 0.445, 2.215), (0.48, 0.03, 0.09), 'line', mirror=True)
    p.box((0.45, 0.812, 1.55), (0.3, 0.03, 0.26), 'line', rx=0.29, mirror=True)   # жабры на капоте
    p.box((0.985, 0.55, -0.62), (0.07, 0.27, 0.4), 'black', 0.02, tz=0.6, mirror=True)  # воздухозаборники
    p.box((0.915, 0.215, -0.02), (0.12, 0.11, 1.72), 'dark', 0.02, mirror=True)
    for z in (-1.2, -1.42, -1.64):
        p.box((0, 0.93 - (abs(z) - 1.2) * 0.16, z), (0.86, 0.03, 0.12), 'line', rx=-0.25)
    p.box((0, 0.67, -2.2), (1.72, 0.13, 0.06), 'line')
    p.box((0.62, 0.68, -2.225), (0.42, 0.06, 0.05), 'tail', 0.01, mirror=True)
    p.box((0, 0.3, -2.17), (1.5, 0.2, 0.18), 'dark', 0.02)
    for x in (-0.45, -0.15, 0.15, 0.45):
        p.box((x, 0.24, -2.24), (0.03, 0.14, 0.14), 'black')
    p.cyl((0.3, 0.44, -2.22), 0.065, 0.12, 'chrome', 10, mirror=True, cap='black')
    p.box((0.62, 0.95, -1.98), (0.05, 0.26, 0.2), 'dark', tz=0.7, mirror=True)
    p.box((0, 1.09, -2.02), (1.86, 0.045, 0.36), 'paint', 0.015, rx=-0.09)
    p.box((0.93, 1.09, -2.02), (0.035, 0.17, 0.4), 'dark', 0.01, mirror=True)
    mirrors(p, 0.76, 0.84, 0.62)
    handles(p, 0.985, 0.66, (-0.28,))

def d_coupe(p):
    p.box((0, 0.36, 2.25), (1.76, 0.12, 0.14), 'chrome', 0.03)
    p.box((0, 0.24, 2.18), (1.6, 0.13, 0.16), 'dark', 0.02)
    p.box((0, 0.6, 2.215), (1.62, 0.25, 0.08), 'black', 0.02)
    p.box((0, 0.6, 2.255), (0.78, 0.022, 0.03), 'chrome')
    p.box((0, 0.67, 2.255), (0.78, 0.014, 0.03), 'steel')
    p.box((0, 0.53, 2.255), (0.78, 0.014, 0.03), 'steel')
    p.cyl((0.62, 0.6, 2.25), 0.125, 0.08, 'chrome', 14, mirror=True)
    p.cyl((0.62, 0.6, 2.28), 0.1, 0.05, 'lamp', 14, r2=0.085, mirror=True)
    p.box((0.62, 0.36, 2.325), (0.16, 0.05, 0.02), 'amber', mirror=True)
    p.box((0, 0.93, 1.15), (0.6, 0.09, 0.6), 'paint', 0.03, tx=0.85, tz=0.8)      # воздухозаборник на капоте
    p.box((0, 0.935, 1.44), (0.42, 0.045, 0.06), 'black')
    p.box((0.875, 0.235, 0.04), (0.08, 0.08, 1.72), 'chrome', 0.015, mirror=True)
    p.box((0, 0.66, -2.225), (1.6, 0.2, 0.06), 'line')
    for x in (0.4, 0.55, 0.7):
        p.box((x, 0.66, -2.255), (0.11, 0.15, 0.05), 'tail', 0.012, mirror=True)
    p.box((0, 0.37, -2.24), (1.74, 0.12, 0.13), 'chrome', 0.03)
    p.box((0, 0.25, -2.16), (1.5, 0.12, 0.14), 'dark')
    p.cyl((0.5, 0.24, -2.24), 0.055, 0.16, 'chrome', 10, mirror=True, cap='black')
    p.box((0, 0.955, -2.14), (1.62, 0.09, 0.2), 'paint', 0.025, tz=0.5)
    mirrors(p, 0.8, 0.93, 0.5)
    handles(p, 0.96, 0.75, (-0.5,), 'chrome')

    p.box((0, 1.329, -0.185), (0.34, 0.016, 0.475), 'stripe', rx=0.104)
    p.box((0, 1.329, -0.69), (0.34, 0.016, 0.545), 'stripe', rx=-0.089)
    p.box((0, 0.976, 1.15), (0.34, 0.012, 0.42), 'stripe')

def d_hatch(p):
    p.box((0, 0.27, 2.03), (1.7, 0.2, 0.14), 'dark', 0.03)
    p.box((0, 0.3, 2.1), (0.9, 0.11, 0.03), 'black')
    p.box((0, 0.17, 2.05), (1.56, 0.03, 0.18), 'tail')
    p.box((0, 0.61, 2.045), (1.0, 0.09, 0.04), 'black', 0.01)
    p.box((0, 0.572, 2.06), (1.0, 0.018, 0.03), 'tail')
    p.box((0.66, 0.62, 2.02), (0.36, 0.16, 0.1), 'line', 0.03, mirror=True)
    p.box((0.62, 0.62, 2.07), (0.14, 0.1, 0.04), 'lamp', 0.02, mirror=True)
    p.box((0.77, 0.62, 2.065), (0.1, 0.1, 0.04), 'lamp', 0.02, mirror=True)
    p.box((0.68, 0.34, 2.105), (0.14, 0.07, 0.03), 'lamp', mirror=True)
    p.box((0.875, 0.205, 0.01), (0.1, 0.1, 1.6), 'dark', 0.02, mirror=True)
    p.box((0, 1.468, -1.66), (1.2, 0.045, 0.44), 'black', 0.015, rx=0.1)           # спойлер на крыше
    p.box((0.42, 1.43, -1.55), (0.06, 0.1, 0.24), 'black', 0.01, mirror=True)       # и его опоры
    p.box((0.7, 0.8, -2.0), (0.24, 0.3, 0.08), 'line', 0.03, mirror=True)
    p.box((0.7, 0.8, -2.03), (0.17, 0.22, 0.06), 'tail', 0.03, mirror=True)
    p.box((0.7, 0.8, -2.055), (0.17, 0.05, 0.03), 'white', mirror=True)
    p.box((0, 0.29, -1.99), (1.68, 0.24, 0.14), 'dark', 0.03)
    p.cyl((0.13, 0.24, -2.07), 0.06, 0.12, 'chrome', 10, mirror=True, cap='black')
    p.box((0, 1.5, -1.0), (0.03, 0.08, 0.12), 'black', tz=0.4)
    mirrors(p, 0.78, 0.96, 0.66, 'black')
    handles(p, 0.95, 0.77, (-0.42,))

def d_sedan(p, police=False):
    p.box((0, 0.32, 2.27), (1.78, 0.22, 0.12), 'paint2' if not police else 'dark', 0.035)
    p.box((0, 0.27, 2.325), (1.1, 0.09, 0.03), 'black')
    p.box((0, 0.6, 2.275), (0.84, 0.24, 0.05), 'chrome', 0.02)
    p.box((0, 0.6, 2.295), (0.76, 0.17, 0.04), 'black', 0.01)
    for x in (-0.28, -0.14, 0, 0.14, 0.28):
        p.box((x, 0.6, 2.312), (0.02, 0.17, 0.02), 'chrome')
    p.box((0.68, 0.62, 2.245), (0.42, 0.15, 0.08), 'line', 0.02, mirror=True)
    p.box((0.66, 0.62, 2.28), (0.3, 0.09, 0.04), 'lamp', 0.015, mirror=True)
    p.box((0.85, 0.62, 2.27), (0.06, 0.09, 0.04), 'amber', mirror=True)
    p.box((0.892, 0.235, 0.02), (0.08, 0.08, 1.84), 'chrome' if not police else 'dark', 0.015, mirror=True)
    p.box((0.62, 0.74, -2.255), (0.5, 0.14, 0.07), 'line', 0.02, mirror=True)
    p.box((0.62, 0.74, -2.28), (0.42, 0.085, 0.05), 'tail', 0.015, mirror=True)
    p.box((0, 0.74, -2.262), (0.78, 0.03, 0.05), 'chrome')
    p.box((0, 0.32, -2.26), (1.78, 0.22, 0.12), 'paint2' if not police else 'dark', 0.035)
    p.box((0, 0.23, -2.3), (1.2, 0.08, 0.05), 'black')
    p.cyl((0.6, 0.22, -2.3), 0.05, 0.1, 'chrome', 10, mirror=True, cap='black')
    mirrors(p, 0.82, 0.97, 0.72, 'paint' if not police else 'black')
    handles(p, 0.965, 0.78, (0.0, -0.82), 'chrome')
    if police:
        p.box((0.3, 0.52, 2.4), (0.05, 0.46, 0.05), 'black', 0.01, mirror=True)     # кенгурятник
        p.box((0, 0.7, 2.41), (0.9, 0.05, 0.05), 'black', 0.01)
        p.box((0, 0.45, 2.41), (0.9, 0.05, 0.05), 'black', 0.01)
        p.box((0, 1.5, -0.12), (1.06, 0.05, 0.34), 'black', 0.015)                  # основание мигалки
        p.box((0, 1.575, -0.12), (0.05, 0.1, 0.3), 'chrome')

def d_jeep(p):
    p.box((0, 0.5, 2.2), (1.86, 0.2, 0.22), 'dark', 0.04)
    p.box((0, 0.5, 2.32), (0.5, 0.1, 0.04), 'steel', 0.01)
    p.cyl((0.3, 0.47, 2.32), 0.035, 0.08, 'tail', 6, mirror=True)
    p.box((0, 0.83, 2.115), (1.66, 0.3, 0.06), 'black', 0.02)
    for x in (-0.33, -0.2, -0.07, 0.07, 0.2, 0.33):
        p.box((x, 0.83, 2.15), (0.065, 0.24, 0.03), 'paint')
    p.cyl((0.62, 0.84, 2.14), 0.13, 0.06, 'chrome', 12, mirror=True)
    p.cyl((0.62, 0.84, 2.17), 0.105, 0.05, 'lamp', 12, r2=0.09, mirror=True)
    p.box((0.8, 0.64, 2.14), (0.13, 0.05, 0.05), 'amber', mirror=True)
    p.box((0, 1.128, 1.36), (0.74, 0.05, 0.86), 'paint2', 0.018, rx=0.05)
    p.box((0.2, 1.156, 1.4), (0.16, 0.012, 0.34), 'line', rx=0.05, mirror=True)
    p.box((0.99, 0.4, 0.05), (0.24, 0.05, 1.45), 'dark', 0.015, mirror=True)       # подножки
    for z in (0.55, -0.45):
        p.box((0.9, 0.42, z), (0.14, 0.09, 0.08), 'black', mirror=True)            # их крепления
    # багажник на крыше
    for z in (0.35, -0.3, -0.95, -1.6):
        p.box((0, 1.86, z), (1.34, 0.03, 0.05), 'black')
    p.box((0.68, 1.88, -0.62), (0.045, 0.05, 2.1), 'black', mirror=True)
    p.box((0.68, 1.8, 0.3), (0.05, 0.16, 0.06), 'black', mirror=True)
    p.box((0.68, 1.8, -1.55), (0.05, 0.16, 0.06), 'black', mirror=True)
    p.box((-0.25, 1.95, -1.15), (0.62, 0.15, 0.62), 'case', 0.03)
    p.box((0.36, 1.93, -1.2), (0.34, 0.12, 0.5), 'dark', 0.02)
    for x in (0.18, 0.5):
        p.cyl((x, 1.91, 0.46), 0.075, 0.07, 'black', 10, mirror=True, cap='lamp')
    # запаска
    p.cyl((0, 1.02, -2.13), 0.37, 0.2, 'tire', 20)
    p.box((0, 1.02, -2.02), (0.2, 0.2, 0.1), 'black')                             # крепление запаски
    p.cyl((0, 1.02, -2.2), 0.24, 0.1, 'rimd', 12, r2=0.17)
    p.box((0.8, 0.92, -2.03), (0.14, 0.3, 0.06), 'line', 0.01, mirror=True)
    p.box((0.8, 0.98, -2.05), (0.1, 0.15, 0.05), 'tail', 0.01, mirror=True)
    p.box((0.8, 0.84, -2.05), (0.1, 0.07, 0.05), 'amber', mirror=True)
    p.box((0, 0.5, -2.08), (1.86, 0.2, 0.2), 'dark', 0.04)
    p.cyl((0.6, 0.4, -2.14), 0.045, 0.12, 'steel', 8, cap='black')
    p.box((-0.96, 1.35, 0.72), (0.08, 0.72, 0.09), 'black', 0.015)                 # шноркель
    p.box((-0.96, 1.74, 0.75), (0.11, 0.12, 0.15), 'black', 0.02)
    mirrors(p, 0.86, 1.2, 0.62, 'black')
    handles(p, 0.985, 1.0, (0.0, -0.72))

def d_bus(p):
    p.box((0, 0.36, 2.28), (1.86, 0.15, 0.13), 'white', 0.04)
    p.box((0, 0.36, -2.28), (1.86, 0.15, 0.13), 'white', 0.04)
    p.cyl((0.64, 0.72, 2.28), 0.15, 0.06, 'chrome', 14, mirror=True)
    p.cyl((0.64, 0.72, 2.31), 0.12, 0.05, 'lamp', 14, r2=0.1, mirror=True)
    p.cyl((0.64, 0.98, 2.275), 0.045, 0.05, 'amber', 8, mirror=True)
    p.cyl((0, 0.8, 2.275), 0.17, 0.05, 'white', 16)
    p.cyl((0, 0.8, 2.3), 0.12, 0.03, 'amber', 5)
    p.box((0, 0.56, 2.27), (0.62, 0.09, 0.03), 'line', 0.01)
    p.box((0.985, 1.045, -0.25), (0.04, 0.035, 3.3), 'chrome', mirror=True)
    p.box((0.76, 0.75, -2.275), (0.13, 0.3, 0.05), 'tail', 0.02, mirror=True)
    p.box((0.76, 0.66, -2.285), (0.13, 0.08, 0.05), 'amber', 0.01, mirror=True)
    p.box((0, 0.88, -2.27), (0.7, 0.03, 0.03), 'line')
    p.box((0, 0.82, -2.27), (0.7, 0.03, 0.03), 'line')
    p.cyl((0.5, 0.25, -2.28), 0.045, 0.12, 'steel', 8, cap='black')
    # багажник, чемоданы и доска
    for z in (0.75, 0.05, -0.65, -1.35):
        p.box((0, 2.05, z), (1.36, 0.03, 0.05), 'chrome')
    p.box((0.68, 2.08, -0.3), (0.035, 0.05, 2.3), 'chrome', mirror=True)
    p.box((0.66, 1.98, 0.7), (0.04, 0.2, 0.05), 'chrome', mirror=True)
    p.box((0.66, 1.98, -1.3), (0.04, 0.2, 0.05), 'chrome', mirror=True)
    p.box((0.3, 2.17, -0.85), (0.5, 0.2, 0.7), 'case', 0.03)
    p.box((0.3, 2.175, -0.85), (0.52, 0.205, 0.07), 'wood')
    p.box((0.32, 2.14, -0.1), (0.42, 0.15, 0.52), 'dark', 0.03)
    bm = bmesh.new()                                                              # доска для сёрфа
    o = [(0, 1.15), (0.13, 0.9), (0.2, 0.4), (0.21, -0.3), (0.15, -0.95), (0.06, -1.2)]
    o += [(-x, z) for x, z in reversed(o[1:])]
    up = [bm.verts.new(B(-0.32 + x, 2.13 + max(0, z - 0.6) * 0.18, z - 0.25)) for x, z in o]
    dn = [bm.verts.new(B(-0.32 + x, 2.08 + max(0, z - 0.6) * 0.18, z - 0.25)) for x, z in o]
    bm.faces.new(up).material_index = MI['board']
    bm.faces.new(dn).material_index = MI['white']
    for i in range(len(o)):
        bm.faces.new((up[i], up[(i + 1) % len(o)], dn[(i + 1) % len(o)], dn[i])).material_index = MI['white']
    outward(bm)
    p.add(bm)
    mirrors(p, 0.88, 1.2, 1.9, 'chrome')
    handles(p, 0.995, 0.93, (0.72, -0.38), 'chrome')

SEDAN = dict(
    R=0.36, W=0.25, hub=0.79, axle=(1.405, -1.365), rim=dict(n=5, w=0.42, col='rim'),
    body=[(2.27, 0.27, 0.7, 0.84, 0.5), (2.16, 0.23, 0.79, 0.92, 0.55), (1.42, 0.2, 0.88, 0.965, 0.62), (0.85, 0.2, 0.93, 0.965, 0.64),
          (-1.35, 0.2, 0.96, 0.965, 0.66), (-2.12, 0.24, 0.92, 0.93, 0.62), (-2.25, 0.29, 0.85, 0.86, 0.58)],
    doors=[0.78, -0.22, -1.0], cabin=dict(bot=[0.95, -0.22, -1.62], top=[0.22, -0.26, -1.05], yb=[0.9, 0.93, 0.93], yr=[1.42, 1.47, 1.42], wb=0.82, wr=0.63),
    brake=[0.62, 0.74, -2.31, 0.42, 0.085], exhaust=[0.6, 0.22, -2.36], plateF=[0, 0.4, 2.345], plateR=[0, 0.52, -2.265], flag=[-0.62, 0.94, -2.0], details=d_sedan)

CARS = {
    'sport': dict(
        R=0.36, W=0.3, hub=0.85, axle=(1.365, -1.4), rim=dict(n=5, w=0.34, col='rimd', cap='tail', rim=0.74),
        body=[(2.24, 0.2, 0.5, 0.86, 0.36), (2.08, 0.17, 0.6, 0.97, 0.4), (1.38, 0.17, 0.81, 1.0, 0.5), (0.8, 0.17, 0.79, 0.975, 0.5),
              (-0.45, 0.17, 0.82, 0.975, 0.52), (-1.0, 0.17, 0.88, 1.02, 0.56), (-1.75, 0.2, 0.86, 1.02, 0.58), (-2.2, 0.26, 0.78, 0.95, 0.54)],
        doors=[0.62, -0.42], gap=0.045, lip=0.04, tuck=0.05, shoulder=0.08, low='paint2',
        cabin=dict(bot=[1.12, -0.4, -1.5], top=[0.18, -0.35, -0.66], yb=[0.79, 0.8, 0.84], yr=[1.1, 1.13, 1.1], wb=0.76, wr=0.52, solid=[1], roof='line', frame='line', pillar=0.04),
        brake=[0.62, 0.68, -2.255, 0.42, 0.06], exhaust=[0.3, 0.44, -2.28], plateF=[0, 0.33, 2.28], plateR=[0, 0.55, -2.225], flag=[-0.62, 0.86, -1.75], details=d_sport),
    'coupe': dict(
        R=0.37, W=0.28, hub=0.8, axle=(1.405, -1.32), rim=dict(n=5, w=0.5, col='chrome', cap='rimd'), stripe=True,
        body=[(2.2, 0.27, 0.76, 0.87, 0.55), (2.08, 0.22, 0.82, 0.93, 0.57), (1.42, 0.2, 0.87, 0.965, 0.6), (0.62, 0.2, 0.9, 0.95, 0.6),
              (-0.5, 0.2, 0.9, 0.95, 0.6), (-1.1, 0.2, 0.96, 0.99, 0.66), (-1.75, 0.22, 0.95, 0.98, 0.66), (-2.2, 0.28, 0.88, 0.89, 0.6)],
        doors=[0.6, -0.62], cabin=dict(bot=[0.72, -0.5, -1.95], top=[0.06, -0.42, -0.98], yb=[0.88, 0.89, 0.93], yr=[1.3, 1.35, 1.3], wb=0.79, wr=0.58),
        brake=[0.55, 0.66, -2.285, 0.42, 0.13], exhaust=[0.5, 0.24, -2.32], plateF=[0, 0.36, 2.33], plateR=[0, 0.37, -2.315], flag=[-0.62, 0.97, -1.85], details=d_coupe),
    'hatch': dict(
        R=0.35, W=0.25, hub=0.8, axle=(1.265, -1.25), rim=dict(n=8, w=0.2, col='white', cap='tail', rim=0.72), low='paint2',
        body=[(2.03, 0.24, 0.72, 0.84, 0.5), (1.92, 0.19, 0.8, 0.92, 0.55), (1.28, 0.17, 0.89, 0.96, 0.62), (0.8, 0.17, 0.94, 0.945, 0.64),
              (-1.2, 0.17, 0.99, 0.96, 0.68), (-1.86, 0.2, 0.98, 0.92, 0.66), (-1.98, 0.26, 0.94, 0.86, 0.62)],
        doors=[0.72, -0.55], cabin=dict(bot=[0.98, -0.55, -1.9], top=[0.24, -0.5, -1.55], yb=[0.9, 0.95, 0.96], yr=[1.42, 1.47, 1.43], wb=0.79, wr=0.62, roof='black', frame='line'),
        brake=[0.7, 0.8, -2.07, 0.17, 0.2], exhaust=[0.13, 0.24, -2.14], plateF=[0, 0.42, 2.085], plateR=[0, 0.6, -1.995], flag=[-0.42, 1.44, -1.3], details=d_hatch),
    'sedan': SEDAN,
    'police': dict(SEDAN, side='blue', low='paint', rim=dict(n=8, w=0.24, col='steel', cap='chrome'), plateF=[0, 0.58, 2.445],
                   details=lambda p: d_sedan(p, True)),
    'jeep': dict(
        R=0.45, W=0.32, hub=0.86, axle=(1.35, -1.25), rim=dict(n=6, w=0.36, col='rimd', cap='chrome', rim=0.6), low='dark', arch='dark', shoulder=0.05, crown=0.015, tuck=0.03,
        body=[(2.1, 0.48, 1.0, 0.86, 0.75), (2.02, 0.44, 1.06, 0.94, 0.78), (0.8, 0.42, 1.12, 0.97, 0.66), (-1.9, 0.42, 1.14, 0.97, 0.66), (-2.0, 0.46, 1.11, 0.93, 0.66)],
        doors=[0.7, -0.12, -0.82], cabin=dict(bot=[0.88, -0.12, -0.84, -1.94], top=[0.52, -0.12, -0.84, -1.82], yb=1.1, yr=[1.77, 1.8, 1.8, 1.77], wb=0.84, wr=0.75, bev=0.05, roof='white'),
        brake=[0.8, 0.98, -2.085, 0.1, 0.15], exhaust=[0.6, 0.4, -2.22], plateF=[0, 0.62, 2.16], plateR=[0.0, 0.5, -2.19], flag=[-0.6, 1.8, -1.72], details=d_jeep),
    'bus': dict(
        R=0.37, W=0.25, hub=0.84, axle=(1.385, -1.38), rim=dict(disc=True, col='white', rim=0.66), shoulder=0.03, crown=0.0, tuck=0.06,
        body=[(2.26, 0.34, 1.04, 0.86, 0.7), (2.1, 0.26, 1.06, 0.96, 0.7), (1.4, 0.22, 1.06, 1.0, 0.7), (-1.9, 0.22, 1.06, 1.0, 0.7), (-2.14, 0.26, 1.06, 0.96, 0.7), (-2.26, 0.34, 1.04, 0.87, 0.7)],
        doors=[1.22, 0.5, -0.55], cabin=dict(bot=[2.13, 1.05, 0.05, -0.95, -2.13], top=[1.72, 0.98, 0.05, -0.92, -1.98], yb=1.03, yr=[1.88, 1.95, 1.97, 1.95, 1.88], wb=0.9, wr=0.76, bev=0.1, roof='white', frame='white', pillar=0.075),
        brake=[0.76, 0.79, -2.305, 0.13, 0.2], exhaust=[0.5, 0.25, -2.35], plateF=[0, 0.36, 2.355], plateR=[0, 0.6, -2.275], flag=[-0.62, 1.93, -1.72], details=d_bus),
}


# Какие детали отлетают при ударе: каждый цельный кусок сам понимает, где он стоит
def split(D, C, body):
    zf, zr, bm = C['body'][0][0], C['body'][-1][0], D.bm
    out, seen = {}, set()
    bm.verts.index_update()
    bm.faces.ensure_lookup_table()
    for f0 in bm.faces:
        if f0 in seen:
            continue
        isl, todo = [], [f0]
        seen.add(f0)
        while todo:
            f = todo.pop()
            isl.append(f)
            for v in f.verts:
                for g in v.link_faces:
                    if g not in seen:
                        seen.add(g)
                        todo.append(g)
        vs = {v for f in isl for v in f.verts}
        c = sum((v.co for v in vs), Vector()) / len(vs)
        x, y, z = c.x, c.z, -c.y
        roof = at(C['body'], min(zf, max(zr, z)))[2]
        low = 0.62 if C['R'] > 0.4 else 0.5
        if z > zf - 0.35 and y < low:
            k = 'front'
        elif z < zr + 0.35 and y < low:
            k = 'rear'
        elif abs(x) > 0.75 and z > 0.35 and y > roof - 0.02 and y < roof + 0.4 and len(isl) < 40:
            k = 'mirrorL' if x > 0 else 'mirrorR'
        elif (z < -1.3 and y > roof + 0.01) or y > 1.8:
            k = 'top'
        else:
            k = None
        out.setdefault(k, []).append([([(v.index, v.co.copy()) for v in f.verts], f.material_index) for f in isl])
    parts = {}
    for k, isls in out.items():
        p = body if k is None else parts.setdefault(k, Part())
        for isl in isls:
            b2, m = bmesh.new(), {}
            for cos, mi in isl:
                f = b2.faces.new([m.get(q) or m.setdefault(q, b2.verts.new(c)) for q, c in cos])
                f.material_index = mi
            b2.normal_update()
            p.add(b2)
    return parts

def build(name, C):
    R, W, hub, (zf, zr) = C['R'], C['W'], C['hub'], C['axle']
    body = Part()
    hull(body, C)
    cut, gap = Part(), C.get('gap', 0.065)
    for z in (zf, zr):
        cut.cyl((0.95, R, z), R + gap, 1.0, 'black', 16, 'x', mirror=True)
    bmesh.ops.triangulate(body.bm, faces=body.bm.faces[:])  # плоские грани: иначе вырез арки портится
    n0 = len(body.bm.faces)
    boolean_cut(body, cut)
    print('cut', name, n0, '->', len(body.bm.faces))
    cabin(body, C['cabin'])
    for z in (zf, zr):
        w = at(C['body'], z)[3]
        arch(body, 0, R, z, R + gap - 0.008, R + gap + C.get('lip', 0.055), w - 0.12, w + 0.035, C.get('arch', 'paint'))
    D = Part()
    C['details'](D)
    parts = split(D, C, body)
    # дворники лежат на стекле, чуть выше капота
    K = C['cabin']
    y0 = K['yb'][0] if isinstance(K['yb'], (list, tuple)) else K['yb']
    y1 = K['yr'][0] if isinstance(K['yr'], (list, tuple)) else K['yr']
    t = 0.05
    while t < 0.4 and lerp(y0, y1, t) < at(C['body'], min(C['body'][0][0], lerp(K['bot'][0], K['top'][0], t)))[2] + 0.055:
        t += 0.01
    lean = math.atan2(K['bot'][0] - K['top'][0], y1 - y0)
    for x in (0.3, -0.3):
        body.box((x, lerp(y0, y1, t), lerp(K['bot'][0], K['top'][0], t) + 0.012), (0.5, 0.022, 0.012), 'line', rx=-lean)
        body.box((x + 0.2, lerp(y0, y1, t) - 0.03, lerp(K['bot'][0], K['top'][0], t) + 0.02), (0.03, 0.05, 0.02), 'line', rx=-lean)
    w = wheel(R, W, C['rim'])
    far = Part()
    hull(far, C, True)
    cabin(far, C['cabin'], True)
    for z in (zf, zr):
        far.cyl((hub + 0.045, R, z), R, W, 'tire', 8, 'x', mirror=True, cap='rimd')
    bx, by, bz, bw, bh = C['brake']
    far.box((bx, by, bz + 0.02), (bw, max(bh, 0.09), 0.04), 'tail', mirror=True)
    zn, _, yn, wn, _ = C['body'][0]
    far.box((wn * 0.72, yn - 0.13, zn + 0.03), (0.26, 0.12, 0.05), 'lamp', mirror=True)
    if name == 'police':
        far.box((0, 1.56, -0.12), (1.0, 0.13, 0.32), 'blue')
    hubs = [[x, R, z] for z in (zf, zr) for x in (hub, -hub)]
    return body, w, far, hubs, parts


def lin(v):
    v /= 255
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

# вершины с цветом: низ кузова темнее, стёкла сверху светлее — дешёвая тень без текстур
def pack(part, kind, H):
    bm = part.bm
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bmesh.ops.dissolve_degenerate(bm, dist=1e-4, edges=bm.edges[:])
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    ids, pos, col, pnt, idx, nrm = {}, [], [], [], [], []
    # сглаженные нормали: грани с углом меньше 40° светятся как одна плавная поверхность, рёбра остаются чёткими
    bm.normal_update()
    around = {}
    for f in bm.faces:
        for v in f.verts:
            around.setdefault(tuple(round(c, 3) for c in v.co), []).append((f.normal.copy(), f.calc_area()))
    for f in bm.faces:
        if f.calc_area() < 1e-7:
            continue
        m = NAMES[f.material_index]
        rgb, paint = MATS[m]
        for v in f.verts:
            x, y, z = v.co.x, v.co.z, -v.co.y
            nv = Vector()
            for g, ar in around[tuple(round(c, 3) for c in v.co)]:
                if g.dot(f.normal) > 0.76:
                    nv += g * ar
            nv = nv.normalized() if nv.length > 1e-9 else f.normal
            nn = tuple(max(-127, min(127, round(c * 127))) for c in (nv.x, nv.z, -nv.y))
            k = (round(x, 4), round(y, 4), round(z, 4), m, nn)
            if k not in ids:
                ids[k] = len(ids)
                s = 1.0
                if kind != 'wheel':
                    if m == 'glass':
                        s = lerp(0.75, 1.9, min(1, max(0, (y - H * 0.6) / (H * 0.35))))
                    elif m not in ('lamp', 'tail', 'amber', 'black', 'line'):
                        s = lerp(0.72, 1, min(1, max(0, (y - 0.18) / 0.5)))
                pos.extend(k[:3])
                col.extend([min(65535, round(lin(c) * s * 65535)) for c in rgb] + [round(GLOSS.get(m, 0) * 65535)])
                nrm.extend(nn + (0,))
                pnt.append(paint * s)
            idx.append(ids[k])
    return dict(name=kind, pos=pos, col=col, pnt=pnt, idx=idx, nrm=nrm)

def write_glb(file, nodes, extras):
    blob, views, accs, meshes, gn = b'', [], [], [], []
    def push(fmt, arr, typ, comp, target, stride=0, **kw):
        nonlocal blob
        d = struct.pack('<%d%s' % (len(arr), fmt), *arr)
        views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(d), target=target, **(dict(byteStride=stride) if stride else {})))
        accs.append(dict(bufferView=len(views) - 1, componentType=comp, count=len(arr) // (stride or dict(SCALAR=1, VEC3=3, VEC4=4)[typ]), type=typ, **kw))
        blob += d + b'\0' * (-len(d) % 4)
        return len(accs) - 1
    f32 = lambda v: struct.unpack('<f', struct.pack('<f', v))[0]
    for n in nodes:
        P = n['pos']
        at_ = dict(POSITION=push('f', P, 'VEC3', 5126, 34962, min=[f32(min(P[i::3])) for i in range(3)], max=[f32(max(P[i::3])) for i in range(3)]),
                   NORMAL=push('b', n['nrm'], 'VEC3', 5120, 34962, normalized=True, stride=4),
                   COLOR_0=push('H', n['col'], 'VEC4', 5123, 34962, normalized=True), _PAINT=push('f', n['pnt'], 'SCALAR', 5126, 34962))
        meshes.append(dict(name=n['name'], primitives=[dict(attributes=at_, indices=push('H', n['idx'], 'SCALAR', 5123, 34963))]))
        g = dict(name=n['name'], mesh=len(meshes) - 1)
        if n['name'] == 'body':
            g['extras'] = extras
        gn.append(g)
    js = json.dumps(dict(asset=dict(version='2.0', generator='NITRO RUSH make-cars.py (Blender)', copyright='NITRO RUSH'), extensionsUsed=['KHR_mesh_quantization'], extensionsRequired=['KHR_mesh_quantization'], scene=0, scenes=[dict(nodes=[0, 1, 2])],
                         nodes=gn, meshes=meshes, accessors=accs, bufferViews=views, buffers=[dict(byteLength=len(blob))]), separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    with open(file, 'wb') as h:
        h.write(struct.pack('<III', 0x46546C67, 2, 28 + len(js) + len(blob)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(blob), 0x004E4942) + blob)


def show(part, name, loc, color=(227, 38, 46)):
    me = bpy.data.meshes.new(name)
    part.bm.to_mesh(me)
    me.shade_smooth()
    me.set_sharp_from_angle(angle=0.7)
    for n in NAMES:
        key = n + ('' if color == (227, 38, 46) or not MATS[n][1] else str(color))
        m = bpy.data.materials.get('v_' + key)
        if not m:
            m = bpy.data.materials.new('v_' + key)
            c, p = MATS[n]
            m.diffuse_color = [lin(v) * (p or 1) for v in (color if p else c)] + [1]
        me.materials.append(m)
    o = bpy.data.objects.new(name, me)
    o.location = loc
    bpy.context.scene.collection.objects.link(o)
    return o


bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
only = opt('--only')
COL = [(227, 38, 46), (36, 100, 224), (255, 201, 31), (18, 181, 189), (244, 244, 240), (47, 168, 79), (255, 138, 30)]
cars = []
for i, (name, C) in enumerate(CARS.items()):
    if only and name not in only.split(','):
        continue
    body, w, far, hubs, parts = build(name, C)
    H = max(v.co.z for p in [body, *parts.values()] for v in p.bm.verts)
    nodes = [pack(body, 'body', H), pack(w, 'wheel', H), pack(far, 'far', H)]
    # отрывные детали дописываем в тот же кузов: рисуются одним вызовом, а отлетевшую игра просто пропускает
    N0, info = nodes[0], {}
    for k in sorted(parts):
        q = pack(parts[k], 'body', H)
        base = len(N0['pos']) // 3
        info[k] = [len(N0['idx']), len(q['idx'])] + [round((min(q['pos'][a::3]) + max(q['pos'][a::3])) / 2, 3) for a in range(3)]
        for key in ('pos', 'col', 'pnt', 'nrm'):
            N0[key] += q[key]
        N0['idx'] += [i + base for i in q['idx']]
    P = nodes[0]['pos']
    size = [round(max(P[a::3]) - min(P[a::3]), 3) for a in range(3)]
    print('PARTS', name, {k: v[1] // 3 for k, v in info.items()})
    ex = dict(parts=info, R=C['R'], wheels=hubs, size=size, **{k: C[k] for k in ('brake', 'exhaust', 'plateF', 'plateR', 'flag')})
    f = os.path.join(ROOT, 'public', 'models', name + '.glb')
    write_glb(f, nodes, ex)
    print('CAR', name, 'tris', '/'.join(str(len(n['idx']) // 3) for n in nodes), 'size', size, 'KB', os.path.getsize(f) // 1024)
    X = len(cars) * 3.2
    col = (244, 244, 240) if name == 'police' else COL[i]
    for q in parts.values():
        me = bpy.data.meshes.new('p')
        q.bm.to_mesh(me)
        body.bm.from_mesh(me)
    obs = [show(body, name, (X, 0, 0), col)]
    for k, h in enumerate(hubs):
        o = show(w, name + '_wheel%d' % k, Vector((X, 0, 0)) + B(*h), col)
        o.rotation_euler.z = math.pi if h[0] < 0 else 0
        obs.append(o)
    fo = show(far, name + '_far', (X, 8, 0), col)
    cars.append((name, obs, fo, X))

os.makedirs(os.path.join(ROOT, 'blender'), exist_ok=True)
if not only:
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(ROOT, 'blender', 'cars.blend')), compress=True)

out = opt('--render')
if out:
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_WORKBENCH'
    sh = sc.display.shading
    sh.light, sh.color_type, sh.show_cavity, sh.show_shadows = 'STUDIO', 'MATERIAL', True, True
    sh.show_backface_culling = True   # вывернутые грани сразу видно
    sc.view_settings.view_transform = 'Standard'
    sc.world = sc.world or bpy.data.worlds.new('w')
    sc.world.color = (0.35, 0.42, 0.5)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    cam.data.type = 'ORTHO'
    cols = min(4, len(cars))
    rows = (len(cars) + cols - 1) // cols
    sc.render.resolution_x, sc.render.resolution_y = 500 * cols, 330 * rows
    cam.data.ortho_scale = 5.0 * cols if cols * 500 >= 330 * rows else 3.3 * rows
    for o in bpy.data.objects:
        if o.name.endswith('_far') != ('--far' in ARGV) and o.type == 'MESH':
            o.hide_render = True
    for tag, yaw in (('front', 0.65), ('back', math.pi - 0.65), ('side', math.pi / 2)):
        tilt = 0.3 if tag != 'side' else 0
        up, back = Vector((0, math.sin(tilt), math.cos(tilt))), Vector((0, -math.cos(tilt), math.sin(tilt)))
        for q, (name, obs, fo, X) in enumerate(cars):   # поворачиваем машины на месте, камера стоит
            at0 = Vector(((q % cols - (cols - 1) / 2) * 5.0, 0, 0)) - up * ((q // cols - (rows - 1) / 2) * 3.3 + 0.8)
            M0 = Matrix.Translation(at0) @ Matrix.Rotation(yaw, 4, 'Z')
            fo.matrix_world = M0
            for k, o in enumerate(obs):
                M = M0
                if k:
                    C = CARS[name]
                    M = M @ Matrix.Translation(B(C['hub'] if k % 2 else -C['hub'], C['R'], C['axle'][0 if k <= 2 else 1])) @ Matrix.Rotation(0 if k % 2 else math.pi, 4, 'Z')
                o.matrix_world = M
        cam.location = back * 40
        cam.rotation_euler = (math.pi / 2 - tilt, 0, 0)
        sc.render.filepath = os.path.join(out, tag + '.png')
        bpy.ops.render.render(write_still=True)

    # картинки для гаража: public/cars/<имя>.webp
    td = os.path.abspath(os.path.join(ROOT, 'public', 'cars'))
    os.makedirs(td, exist_ok=True)
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = 208, 112
    sc.render.image_settings.file_format, sc.render.image_settings.color_mode, sc.render.image_settings.quality = 'WEBP', 'RGBA', 82
    sh.show_shadows = False
    sh.studiolight_rotate_z = 0
    sc.view_settings.exposure = 0.9
    cam.data.ortho_scale = 5.2
    for q, (name, obs, fo, X) in enumerate(cars):
        yaw, tilt = 0.95, 0.2
        for name2, ob2, _, _ in cars:
            for o in ob2:
                o.hide_render = name2 != name
        M0 = Matrix.Rotation(yaw, 4, 'Z')
        for k, o in enumerate(obs):
            C = CARS[name]
            o.matrix_world = M0 if not k else M0 @ Matrix.Translation(B(C['hub'] if k % 2 else -C['hub'], C['R'], C['axle'][0 if k <= 2 else 1])) @ Matrix.Rotation(0 if k % 2 else math.pi, 4, 'Z')
        H = max(v[2] for v in obs[0].bound_box)
        cam.location = Vector((0, -math.cos(tilt), math.sin(tilt))) * 40 + Vector((0, 0, H / 2))
        cam.rotation_euler = (math.pi / 2 - tilt, 0, 0)
        sc.render.filepath = os.path.join(td, name + '.webp')
        bpy.ops.render.render(write_still=True)

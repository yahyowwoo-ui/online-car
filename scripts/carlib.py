# Построитель автомобилей для Blender: кузов — гладкая поверхность по кривым, в которую врезаются окна, фары, решётки и швы.
# Координаты как в игре: X — влево, Y — вверх, Z — вперёд.
import bmesh, bpy, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree

B = lambda x, y, z: Vector((x, -z, y))
lerp = lambda a, b, t: a + (b - a) * t
clamp = lambda v, a=0.0, b=1.0: max(a, min(b, v))
def smooth(a, b, v):
    t = clamp((v - a) / (b - a))
    return t * t * (3 - 2 * t)

# материал: класс (как рисовать в игре), цвет sRGB
MATS = {
    'paint': ('paint', (255, 255, 255)), 'paint2': ('paint', (150, 150, 150)),
    'coat': ('coat', (242, 242, 240)), 'blue': ('coat', (18, 52, 140)), 'gloss': ('coat', (12, 13, 15)), 'red': ('coat', (190, 14, 16)), 'cream': ('coat', (238, 230, 210)),
    'chrome': ('metal', (214, 218, 224)), 'steel': ('metal', (140, 144, 150)), 'gun': ('metal', (74, 78, 86)), 'rim': ('metal', (196, 200, 206)), 'bronze': ('metal', (150, 112, 66)), 'disc': ('metal', (128, 128, 130)),
    'plastic': ('matte', (26, 27, 30)), 'black': ('matte', (7, 7, 8)), 'rubber': ('matte', (21, 21, 23)), 'tread': ('matte', (12, 12, 13)), 'line': ('matte', (4, 4, 5)),
    'seat': ('matte', (44, 40, 40)), 'seat2': ('matte', (120, 32, 30)), 'dash': ('matte', (30, 31, 35)), 'wood': ('matte', (150, 96, 52)), 'case': ('matte', (118, 52, 36)), 'canvas': ('matte', (92, 88, 74)), 'yellow': ('coat', (240, 180, 20)),
    'glass': ('glass', (20, 26, 32)), 'lens': ('lens', (235, 240, 245)),
    'lamp': ('lamp', (255, 250, 238)), 'tail': ('tail', (150, 6, 8)), 'amber': ('coat', (235, 110, 10)), 'reverse': ('reverse', (225, 225, 228)), 'screen': ('lamp', (90, 170, 255)),
}
NAMES = list(MATS)
MI = {n: i for i, n in enumerate(NAMES)}


# монотонная кубическая кривая через точки (z, значение): без волн и перелётов
class Curve:
    def __init__(self, pts):
        p = sorted(pts)
        self.x, self.y = [a for a, _ in p], [b for _, b in p]
        n = len(p)
        h = [self.x[i + 1] - self.x[i] for i in range(n - 1)]
        d = [(self.y[i + 1] - self.y[i]) / h[i] for i in range(n - 1)]
        self.m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]) for i in range(1, n - 1)] + [d[-1]]
    def __call__(self, v):
        x, y, m = self.x, self.y, self.m
        if v <= x[0]: return y[0]
        if v >= x[-1]: return y[-1]
        i = next(k for k in range(len(x) - 1) if v <= x[k + 1])
        h = x[i + 1] - x[i]
        t = (v - x[i]) / h
        return (2 * t**3 - 3 * t * t + 1) * y[i] + (t**3 - 2 * t * t + t) * h * m[i] + (3 * t * t - 2 * t**3) * y[i + 1] + (t**3 - t * t) * h * m[i + 1]


def outward(bm):
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.normal_update()


class Part:
    def __init__(self):
        self.bm = bmesh.new()
    def add(self, bm):
        me = bpy.data.meshes.new('t')
        bm.to_mesh(me)
        bm.free()
        self.bm.from_mesh(me)
        bpy.data.meshes.remove(me)
    # коробка со скруглёнными рёбрами: tx/tz — сужение верха, rx/ry/rz — наклоны
    def box(self, c, s, mat, bev=0.01, tx=1, tz=1, rx=0, ry=0, rz=0, mirror=False, seg=2, side=1):
        for sg in ((1, -1) if mirror else (side,)):
            bm = bmesh.new()
            bmesh.ops.create_cube(bm, size=1)
            for v in bm.verts:
                x, y, z = v.co.x * s[0], v.co.z * s[1], -v.co.y * s[2]
                if y > 0: x, z = x * tx, z * tz
                v.co = Vector((x, y, z))
            bm.normal_update()  # иначе фаска считается по старым граням и раздувается
            if bev:
                bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, min(s) * 0.45), segments=seg, profile=0.5, affect='EDGES', clamp_overlap=True)
            for v in bm.verts:
                x, y, z = v.co
                y, z = y * math.cos(rx) - z * math.sin(rx), y * math.sin(rx) + z * math.cos(rx)
                x, z = x * math.cos(ry) + z * math.sin(ry), -x * math.sin(ry) + z * math.cos(ry)
                x, y = x * math.cos(rz) - y * math.sin(rz), x * math.sin(rz) + y * math.cos(rz)
                v.co = B((x + c[0]) * sg, y + c[1], z + c[2])
            for f in bm.faces: f.material_index = MI[mat]
            outward(bm)
            self.add(bm)
    # тело вращения: prof = [(вдоль оси, радиус, материал следующего участка)]
    def lathe(self, c, prof, seg=24, axis='z', mirror=False, cap=(True, True), mod=None):
        for sg in ((1, -1) if mirror else (1,)):
            bm = bmesh.new()
            rows = []
            for j, (a, r, _) in enumerate(prof):
                row = []
                for i in range(seg):
                    t = i * 2 * math.pi / seg
                    q = r * (mod(j, i) if mod else 1)
                    u, w = q * math.cos(t), q * math.sin(t)
                    p = (a, u, w) if axis == 'x' else (u, w, a) if axis == 'z' else (u, a, w)
                    row.append(bm.verts.new(B((p[0] + c[0]) * sg, p[1] + c[1], p[2] + c[2])))
                rows.append(row)
            for j in range(len(rows) - 1):
                for i in range(seg):
                    bm.faces.new((rows[j][i], rows[j][(i + 1) % seg], rows[j + 1][(i + 1) % seg], rows[j + 1][i])).material_index = MI[prof[j][2]]
            if cap[0]: bm.faces.new(rows[0]).material_index = MI[prof[0][2]]
            if cap[1]: bm.faces.new(rows[-1]).material_index = MI[prof[-1][2]]
            outward(bm)
            self.add(bm)
    # труба по точкам
    def tube(self, pts, r, mat, seg=8, mirror=False, closed=False):
        for sg in ((1, -1) if mirror else (1,)):
            bm = bmesh.new()
            P = [Vector((x * sg, y, z)) for x, y, z in pts]
            n, rows = len(P), []
            for i, p in enumerate(P):
                d = (P[(i + 1) % n] - P[i - 1]) if closed else (P[min(n - 1, i + 1)] - P[max(0, i - 1)])
                d.normalize()
                a = d.cross(Vector((0, 1, 0)) if abs(d.y) < 0.9 else Vector((1, 0, 0))).normalized()
                b = d.cross(a)
                rows.append([bm.verts.new(B(*(p + a * r * math.cos(t) + b * r * math.sin(t)))) for t in (k * 2 * math.pi / seg for k in range(seg))])
            for i in range(n if closed else n - 1):
                for k in range(seg):
                    bm.faces.new((rows[i][k], rows[i][(k + 1) % seg], rows[(i + 1) % n][(k + 1) % seg], rows[(i + 1) % n][k])).material_index = MI[mat]
            if not closed:
                for r2 in (rows[0], rows[-1]): bm.faces.new(r2).material_index = MI[mat]
            outward(bm)
            self.add(bm)


# ---------- кузов ----------
class Body:
    """C: кривые top, edge, belt, waist, sill (каждая — [(z, x, y)] или [(z, y)] для top), окна и переходы; q — подробность 0..1"""
    def __init__(self, C, q=1.0):
        self.C, self.q = C, q
        two = lambda k: (Curve([(z, x) for z, x, _ in C[k]]), Curve([(z, y) for z, _, y in C[k]]))
        self.top = Curve(C['top'])
        self.edge, self.belt, self.waist, self.sill = two('edge'), two('belt'), two('waist'), two('sill')
        self.lean, self.bow = Curve(C.get('lean', [(-3, 0), (3, 0)])), Curve(C.get('bow', [(-3, 0), (3, 0)]))
        self.zn, self.zt = C['nose'], C['tail']
        self.part = Part()
        self.bm = self.part.bm
        self.part_lens, self.part_well = Part(), Part()
        self.loft()
        self.deform()
        self.remember()

    # точка поверхности: участок (0 — борт, 1 — стекло, 2 — верх) и доля t вдоль него
    def at(self, z, sec, t):
        C = self.C
        zz = z
        if sec == 1: zz = z + t * self.lean(z)
        if sec == 2: zz = z + self.lean(z) + self.bow(z) * (1 - (1 - t) ** 2)
        zz = clamp(zz, self.zt, self.zn)
        sx, sy, wx, wy = self.sill[0](zz), self.sill[1](zz), self.waist[0](zz), self.waist[1](zz)
        bx, by, ex, ey, ty = self.belt[0](zz), self.belt[1](zz), self.edge[0](zz), self.edge[1](zz), self.top(zz)
        if sec == 0:
            # борт: снизу вверх через самое широкое место; линия плеча — мягкое ребро
            if t < 0.5:
                u = t * 2
                y = lerp(sy, wy, u)
                x = lerp(sx, wx, 1 - (1 - u) ** 2.2)
                # впадина над порогом между колёсами: борт не надутый, а подтянутый
                za, zb = min(C['axle']), max(C['axle'])
                x -= C.get('scoop', 0.0) * math.exp(-((u - 0.46) / 0.2) ** 2) * smooth(za + 0.38, za + 0.95, zz) * smooth(zb - 0.38, zb - 0.95, zz)
            else:
                u = t * 2 - 1
                y = lerp(wy, by, u)
                x = lerp(wx, bx, u ** 2.0)
                # подштамповка: чёткое ребро вдоль борта, под ним лёгкая впадина
                ln = C.get('line', 0.0)
                if ln:
                    # плечо с подрезом: под ребром борт резко уходит внутрь — на краске чёткая линия света
                    if u < 0.63: x -= ln * smooth(0.05, 1.0, u / 0.63) * smooth(self.zt - 0.05, self.zt + 0.35, zz) * smooth(self.zn - 0.1, self.zn - 0.7, zz)
                elif u < 0.6: x -= C.get('crease', 0.016) * math.exp(-((u - 0.6) / 0.28) ** 2) * smooth(self.zt, self.zt + 0.5, zz) * smooth(self.zn, self.zn - 0.6, zz)
            return x, y, zz
        if sec == 1:
            return lerp(bx, ex, t) + math.sin(t * math.pi) * C.get('glassbulge', 0.018) * smooth(0.08, 0.3, ey - by), lerp(by, ey, t), zz
        p, k = C.get('crown', (2.4, 1.7))
        x = ex * math.cos(t * math.pi / 2) if t < 1 else 0.0
        y = ey + (ty - ey) * max(0.0, 1 - (x / max(ex, 1e-4)) ** p) ** (1 / k)
        if C.get('hood'):
            # силовой купол капота с двумя рёбрами
            z0, z1, xa, xb, h = C['hood']
            f = smooth(z0, z0 + 0.12, zz) * smooth(z1, z1 - 0.5, zz)
            if f > 0: y += h * f * (1 if x < lerp(xa, xb, clamp((zz - z0) / (z1 - z0))) else 0)
        return x, y, zz

    def loft(self):
        C, q = self.C, self.q
        ns, ng, nt = max(4, round(16 * q) // 2 * 2), max(3, round(8 * q)), max(3, round(14 * q))
        sec = [(0, i / ns) for i in range(ns + 1)] + [(1, i / ng) for i in range(1, ng + 1)] + [(2, i / nt) for i in range(1, nt + 1)]
        step = 0.052 / max(q, 0.18)
        marks = sorted({self.zt, self.zn, *C['marks']})
        zs = []
        for a, b in zip(marks, marks[1:]):
            n = max(1, round((b - a) / step))
            zs += [a + (b - a) * i / n for i in range(n)]
        zs.append(marks[-1])
        bm, rows = self.bm, []
        for z in zs:
            half = [self.at(z, s, t) for s, t in sec]
            row = [bm.verts.new(B(-x, y, zz)) for x, y, zz in half[:-1]] + [bm.verts.new(B(0, half[-1][1], half[-1][2]))] + [bm.verts.new(B(x, y, zz)) for x, y, zz in reversed(half[:-1])]
            rows.append(row)
        n = len(sec)
        tag = [0] * ns + [1] * ng + [2] * nt
        ks = tag + tag[::-1]
        ts = [sec[k][1] for k in range(n)]
        G, P = MI['glass'], MI['paint']
        for i in range(len(rows) - 1):
            zm = (zs[i] + zs[i + 1]) / 2
            for k in range(2 * n - 2):
                f = bm.faces.new((rows[i][k], rows[i + 1][k], rows[i + 1][k + 1], rows[i][k + 1]))
                h = k if k < n - 1 else 2 * n - 3 - k
                m = P
                if ks[k] == 1 and any(a < zm < b for a, b in C['side']):
                    m = G if 0 < h - ns < ng - 1 or ng < 4 else MI[C.get('trim', 'gloss')]
                elif ks[k] == 2 and any(a < zm < b for a, b in C['screens']):
                    m = G if h - ns - ng >= max(1, round(2 * q)) else P
                elif ks[k] == 1 and any(a < zm < b for a, b in C.get('pillars', [])):
                    m = MI[C.get('trim', 'gloss')]
                if C.get('roof') and m != G and ks[k] >= C.get('roofsec', 2) and C['roof'][0] < zm < C['roof'][1]: m = MI[C['roof'][2]]
                f.material_index = m
        # дно
        for i in range(len(rows) - 1):
            bm.faces.new((rows[i][0], rows[i][-1], rows[i + 1][-1], rows[i + 1][0])).material_index = MI['black']
        # передний и задний торец: сетка поперёк, а не один многоугольник
        m = max(4, round(20 * q))
        for row, front in ((rows[-1], True), (rows[0], False)):
            prev = None
            for k in range(n):
                a, b = row[k], row[2 * n - 2 - k]
                line = [a] if a is b else [a] + [bm.verts.new(a.co.lerp(b.co, j / m)) for j in range(1, m)] + [b]
                if prev:
                    if len(line) == 1:
                        for j in range(m): bm.faces.new((prev[j], prev[j + 1], line[0])).material_index = P
                    else:
                        for j in range(m): bm.faces.new((prev[j], prev[j + 1], line[j + 1], line[j])).material_index = P
                prev = line
        outward(bm)

    def deform(self):
        C = self.C
        bf, bt = C.get('bowf', 0.22), C.get('bowt', 0.14)
        pf, pt = Curve(C.get('facef', [(0, 0), (2, 0)])), Curve(C.get('facet', [(0, 0), (2, 0)]))
        fl, R = C.get('flare', 0.03), C['R']
        for v in self.bm.verts:
            x, y, z = v.co.x, v.co.z, -v.co.y
            a = abs(x)
            wf, wt = smooth(self.zn - 0.55, self.zn, z), smooth(self.zt + 0.5, self.zt, z)
            w = self.waist[0](clamp(z, self.zt, self.zn))
            z += wf * (pf(y) - bf * (a / 0.95) ** 2.6) + wt * (pt(y) + bt * (a / 0.95) ** 3)
            # колёсные арки чуть выступают
            for zc in C['axle']:
                d = math.hypot(z - zc, y - R)
                if a > w * 0.72 and y > 0.1:
                    x += math.copysign(fl * math.exp(-((d - R * 1.02) / 0.15) ** 2) * smooth(w * 0.72, w * 0.9, a), x)
            v.co = B(x, y, z)
        self.bm.normal_update()

    # гладкие нормали до врезок: по ним потом освещается кузов, и блики не рябят у швов и фар
    def remember(self):
        self.bm.verts.index_update()
        co = [v.co.copy() for v in self.bm.verts]
        tri, no = [], [Vector() for _ in co]
        sm = lambda a, b: a.normal.dot(b.normal) > 0.8
        for f in self.bm.faces:
            ids = [v.index for v in f.verts]
            for i in range(1, len(ids) - 1): tri.append((ids[0], ids[i], ids[i + 1]))
        self.ref = (BVHTree.FromPolygons(co, tri), co, tri)
        # нормаль каждой вершины отдельно для каждой гладкой стороны
        self.refn = []
        for f in self.bm.faces:
            ns = []
            for v in f.verts:
                n = Vector()
                for g in v.link_faces:
                    if sm(f, g): n += g.normal * g.calc_area()
                ns.append(n.normalized())
            for i in range(1, len(ns) - 1): self.refn.append((ns[0], ns[i], ns[i + 1]))
    def smooth_normal(self, p, fn):
        tree, co, tri = self.ref
        q, _, i, d = tree.find_nearest(p)
        if i is None or d > 0.0025: return None
        a, b, c = (co[k] for k in tri[i])
        v0, v1, v2 = b - a, c - a, q - a
        d00, d01, d11, d20, d21 = v0.dot(v0), v0.dot(v1), v1.dot(v1), v2.dot(v0), v2.dot(v1)
        den = d00 * d11 - d01 * d01
        if abs(den) < 1e-14: return None
        v, w = (d11 * d20 - d01 * d21) / den, (d00 * d21 - d01 * d20) / den
        na, nb, nc = self.refn[i]
        n = na * (1 - v - w) + nb * v + nc * w
        return n.normalized() if n.length > 0.1 and n.dot(fn) > 0.7 else None

    # ----- врезка области: view 'side' — многоугольник (z, y), 'front'/'rear' — (x, y), 'top' — (x, z)
    # полуширина борта на высоте y в сечении z
    def half(self, z, y):
        best = None
        for i in range(25):
            x, yy, _ = self.at(z, 0, i / 24)
            if best is None or abs(yy - y) < best[0]: best = (abs(yy - y), x)
        return best[1]
    # передняя или задняя стенка в точке (x, y): где она стоит по Z
    def face(self, x, y, front=True):
        C, a = self.C, abs(x)
        if front: return self.zn + Curve(C.get('facef', [(0, 0), (2, 0)]))(y) - C.get('bowf', 0.22) * (a / 0.95) ** 2.6
        return self.zt + Curve(C.get('facet', [(0, 0), (2, 0)]))(y) + C.get('bowt', 0.14) * (a / 0.95) ** 3
    # деталь на стенке: повёрнута вместе с её изгибом
    def on(self, part, x, y, w, h, out, mat, front=True, bev=0.01, mirror=True, sink=0.02, rz=0):
        s = 1 if front else -1
        z = self.face(x, y, front)
        yaw = -math.atan2(self.face(x + 0.02, y, front) - self.face(x - 0.02, y, front), 0.04)
        part.box((x, y, z + s * (out - sink) / 2), (w / math.cos(yaw), h, out + sink), mat, bev, ry=yaw, rz=rz, mirror=mirror)
    # полоса вокруг носа или кормы с заходом на борта: бампер, губа, молдинг
    def band(self, part, y, h, out, mat, front=True, wrap=0.35, top=None, lift=0.0, back=0.03):
        s, z0 = (1, self.zn) if front else (-1, self.zt)
        C, hw = self.C, self.half(z0, y)
        path = [(hw * i / 14, self.face(hw * i / 14, y, front)) for i in range(15)]
        for i in range(1, 9):
            z = z0 - s * wrap * i / 8
            x = self.half(z, y)
            w = smooth(self.zn - 0.55, self.zn, z) if front else smooth(self.zt + 0.5, self.zt, z)
            path.append((x, z + w * (self.face(x, y, front) - z0)))
        path = [(-x, z) for x, z in reversed(path[1:])] + path
        bm, rows, n = bmesh.new(), [], len(path)
        sec = [(-back, -0.5), (out * 0.55, -0.5), (out * 0.9, -0.38), (out, -0.18), (out, 0.18), (out * 0.9, 0.38), (out * 0.55, 0.5), (-back, 0.5)]
        for i, (x, z) in enumerate(path):
            a, b = path[max(0, i - 1)], path[min(n - 1, i + 1)]
            dx, dz = b[0] - a[0], b[1] - a[1]
            L = math.hypot(dx, dz) or 1
            nx, nz = -dz / L * s, dx / L * s
            if front: nx, nz = -dz / L, dx / L
            else: nx, nz = dz / L, -dx / L
            e = min(1.0, (min(i, n - 1 - i) + 0.35) / 1.6)
            rows.append([bm.verts.new(B(x + nx * o * (e if o > 0 else 1), y + lift * (abs(x) / 0.9) ** 2 + v * h, z + nz * o * (e if o > 0 else 1))) for o, v in sec])
        for r1, r2 in zip(rows, rows[1:]):
            for k in range(8): bm.faces.new((r1[k], r2[k], r2[(k + 1) % 8], r1[(k + 1) % 8])).material_index = MI[mat]
        for r in (rows[0], rows[-1]): bm.faces.new(r).material_index = MI[mat]
        outward(bm)
        part.add(bm)

    def _pick(self, view, poly, pad=0.02, lim=None):
        ax = {'side': (2, 1), 'front': (0, 1), 'rear': (0, 1), 'top': (0, 2)}[view]
        g = lambda co: (co.x, co.z, -co.y)
        x0, x1, y0, y1 = min(p[0] for p in poly) - pad, max(p[0] for p in poly) + pad, min(p[1] for p in poly) - pad, max(p[1] for p in poly) + pad
        out = []
        for f in self.bm.faces:
            c = [g(v.co) for v in f.verts]
            us, vs = [p[ax[0]] for p in c], [p[ax[1]] for p in c]
            if max(us) < x0 or min(us) > x1 or max(vs) < y0 or min(vs) > y1: continue
            zc, xc = sum(p[2] for p in c) / len(c), sum(p[0] for p in c) / len(c)
            n = f.normal
            if view == 'front' and (zc < (lim if lim is not None else self.zn - 0.75) or -n.y < -0.2): continue
            if view == 'rear' and (zc > (lim if lim is not None else self.zt + 0.6) or n.y < -0.2): continue
            if view == 'side' and (abs(n.x) < 0.25 or abs(xc) < 0.3): continue
            if view == 'top' and n.z < 0.2: continue
            out.append(f)
        return out, ax

    def region(self, view, poly, lim=None):
        """вырезает контур по поверхности и возвращает грани внутри него (многоугольник выпуклый)"""
        a = sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly)))
        if a < 0: poly = poly[::-1]
        axis3 = {0: Vector((1, 0, 0)), 1: Vector((0, 0, 1)), 2: Vector((0, -1, 0))}
        for i in range(len(poly)):
            fs, ax = self._pick(view, poly, lim=lim)
            p, q = poly[i], poly[(i + 1) % len(poly)]
            du, dv = q[0] - p[0], q[1] - p[1]
            co = axis3[ax[0]] * p[0] + axis3[ax[1]] * p[1]
            no = axis3[ax[0]] * dv - axis3[ax[1]] * du
            if no.length < 1e-6: continue
            geom = list({e for f in fs for e in f.edges}) + list({v for f in fs for v in f.verts}) + fs
            bmesh.ops.bisect_plane(self.bm, geom=geom, dist=1e-5, plane_co=co, plane_no=no.normalized())
            self.bm.normal_update()
        fs, ax = self._pick(view, poly, lim=lim)
        out = []
        for f in fs:
            c = f.calc_center_median()
            c = (c.x, c.z, -c.y)
            u, v = c[ax[0]], c[ax[1]]
            if all((q[0] - p[0]) * (v - p[1]) - (q[1] - p[1]) * (u - p[0]) > -1e-7 for p, q in zip(poly, poly[1:] + poly[:1])): out.append(f)
        return out

    def paint(self, view, poly, mat, only=None, lim=None):
        for f in self.region(view, poly, lim):
            if only is None or f.material_index == MI[only]: f.material_index = MI[mat]

    def recess(self, view, poly, depth, mat, wall='black', lens=None, lim=None, keep=None):
        """углубление: дно mat, стенки wall; lens — прозрачная крышка на прежнем месте"""
        fs = self.region(view, poly, lim)
        if not fs: return None
        if lens:
            for f in fs:
                nf = self.part_lens.bm.faces.new([self.part_lens.bm.verts.new(v.co + v.normal * 0.001) for v in f.verts])
                nf.material_index = MI[lens]
        r = bmesh.ops.extrude_face_region(self.bm, geom=fs)
        vs = [g for g in r['geom'] if isinstance(g, bmesh.types.BMVert)]
        nf = [g for g in r['geom'] if isinstance(g, bmesh.types.BMFace)]
        bmesh.ops.delete(self.bm, geom=[f for f in fs if f.is_valid], context='FACES')
        d = {'front': B(0, 0, -1), 'rear': B(0, 0, 1), 'top': B(0, -1, 0)}.get(view)
        for v in vs:
            v.co += (d if d else Vector((-math.copysign(1, v.co.x), 0, 0))) * depth
        ns = set(nf)
        for f in nf: f.material_index = MI[mat]
        for e in {e for f in nf for e in f.edges}:
            for f in e.link_faces:
                if f not in ns and f.material_index in (0, MI['paint'], MI['paint2']) and any(v in vs for v in f.verts) and len(f.verts) <= 6: f.material_index = MI[wall]
        self.bm.normal_update()
        return nf

    # шов между деталями: тонкая тёмная канавка вдоль ломаной
    def seam(self, view, pts, w=0.007, depth=0.009, lim=None):
        if self.q < 0.8: return
        for a, b in zip(pts, pts[1:]):
            du, dv = b[0] - a[0], b[1] - a[1]
            L = math.hypot(du, dv)
            nx, ny = -dv / L * w / 2, du / L * w / 2
            ex, ey = du / L * w / 2, dv / L * w / 2
            poly = [(a[0] - ex + nx, a[1] - ey + ny), (a[0] - ex - nx, a[1] - ey - ny), (b[0] + ex - nx, b[1] + ey - ny), (b[0] + ex + nx, b[1] + ey + ny)]
            fs = [f for f in self.region(view, poly, lim) if f.material_index in (MI['paint'], MI['coat'], MI['blue'], MI['paint2'], MI['cream'])]
            for f in fs: f.material_index = MI['line']
            vs = {v for f in fs for v in f.verts if all(g in fs or g.material_index == MI['line'] for g in v.link_faces)}
            for v in vs: v.co -= v.normal * depth

    # вырез под колесо: круг в борту, загнутый край и тёмная ниша
    def arch(self, zc, r, inner, lip=0.012, flat=None):
        n = max(14, round(40 * self.q))
        R = self.C['R']
        clad = self.C.get('cladding')
        if clad:
            for f in self.region('side', [(zc + (r + clad[1]) * math.cos(i * 2 * math.pi / n), R + (r + clad[1]) * math.sin(i * 2 * math.pi / n)) for i in range(n)]):
                f.material_index = MI[clad[0]]
        poly = [(zc + r * math.cos(i * 2 * math.pi / n), R + r * math.sin(i * 2 * math.pi / n)) for i in range(n)]
        fs = self.region('side', poly)
        fs += [f for f in self.bm.faces if f not in fs and all(math.hypot(-v.co.y - zc, v.co.z - R) < r * 1.001 for v in f.verts) and abs(f.normal.x) > 0.05 and f.calc_center_median().z < R + r]
        bmesh.ops.delete(self.bm, geom=list(set(fs)), context='FACES')
        es = [e for e in self.bm.edges if e.is_boundary and all(abs(math.hypot(-v.co.y - zc, v.co.z - R) - r) < 0.02 or v.co.z < R for v in e.verts) and abs(-e.verts[0].co.y - zc) < r + 0.05 and abs(e.verts[0].co.x) > inner]
        for inset, mat in ((0.018, 'paint'), (None, 'black')):
            r2 = bmesh.ops.extrude_edge_only(self.bm, edges=es)
            vs = [g for g in r2['geom'] if isinstance(g, bmesh.types.BMVert)]
            es = [g for g in r2['geom'] if isinstance(g, bmesh.types.BMEdge)]
            low = self.sill[1](clamp(zc, self.zt, self.zn)) + 0.06
            for g in r2['geom']:
                if isinstance(g, bmesh.types.BMFace): g.material_index = MI[mat if g.calc_center_median().z > low else 'black']
            for v in vs:
                s = math.copysign(1, v.co.x)
                v.co.x = v.co.x - s * inset if inset else s * inner
                if inset is None: continue
        # внутренняя стенка ниши
        for s in (1, -1):
            ring = [self.part_well.bm.verts.new(B(s * inner, max(self.sill[1](zc) + 0.01, R + r * 1.02 * math.sin(i * 2 * math.pi / n)), zc + r * 1.02 * math.cos(i * 2 * math.pi / n))) for i in range(n)]
            f = self.part_well.bm.faces.new(ring if s < 0 else ring[::-1])
            f.material_index = MI['black']

    # обшивка салона: изнутри кузов тёмный, а не прозрачный
    def liner(self, z0, z1):
        P, keep = Part(), {MI['glass']}
        for f in self.bm.faces:
            c = f.calc_center_median()
            if z0 < -c.y < z1 and c.z > 0.3 and f.material_index not in keep and len(f.verts) < 7:
                try: P.bm.faces.new([P.bm.verts.new(v.co - v.normal * 0.02) for v in reversed(f.verts)]).material_index = MI['dash']
                except ValueError: pass
        return P

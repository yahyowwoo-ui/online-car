# Детали машин: колёса, фары, салон, зеркала, выхлоп
import math, bmesh
from mathutils import Vector
from carlib import *


# колесо: наружная сторона +X. Возвращает (вращающаяся часть, неподвижный суппорт)
def wheel(R, W, S, q=1.0):
    p, still = Part(), Part()
    seg = max(12, round(48 * q))
    x, rr = W / 2, R * S.get('rim', 0.7)
    fine = q > 0.7
    # шина: округлые плечи, канавки протектора, боковина
    w = W * 0.5
    prof = [(-w + 0.012, rr, 'rubber'), (-w, rr + 0.02, 'rubber'), (-w, R - 0.05, 'rubber'), (-w + 0.012, R - 0.018, 'rubber'), (-w + 0.035, R - 0.003, 'tread')]
    if fine:
        for g in (-0.42, 0.0, 0.42):
            c = g * W * 0.5
            prof += [(c - 0.008, R, 'tread'), (c - 0.005, R - 0.009, 'line'), (c + 0.005, R - 0.009, 'line'), (c + 0.008, R, 'tread')]
    prof += [(w - 0.035, R - 0.003, 'rubber'), (w - 0.012, R - 0.018, 'rubber'), (w, R - 0.05, 'rubber'), (w + 0.002, (R + rr) / 2, 'rubber'), (w, rr + 0.02, 'rubber'), (w - 0.012, rr + 0.004, 'rim'), (w - 0.004, rr - 0.004, 'rim'), (w - 0.01, rr - 0.018, 'rim'), (w - 0.05, rr - 0.03, 'rim'), (-w + 0.03, rr - 0.04, 'gun')]
    col = S.get('col', 'rim')
    prof = [(a, r, col if m == 'rim' else m) for a, r, m in prof]
    notch = (lambda j, i: 0.988 if fine and abs(prof[j][1] - (R - 0.003)) < 1e-6 and i % 2 else 1)
    p.lathe((0, 0, 0), prof, seg, 'x', cap=(False, False), mod=notch)
    p.lathe((0, 0, 0), [(-w + 0.03, rr - 0.04, 'black'), (-w + 0.031, 0.02, 'black')], seg, 'x', cap=(False, True))
    r0 = rr - 0.03
    dx = w - 0.1
    if fine:
        # вентилируемый диск с отверстиями
        p.lathe((dx - 0.03, 0, 0), [(0, r0 * 0.42, 'disc'), (0, r0 * 0.86, 'disc'), (0.022, r0 * 0.86, 'disc'), (0.022, r0 * 0.42, 'gun')], 36, 'x')
        for ring, n in ((0.55, 12), (0.68, 12), (0.79, 12)):
            for k in range(n):
                a = (k + ring * 7) * 2 * math.pi / n
                p.lathe((dx - 0.007, r0 * ring * math.cos(a), r0 * ring * math.sin(a)), [(0, 0.006, 'line'), (0.0006, 0.006, 'line')], 6, 'x')
        # суппорт: стоит на месте, пока колесо крутится
        cal = S.get('cal', 'red')
        for a in (-0.34, -0.17, 0.0, 0.17, 0.34):
            t = math.pi * 0.86 + a
            still.box((dx - 0.018, r0 * 0.74 * math.sin(t), r0 * 0.74 * math.cos(t)), (0.075, r0 * 0.34, r0 * 0.17), cal, 0.008, rx=-(t - math.pi / 2))
    n, wd, kind = S.get('n', 5), S.get('w', 0.2), S.get('kind', 'solid')
    face = w - 0.014
    if kind == 'cap':     # ретро-колпак
        p.lathe((0, 0, 0), [(face - 0.03, r0, 'cream'), (face - 0.012, r0 * 0.86, 'cream'), (face, r0 * 0.7, 'chrome'), (face - 0.004, r0 * 0.62, 'chrome'), (face + 0.014, r0 * 0.4, 'chrome'), (face + 0.03, r0 * 0.12, 'chrome')], seg, 'x', cap=(False, True))
        return p, still
    def spoke(a, w0, w1, twist=0.0, r1=None):
        bm = bmesh.new()
        rows = []
        steps = 5 if fine else 2
        for i in range(steps + 1):
            u = i / steps
            r = lerp(r0 * 0.12, r1 or (rr - 0.012), u)
            ww = lerp(w0, w1, u) * (1 - 0.16 * math.sin(u * math.pi))
            t = a + twist * u
            dish = S.get('dish', 0.03) * math.sin(u * math.pi * 0.5 + math.pi / 2) * -1 + lerp(0, 0.0, u)
            zf = face + dish * (1 - u) - 0.004
            row = []
            for s, d in ((-0.5, -0.012), (-0.36, 0), (0.36, 0), (0.5, -0.012), (0.5, -0.045), (-0.5, -0.045)):
                e = s * ww
                row.append(bm.verts.new(B(zf + d, r * math.cos(t) - e * math.sin(t), r * math.sin(t) + e * math.cos(t))))
            rows.append(row)
        for a1, b1 in zip(rows, rows[1:]):
            for k in range(6):
                bm.faces.new((a1[k], b1[k], b1[(k + 1) % 6], a1[(k + 1) % 6])).material_index = MI[col if k in (0, 1, 2) or S.get('mono') else 'gun']
        for r2 in (rows[0], rows[-1]): bm.faces.new(r2).material_index = MI[col]
        outward(bm)
        p.add(bm)
    for i in range(n):
        a = i * 2 * math.pi / n
        if kind == 'twin':
            for s in (-1, 1): spoke(a + s * S.get('gap', 0.13), wd * rr * 0.55, wd * rr * 0.6, -s * S.get('gap', 0.13) * 0.25)
        elif kind == 'y':
            spoke(a, wd * rr, wd * rr * 0.8, 0, rr * 0.6)
            for s in (-1, 1): spoke(a, wd * rr * 0.55, wd * rr * 0.5, s * math.pi / n * 0.62)
        elif kind == 'turbine': spoke(a, wd * rr, wd * rr * 0.8, 0.5)
        else: spoke(a, wd * rr, wd * rr * S.get('flare', 1.15))
    hub = S.get('hubr', 0.2) * rr
    p.lathe((0, 0, 0), [(face - 0.07, hub * 1.15, col), (face - 0.022 - S.get('dish', 0.03), hub * 1.15, col), (face - 0.012 - S.get('dish', 0.03), hub, col), (face - 0.012 - S.get('dish', 0.03), hub * 0.55, S.get('cap', 'gun')), (face + 0.002 - S.get('dish', 0.03), hub * 0.45, S.get('cap', 'gun'))], max(8, round(20 * q)), 'x')
    if fine:
        for i in range(5):
            a = i * 2 * math.pi / 5 + 0.3
            p.lathe((face - 0.016 - S.get('dish', 0.03), hub * 0.8 * math.cos(a), hub * 0.8 * math.sin(a)), [(0, 0.011, 'chrome'), (0.014, 0.01, 'chrome')], 6, 'x')
    return p, still


# круглая фара: хромированное кольцо, отражатель, линза, стекло
def round_lamp(p, lens, x, y, z, r, ring='chrome', drl=True, mirror=True):
    p.lathe((x, y, z), [(-0.05, r, ring), (0.012, r, ring), (0.016, r * 0.94, ring), (0.004, r * 0.9, 'steel'), (-0.045, r * 0.45, 'steel'), (-0.05, r * 0.1, 'steel')], 28, 'z', mirror=mirror, cap=(True, True))
    p.lathe((x, y, z), [(-0.05, r * 0.34, 'gun'), (-0.02, r * 0.34, 'gun'), (-0.015, r * 0.3, 'lamp'), (-0.004, r * 0.16, 'lamp')], 16, 'z', mirror=mirror)
    if drl: p.lathe((x, y, z), [(-0.018, r * 0.82, 'lamp'), (-0.008, r * 0.8, 'lamp'), (-0.008, r * 0.72, 'lamp'), (-0.018, r * 0.7, 'lamp')], 28, 'z', mirror=mirror, cap=(False, False))
    lens.lathe((x, y, z), [(0.008, r * 0.92, 'lens'), (0.026, r * 0.7, 'lens'), (0.034, r * 0.3, 'lens')], 24, 'z', mirror=mirror, cap=(False, True))

def pipe(p, x, y, z, r, mirror=True, mat='chrome', length=0.16):
    p.lathe((x, y, z), [(length, r * 0.92, mat), (0.0, r, mat), (-0.004, r * 0.95, mat), (0.0, r * 0.84, 'gun'), (length * 0.8, r * 0.8, 'line')], 20, 'z', mirror=mirror, cap=(True, True))

def mirror_pair(P, x, y, z, mat='paint', s=1.0, arm='plastic'):
    for key, sd in (('mirrorL', 1), ('mirrorR', -1)):
        p = P(key)
        p.box((x + 0.05 * s, y - 0.045 * s, z), (0.13 * s, 0.022 * s, 0.05 * s), arm, 0.008, rz=0.25, side=sd)
        p.box((x + 0.135 * s, y + 0.015 * s, z + 0.01), (0.17 * s, 0.115 * s, 0.1 * s), mat, 0.034 * s, tx=0.9, tz=0.7, side=sd, seg=3)
        p.box((x + 0.135 * s, y + 0.013 * s, z - 0.04 * s), (0.145 * s, 0.09 * s, 0.012), 'gloss', 0.004, side=sd)
        p.box((x + 0.135 * s, y + 0.013 * s, z - 0.047 * s), (0.132 * s, 0.078 * s, 0.004), 'chrome', 0, side=sd)

def handle(p, x, y, z, mat='chrome', L=0.15):
    p.box((x, y, z), (0.03, 0.022, L), mat, 0.008, mirror=True)
    p.box((x - 0.012, y - 0.004, z), (0.012, 0.045, L * 0.7), 'line', 0.004, mirror=True)

# салон: пол, приборная панель с экраном, руль, сиденья, консоль
def interior(C, wheelpart, rows=2, seat='seat', dy=0.0, width=0.62, dashz=None, floor=0.24, rear_low=False, pitch=0.88):
    p = Part()
    I = C['cab']            # (передняя стенка, задняя стенка, высота подоконника)
    zf, zb, yb = I
    p.box((0, floor + dy, (zf + zb) / 2), (1.45, 0.05, zf - zb), 'black', 0)
    p.box((0, (floor + yb) / 2 - 0.03, zf - 0.02), (1.56, yb - floor, 0.05), 'black', 0)  # стенка моторного отсека
    for s in (1, -1): p.box((0.75 * s, (floor + yb) / 2 - 0.05, (zf + zb) / 2), (0.05, yb - floor - 0.08, zf - zb), 'dash', 0.01)  # обивка дверей
    # полка под лобовым стеклом: доходит до самого капота, под него из салона не заглянуть
    zs = C['screens'][0][1]
    bow = Curve(C.get('bow', [(-3, 0), (3, 0)]))
    edge, crown = Curve([(z, y) for z, _, y in C['edge']])(zs), Curve(C['top'])(zs)
    # панель — одна гладкая поверхность от стекла до колен: полка, мягкий валик, светлая вставка, низ
    N, line = 24, []
    bm = bmesh.new()
    for k in range(N + 1):
        t = -1 + 2 * k / N
        x, w = t * 0.735, 1 - abs(t) ** 2.2
        zc, yc = zs + bow(zs) * w + 0.02, lerp(edge, crown, max(0, 1 - abs(t) ** 3)) - 0.014
        near = zf - 0.20 - 0.035 * (1 - t * t)      # валик чуть выгнут к водителю
        prof = [(yc - 0.38, zc - 0.03, 'black'), (yc - 0.012, zc - 0.03, 'dash'), (lerp(yc, yb + 0.012, 0.55), lerp(zc, near, 0.5), 'dash'), (yb + 0.012, near + 0.05, 'dash'), (yb - 0.004, near, 'dash'), (yb - 0.034, near - 0.014, 'dash'),
                (yb - 0.046, near - 0.006, 'gun'), (yb - 0.058, near - 0.006, 'dash'), (yb - 0.12, near + 0.012, 'seat'), (yb - 0.27, near + 0.05, 'seat'), (yb - 0.30, near + 0.16, 'black')]
        line.append([(bm.verts.new(B(x, y, z)), m) for y, z, m in prof])
    for a, b in zip(line, line[1:]):
        for q in range(len(a) - 1): bm.faces.new((a[q][0], b[q][0], b[q + 1][0], a[q + 1][0])).material_index = MI[a[q][1]]
    bm.normal_update()
    bm.faces.ensure_lookup_table()
    if bm.faces[N // 2 * 10 + 1].normal.z < 0:  # полка должна смотреть вверх
        for f in bm.faces: f.normal_flip()
    p.add(bm)
    # щиток водителя: козырёк, рамка и тёмное стекло; сам рисунок приборов кладёт игра (public/js/cabin.js)
    sx, sy, sz = 0.36, yb - (0.13 if C['roofy'] - 0.265 - yb < 0.2 else 0.08), zf - 0.43  # в низких машинах глаза ниже — руль опущен, чтобы не закрывал приборы
    gy, gz = yb + 0.018, zf - 0.262
    p.box((sx, gy + 0.062, gz + 0.045), (0.372, 0.016, 0.13), 'dash', 0.007, rx=0.10, seg=3)
    for e in (-1, 1): p.box((sx + e * 0.178, gy + 0.004, gz + 0.045), (0.016, 0.122, 0.12), 'dash', 0.006)
    p.box((sx, gy - 0.002, gz + 0.02), (0.344, 0.122, 0.02), 'black', 0.004, rx=0.16)
    C['gauge'] = [sx, gy, gz + 0.006, 0.330, 0.1134, 0.16]
    # большой экран посередине в тонкой рамке
    my, mz = yb - 0.012, zf - 0.272
    p.box((-0.03, my, mz + 0.012), (0.285, 0.170, 0.016), 'gloss', 0.007, rx=0.20, seg=3)
    C['media'] = [-0.03, my, mz + 0.0022, 0.268, 0.154, 0.20]
    # воздуховоды и крутилки
    for x in (0.655, -0.255, -0.66):
        p.box((x, yb - 0.085, zf - 0.232), (0.125, 0.052, 0.03), 'gun', 0.008)
        for k in range(3): p.box((x, yb - 0.099 + k * 0.014, zf - 0.249), (0.108, 0.004, 0.012), 'black', 0)
    for x in (-0.10, -0.03, 0.04): p.lathe((x, yb - 0.150, zf - 0.228), [(0.02, 0.021, 'gun'), (-0.012, 0.020, 'gun'), (-0.016, 0.014, 'plastic')], 14)
    # руль: толстый обод, три широкие спицы, подушка, рычаги за рулём
    ring = [(sx + 0.176 * math.cos(a), sy + 0.176 * math.sin(a) * 0.93 * (0.90 if math.sin(a) < -0.75 else 1), sz - 0.176 * math.sin(a) * 0.36) for a in (k * 2 * math.pi / 28 for k in range(28))]
    p.steer = [sx, sy, sz]
    wheelpart.tube(ring, 0.0165, 'seat', 8, closed=True)
    wheelpart.box((sx, sy, sz + 0.004), (0.125, 0.105, 0.038), 'plastic', 0.018, rx=0.36, seg=3)
    for e in (-1, 1):
        wheelpart.box((sx + e * 0.112, sy + 0.004, sz + 0.004), (0.115, 0.040, 0.016), 'gun', 0.006, rx=0.36)
        wheelpart.box((sx + e * 0.092, sy + 0.006, sz - 0.008), (0.042, 0.026, 0.008), 'black', 0.004, rx=0.36)
    wheelpart.box((sx, sy - 0.098, sz + 0.038), (0.050, 0.110, 0.014), 'gun', 0.006, rx=0.36)
    p.tube([(sx, sy, sz + 0.03), (sx, sy + 0.02, zf - 0.2)], 0.030, 'plastic', 8)
    for e in (-1, 1): p.tube([(sx, sy + 0.012, sz + 0.075), (sx + e * 0.155, sy + 0.035, sz + 0.055)], 0.007, 'plastic', 6)
    p.box((0, floor + 0.17 + dy, (zf + zb) / 2 + 0.05), (0.2, 0.24, (zf - zb) * 0.62), 'plastic', 0.03)
    p.tube([(0, floor + 0.28 + dy, zf - 0.62), (0, floor + 0.4 + dy, zf - 0.66)], 0.012, 'chrome', 6)
    p.box((0, floor + 0.41 + dy, zf - 0.66), (0.045, 0.05, 0.045), 'seat', 0.02)
    z = zf - 0.88
    for k in range(rows):
        for s in (1, -1):
            x = 0.36 * s
            p.box((x, floor + 0.2 + dy, z), (0.5 if k == 0 else 0.62, 0.17, 0.5), seat, 0.055, seg=3)
            if k and rear_low:  # задний диванчик под покатой крышей
                p.box((x, floor + 0.36 + dy, z - 0.26), (0.62, 0.32, 0.14), seat, 0.05, rx=-0.25, seg=3)
                continue
            p.box((x, floor + 0.52 + dy, z - 0.27), (0.5 if k == 0 else 0.62, 0.58, 0.15), seat, 0.06, tx=0.84, rx=-0.2, seg=3)
            for e in (-1, 1):
                p.box((x + e * 0.21, floor + 0.46 + dy, z - 0.2), (0.08, 0.44, 0.17), 'seat2' if seat == 'seat' else 'seat', 0.035, rx=-0.2)
            p.box((x, floor + 0.89 + dy, z - 0.37), (0.24, 0.16, 0.09), seat, 0.04, rx=-0.15, seg=3)
        z -= pitch
        if z < zb + 0.25: break
    p.box((0, C['roofy'] - 0.14, C.get('mirz', zf - 0.62)), (0.2, 0.055, 0.02), 'plastic', 0.012)
    return p

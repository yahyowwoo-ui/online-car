# Центр Душанбе из открытых данных -> public/maps/dushanbe.json (масштаб 1:1, метры).
# Дороги, дома, парки, вода: © участники OpenStreetMap, лицензия ODbL. Высоты: SRTM (NASA/USGS), общественное достояние.
# Запуск: python scripts/import-dushanbe.py <папка с roads.json builds.json places.json srtm.json>
import json, math, sys, collections
sys.stdout.reconfigure(encoding='utf-8')
SRC = sys.argv[1]
LAT, LON = 38.578, 68.785  # точка (0, 0) игры
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110990
LX, LZ = 1700, 1960  # граница участка
def load(n): return json.load(open(f'{SRC}/{n}.json', encoding='utf8'))['elements']
def xz(p): return ((p['lon'] - LON) * KX, (LAT - p['lat']) * KZ)  # x — восток, z — юг
def inside(p): return abs(p[0]) < LX and abs(p[1]) < LZ
def dist(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def name_of(t): return t.get('name:tg') or t.get('name') or ''

# ---------- дороги ----------
RANK = {'trunk': 5, 'primary': 4, 'secondary': 3, 'tertiary': 2, 'residential': 1, 'unclassified': 1, 'living_street': 1}
pos, ways = {}, []
for e in load('roads'):
    t = e['tags']
    hw = t['highway'].replace('_link', '')
    if e['type'] != 'way' or hw not in RANK or t.get('area') == 'yes' or t.get('tunnel') == 'yes': continue
    one = t.get('oneway') in ('yes', '1', '-1') or t.get('junction') in ('roundabout', 'circular')
    try: lanes = int(float(t.get('lanes', '0').split(';')[0]))
    except ValueError: lanes = 0
    link = t['highway'].endswith('_link')
    bridge = t.get('bridge') not in (None, 'no') and float(t.get('layer', '1') or 1) > 0
    if not lanes: lanes = (1 if link else {5: 3, 4: 3, 3: 2, 2: 2, 1: 1}[RANK[hw]]) if one else {5: 6, 4: 4, 3: 4, 2: 2, 1: 2}[RANK[hw]]
    lanes = min(lanes, 4 if one else 8)
    run = []
    def flush():
        if len(run) > 1: ways.append({'br': bridge, 'n': run[:], 'name': name_of(t), 'rank': RANK[hw], 'one': one, 'lanes': lanes, 'link': link})
        run.clear()
    ids = e['nodes'] if t.get('oneway') != '-1' else e['nodes'][::-1]
    geo = e['geometry'] if t.get('oneway') != '-1' else e['geometry'][::-1]
    for i, g in zip(ids, geo):
        if not g: flush(); continue
        p = xz(g)
        if inside(p): pos[i] = p; run.append(i)
        else: flush()
    flush()
# совсем короткие точки сливаем: перекрёсток из четырёх узлов через 6 м становится одним
deg = collections.Counter(i for w in ways for i in set(w['n']))
for w in ways:
    for i in (w['n'][0], w['n'][-1]): deg[i] += 0
near = collections.defaultdict(list)
cross = [i for i in deg if deg[i] > 1]
join = {}
for i in cross:
    c = (round(pos[i][0] / 9), round(pos[i][1] / 9))
    hit = next((j for a in (-1, 0, 1) for b in (-1, 0, 1) for j in near[(c[0] + a, c[1] + b)] if dist(pos[i], pos[j]) < 8), None)
    if hit is None: near[c].append(i)
    else: join[i] = hit
for w in ways:
    n = []
    for i in w['n']:
        i = join.get(i, i)
        if not n or n[-1] != i: n.append(i)
    w['n'] = n
ways = [w for w in ways if len(w['n']) > 1]
# мосты: отрезки, которые идут над другой дорогой или рекой
spans = {}
for w in ways:
    if w['br']:
        for a, b in zip(w['n'], w['n'][1:]): spans[frozenset((a, b))] = 1
def angle(a, b, c):
    u, v = (pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]), (pos[c][0] - pos[b][0], pos[c][1] - pos[b][1])
    return abs(math.degrees(math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])))
# куски одной улицы соединяем в длинную дорогу
ways.sort(key=lambda w: -w['rank'])
used, chains = set(), []
ends = collections.defaultdict(list)
for k, w in enumerate(ways): ends[w['n'][0]].append(k); ends[w['n'][-1]].append(k)
for k, w in enumerate(ways):
    if k in used: continue
    used.add(k)
    n = w['n'][:]
    for side in (1, 0):
        while n[0] != n[-1]:
            e = n[-1] if side else n[0]; prev = n[-2] if side else n[1]
            best = None
            for q in ends[e]:
                v = ways[q]
                if q in used or v['one'] != w['one'] or v['rank'] != w['rank'] or v['lanes'] != w['lanes'] or v['link'] != w['link'] or (v['name'] and w['name'] and v['name'] != w['name']): continue
                m = v['n']
                if side: m = m if m[0] == e else None if w['one'] else m[::-1]
                else: m = m if m[-1] == e else None if w['one'] else m[::-1]
                if not m or (m[0] if side else m[-1]) != e: continue
                a = angle(prev, e, m[1]) if side else angle(m[-2], e, prev)
                if a < 40 and (best is None or a < best[0]): best = (a, q, m)
            if not best: break
            used.add(best[1]); n = n + best[2][1:] if side else best[2][:-1] + n
    chains.append({**w, 'n': n})
length = lambda n: sum(dist(pos[a], pos[b]) for a, b in zip(n, n[1:]))
# обрывки и короткие тупики дворов не нужны
for _ in range(3):
    cnt = collections.Counter(i for c in chains for i in set(c['n']))
    chains = [c for c in chains if length(c['n']) > (70 if min(cnt[c['n'][0]], cnt[c['n'][-1]]) < 2 else 12)]
# оставляем только связанную сеть: на любую улицу можно доехать
cnt = collections.Counter(i for c in chains for i in set(c['n']))
adj = collections.defaultdict(set)
for k, c in enumerate(chains):
    for i in c['n']: adj[i].add(k)
seen, group = set(), []
for k in range(len(chains)):
    if k in seen: continue
    st, g = [k], []
    seen.add(k)
    while st:
        q = st.pop(); g.append(q)
        for i in chains[q]['n']:
            for r in adj[i]:
                if r not in seen: seen.add(r); st.append(r)
    group.append(g)
group.sort(key=lambda g: -sum(length(chains[q]['n']) for q in g))
chains = [chains[q] for q in sorted(group[0])]
cnt = collections.Counter(i for c in chains for i in set(c['n']))
def rdp(p, e):
    if len(p) < 3: return p
    a, b = p[0][1], p[-1][1]; L = dist(a, b) or 1; m, at = 0, 0
    for i in range(1, len(p) - 1):
        q = p[i][1]; d = abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / L if dist(a, b) > 1 else dist(a, q)
        if d > m: m, at = d, i
    return [p[0], p[-1]] if m < e else rdp(p[:at + 1], e)[:-1] + rdp(p[at:], e)
nodes, roads, num = {}, [], {}
r1 = lambda v: round(v, 1)
for c in chains:
    pts, run = [], []
    loop = c['n'][0] == c['n'][-1] and len(c['n']) > 3
    seq = [(i, pos[i]) for i in c['n']]
    parts, cur = [], [seq[0]]
    for q in seq[1:]:
        cur.append(q)
        if cnt[q[0]] > 1: parts.append(cur); cur = [q]
    if len(cur) > 1: parts.append(cur)
    keep = [seq[0]]
    for s in parts: keep += rdp(s, 0.7)[1:]
    if loop: keep = keep[:-1]
    out = []
    for k, (i, p) in enumerate(keep):
        if out:
            # длинный прямой кусок держим прямым: опорные точки у обоих концов
            a = keep[k - 1][1]; L = dist(a, p)
            if L > 44:
                for u in (14 / L, 1 - 14 / L): out.append([r1(a[0] + (p[0] - a[0]) * u), r1(a[1] + (p[1] - a[1]) * u)])
        if cnt[i] > 1 or (loop and k == 0):
            if i not in num: num[i] = f'n{len(num)}'; nodes[num[i]] = [r1(p[0]), r1(p[1])]
            out.append(num[i])
        else: out.append([r1(p[0]), r1(p[1])])
    if len(out) < 2: continue
    n = c['lanes']
    half = round((n * 3.3 + 1.2) / 2, 1) if c['rank'] > 1 else (3.6 if not c['one'] else 2.8)
    roads.append({'k': 'ave' if c['rank'] >= 4 else 'st', 'name': c['name'], 'half': max(half, 2.8), 'lanes': n if c['one'] else max(1, n // 2), 'one': int(c['one']), 'r': c['rank'], 'loop': int(loop), 'pts': out})
    br = [[r1(v) for v in (*pos[a], *pos[b])] for a, b in zip(c['n'], c['n'][1:]) if frozenset((a, b)) in spans]
    if br: roads[-1]['br'] = br

# ---------- дома ----------
def ring(g): return [xz(q) for q in g if q]
def area(p): return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1])) / 2
def clean(p):
    if dist(p[0], p[-1]) < 0.05: p = p[:-1]
    q = [(k, v) for k, v in enumerate(p)]
    if len(q) > 4:
        far = max(range(len(p)), key=lambda k: dist(p[0], p[k]))
        s = rdp(q[:far + 1], 0.45)[:-1] + rdp(q[far:] + [(len(p), p[0])], 0.45)[:-1]
        p = [v for _, v in s]
    return p if area(p) > 0 else p[::-1]
TALL = {'apartments': 5, 'house': 1, 'detached': 1, 'garage': 1, 'garages': 1, 'hotel': 6, 'office': 5, 'school': 3, 'kindergarten': 2, 'mosque': 2, 'university': 4, 'hospital': 4, 'government': 4, 'public': 3, 'commercial': 3, 'retail': 2, 'residential': 3, 'shed': 1, 'roof': 1}
builds, known, seen_c = [], 0, set()
for e in load('builds'):
    t = e['tags']
    geo = e.get('geometry')
    if e['type'] == 'relation':
        o = [m for m in e['members'] if m.get('role') == 'outer' and m.get('geometry')]
        geo = max((m['geometry'] for m in o), key=len) if o else None
    if not geo or len(geo) < 4: continue
    p = clean(ring(geo))
    if len(p) < 3: continue
    A = area(p); cx, cz = sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p)
    if A < 28 or not inside((cx, cz)): continue
    key = (round(cx), round(cz))
    if key in seen_c: continue
    seen_c.add(key)
    exact = 1
    try:
        if 'height' in t: H = float(t['height'].split()[0].replace(',', '.'))
        elif 'building:levels' in t: H = float(t['building:levels'].split(';')[0].replace(',', '.')) * 3.3 + 1.2
        else: raise ValueError
    except ValueError:
        # этажность неизвестна: оцениваем по типу и площади, помечаем приблизительной
        exact = 0
        lv = TALL.get(t.get('building'), 0) or (1 if A < 260 else 3 if A < 600 else 4)
        H = lv * 3.3 + 1.2
    known += exact
    builds.append({'p': [round(v * 10) for q in p for v in q], 'h': r1(max(3.2, min(190, H))), 'e': exact, 't': t.get('building', 'yes'), 'n': name_of(t)})

# ---------- вода, парки, точки ----------
river, water, parks, marks = [], [], [], []
for e in load('places'):
    t = e['tags']
    if e['type'] == 'node':
        k = 'signal' if t.get('highway') == 'traffic_signals' else 'bus' if t.get('highway') == 'bus_stop' else 'pole' if t.get('man_made') == 'flagpole' else 'monument' if t.get('historic') in ('monument', 'memorial') else ''
        p = xz(e)
        if k and inside(p): marks.append([k, r1(p[0]), r1(p[1]), name_of(t)])
        continue
    if e['type'] != 'way' or not e.get('geometry'): continue
    p = ring(e['geometry'])
    if t.get('waterway') in ('river', 'canal', 'stream'):
        river.append({'k': t['waterway'], 'n': name_of(t), 'w': 34 if t['waterway'] == 'river' else 5, 'p': [r1(v) for q in p for v in q]})
    elif len(p) > 3 and any(inside(q) for q in p):
        p = clean(p)
        if t.get('natural') == 'water' and area(p) > 60: water.append({'n': name_of(t), 'k': t.get('water', ''), 'p': [r1(v) for q in p for v in q]})
        elif t.get('leisure') in ('park', 'garden', 'pitch', 'stadium') and area(p) > 200: parks.append({'k': t['leisure'], 'n': name_of(t), 'p': [r1(v) for q in p for v in q]})

# ---------- высоты ----------
S = json.load(open(f'{SRC}/srtm.json'))
assert len(S) == 441 + 13 * 96, f'высот {len(S)}'
S = [v if v is not None else 850 for v in S]
out = {'name': 'Душанбе', 'lat': LAT, 'lon': LON, 'nodes': nodes, 'roads': roads, 'builds': builds, 'river': river, 'water': water, 'parks': parks, 'marks': marks,
       'grid': {'n': 21, 'step': 240, 'h': S[:441]}, 'ring': {'r': [3500, 5000, 6500, 8000, 10000, 12000, 14500, 17000, 20000, 23500, 27500, 32000, 38000], 'n': 96, 'h': [round(v) for v in S[441:]]},
       'source': '© OpenStreetMap contributors, ODbL. SRTM (NASA/USGS)'}
s = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
open('public/maps/dushanbe.json', 'w', encoding='utf8').write(s)
km = sum(length(c['n']) for c in chains) / 1000
print('мостов', sum(len(q.get('br', [])) for q in roads))
print(f'дорог {len(roads)}, {km:.1f} км, перекрёстков {len(nodes)}, отброшено не связанных кусков {sum(len(g) for g in group[1:])}')
print(f'домов {len(builds)}, с известной высотой {known}, парков {len(parks)}, водоёмов {len(water)}, рек и каналов {len(river)}, точек {len(marks)}')
print('самые высокие:', [(b['h'], b['n']) for b in sorted(builds, key=lambda b: -b['h'])[:8]])
L = collections.Counter()
for r, c in zip(roads, chains): L[r['name']] += length(c['n'])
print('улицы:', [(n, round(v)) for n, v in L.most_common(16)])
print('размер', len(s) // 1024, 'КБ; высоты города', min(S[:441]), max(S[:441]), 'горы до', max(S[441:]))

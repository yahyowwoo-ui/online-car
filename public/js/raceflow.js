// Поток машин на гоночной трассе. Место каждой машины — чистая функция от часов гонки и номера заезда,
// поэтому у всех игроков и у ботов на сервере машины стоят в одних и тех же местах без передачи по сети.
const MODELS = ['sedan', 'hatch', 'bus', 'jeep', 'coupe', 'sedan'];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function random(seed) { let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

export class RaceFlow {
  // seed — время старта: одно на всех участников
  constructor(track, seed) {
    this.track = track;
    this.seed = seed;
    const r = random(seed), N = track.N, L = N * track.seg, h = track.half;
    for (let k = 0; k < 5; k++) r();
    // три ряда попутных машин: справа медленные, слева быстрее; между рядами широкий проезд
    const raw = [-0.62 * h, 0, 0.62 * h].map((base) => Array.from({ length: N }, (_, i) => {
        let o = base;
        let best = 1e9; // между двумя трамплинами слушаемся ближнего
        for (const q of track.ramps) {
          // трамплин объезжаем заранее
          const d = (((q.i - i) * track.seg) % L + L) % L, back = L - d;
          if (Math.abs(q.off) > h + 3 || !(d < 56 || back < q.len + 44) || Math.abs(base - q.off) > q.w / 2 + 2) continue;
          const away = Math.min(d, Math.max(0, back - q.len));
          if (away > best) continue;
          best = away;
          const side = base === q.off ? 1 : Math.sign(base - q.off), a = q.off + side * (q.w / 2 + 2.1), b = q.off - side * (q.w / 2 + 2.1);
          o = Math.abs(a) < h - 1.4 ? a : b;
        }
        if (track.splitAhead(i)) o = Math.abs(o) < 4 ? 4 : Math.sign(o) * Math.max(8.6, Math.abs(o)); // в чёрном ходе посередине стена: средний ряд уходит влево, крайние — к краям
        return clamp(o, -h + 1.5, h - 1.5);
      }));
    // средний ряд сдвинулся к крайнему — крайний прижимается к обочине: борт о борт не едут
    for (let i = 0; i < N; i++) (raw[2][i] = Math.min(h - 1.3, Math.max(raw[2][i], raw[1][i] + 3.5))), (raw[0][i] = Math.max(1.3 - h, Math.min(raw[0][i], raw[1][i] - 3.5)));
    this.lanes = [17, 21, 25].map((top, n) => {
      let off = raw[n];
      for (let pass = 0; pass < 2; pass++) off = off.map((_, i) => { let s = 0; for (let k = -5; k <= 5; k++) s += off[(i + k + N) % N]; return s / 11; });
      // в поворотах медленнее; машины разнесены по времени, поэтому никогда не догоняют друг друга
      const v = track.curv.map((c) => Math.min(top, Math.sqrt(6.5 / Math.max(1e-3, Math.abs(c)))));
      for (let k = 2 * N; k > 0; k--) { const i = k % N, j = (i + 1) % N; v[i] = Math.min(v[i], Math.sqrt(v[j] ** 2 + 2 * 3 * track.seg)); }
      for (let k = 0; k < 2 * N; k++) { const i = k % N, j = (i + 1) % N; v[j] = Math.min(v[j], Math.sqrt(v[i] ** 2 + 2 * 2.5 * track.seg)); }
      const at = new Float64Array(N + 1);
      // длина куска — по самому ряду: снаружи поворота путь длиннее, и машина не должна там ускоряться
      const lx = (i) => track.pts[i].x + track.side[i].x * off[i], lz = (i) => track.pts[i].z + track.side[i].z * off[i];
      for (let i = 0; i < N; i++) { const j = (i + 1) % N; at[i + 1] = at[i] + Math.max(0.5, Math.hypot(lx(j) - lx(i), lz(j) - lz(i))) / ((v[i] + v[j]) / 2); }
      return { off, v, at, T: at[N] };
    });
    this.cars = [];
    this.lanes.forEach((lane, n) => {
      const count = clamp(Math.floor(L / 430), 3, 8), gap = lane.T / count, clear = lane.at[Math.min(N, Math.ceil(150 / track.seg))], tail = lane.T - lane.at[N - Math.ceil(70 / track.seg)];
      // у стартовой решётки пусто: первая машина не ближе 150 м
      const first = clear + r() * Math.max(0, gap - clear - tail);
      for (let k = 0; k < count; k++) {
        const model = MODELS[Math.floor(r() * MODELS.length)];
        this.cars.push({ id: 9000 + this.cars.length, lane: n, phase: first + k * gap, model, taxi: model === 'sedan' && r() < 0.35, tint: r(), len: 4.6, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, v: 0, vx: 0, vz: 0, kx: 0, kz: 0, q: 0, off: 0, sig: 0, brake: false, hint: 0 });
      }
    });
  }
  // t — секунд от старта; до старта машины стоят, потом плавно трогаются
  set(t) {
    const T = this.track, N = T.N, go = Math.max(0, t), run = go - 2 * (1 - Math.exp(-go / 2)), k0 = 1 - Math.exp(-go / 2);
    for (const c of this.cars) {
      const lane = this.lanes[c.lane], s = (c.phase + run) % lane.T, at = lane.at;
      let i = c.hint;
      if (at[i] > s) i = 0;
      if (at[i + 1] < s && at[Math.min(N, i + 40)] < s) { let a = 0, b = N; while (b - a > 1) { const m = (a + b) >> 1; at[m] <= s ? (a = m) : (b = m); } i = a; }
      while (i < N - 1 && at[i + 1] <= s) i++;
      c.hint = i;
      const u = clamp((s - at[i]) / (at[i + 1] - at[i]), 0, 1), j = (i + 1) % N, mix = (a, b) => a + (b - a) * u, o = mix(lane.off[i], lane.off[j]);
      const A = T.pts[i], B = T.pts[j], sa = T.side[i], sb = T.side[j], ta = T.tan[i], tb = T.tan[j];
      c.i = i;
      c.q = (i + u) * T.seg;
      c.off = o;
      c.v = mix(lane.v[i], lane.v[j]) * k0;
      c.brake = go > 0 && lane.v[(i + 3) % N] < lane.v[i] - 0.8;
      c.x = mix(A.x, B.x) + mix(sa.x, sb.x) * o + c.kx;
      c.y = mix(A.y, B.y);
      c.z = mix(A.z, B.z) + mix(sa.z, sb.z) * o + c.kz;
      c.yaw = Math.atan2(mix(ta.x, tb.x), mix(ta.z, tb.z)) + Math.atan2(lane.off[j] - lane.off[i], T.seg);
      c.pitch = -Math.atan2(B.y - A.y, T.seg);
      c.vx = Math.sin(c.yaw) * c.v;
      c.vz = Math.cos(c.yaw) * c.v;
      const d = lane.off[(i + 8) % N] - o;
      c.sig = d > 0.9 ? 1 : d < -0.9 ? 2 : 0;
    }
    return this.cars;
  }
}

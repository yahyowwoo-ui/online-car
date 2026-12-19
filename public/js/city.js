// Карта «Ночной город»: мокрый асфальт, дома с горящими окнами, вывески, мост у моря и тоннель.
// Настоящих ламп почти нет: свет нарисован (пятна, блики на мокрой дороге, свечение) — поэтому быстро.
import * as THREE from 'three';
import { ROAD_HALF, CURB_W, WALL } from './track.js';

const CH = 8; // участки: то, что за камерой, не рисуется
const WARM = 0xffb45a, COOL = 0x9fd0ff, CYAN = 0x22e0ff, PINK = 0xff2f9a, RED = 0xff2a36, AMBER = 0xffa21a;
const WORDS = ['NITRO', 'ЧОЙХОНА', 'МОТОР', 'ХОТЕЛ', 'ДРИФТ', 'КАФЕ 24', 'ТУРБО', 'СОЗ', 'КИНО', 'ПАМИР', 'SPEED', 'ДУШАНБЕ', 'АРКАДА', 'RUSH'];
const SIGN_COL = ['#ff3d8b', '#ffb02e', '#2fe3ff', '#ff4b3a', '#8dff5a', '#ffd84a', '#3aa8ff'];

function seeded(s) {
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.redraw = () => {
    draw(c.getContext('2d'), w, h);
    t.needsUpdate = true;
  };
  if (!o.data) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat !== false) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = o.aniso || 4;
  return t;
}

// копит четырёхугольники с координатами текстуры и цветом
class Quads {
  constructor() {
    this.p = [];
    this.u = [];
    this.c = [];
    this.i = [];
  }
  quad(a, b, c, d, uv, c0 = [1, 1, 1], c1 = c0) {
    const n = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    this.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]);
    this.c.push(...c0, ...c0, ...c1, ...c1);
    this.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.matrixAutoUpdate = false;
    return m;
  }
}
const rgb = (hex, k = 1) => {
  const c = new THREE.Color(hex);
  return [c.r * k, c.g * k, c.b * k];
};

export class City {
  constructor(track, group) {
    Object.assign(this, { track, group });
    this.rnd = seeded(77120);
    this.lamps = []; // { x, y, z, h, c, r } — источники для бликов и свечения
    this.taken = [];
    this.startPos = track.at(0, 0);
    const N = track.N;
    // тоннель — западная прямая, мост — восточный берег
    this.zone = (i) => {
      const p = track.pts[((Math.floor(i) % N) + N) % N];
      return p.x < -302 && p.z > -95 && p.z < 62 ? 'tunnel' : p.x > 208 ? 'bridge' : '';
    };
    this.road();
    this.walls();
    this.tunnel();
    this.bridge();
    this.streetLamps();
    this.buildings();
    this.gantries();
    this.ground();
    this.sky();
    this.glows();
  }
  paved() {
    return true;
  }
  v(i, off, dy = 0) {
    const N = this.track.N, f = Math.floor(i), k = ((f % N) + N) % N, n = (k + 1) % N, u = i - f;
    const p = this.track.pts[k], q = this.track.pts[n], s = this.track.side[k], e = this.track.side[n];
    const m = (a, b) => a + (b - a) * u;
    return [m(p.x, q.x) + m(s.x, e.x) * off, m(p.y, q.y) + dy, m(p.z, q.z) + m(s.z, e.z) * off];
  }
  chunkOf(i) {
    const N = this.track.N;
    return Math.floor(((((i % N) + N) % N) / N) * CH);
  }
  add(list, mat, shadow = false) {
    for (const q of new Set(list)) {
      if (!q.p.length) continue;
      const m = q.mesh(mat);
      m.receiveShadow = shadow;
      this.group.add(m);
    }
  }
  chunks() {
    return Array.from({ length: CH }, () => new Quads());
  }
  // мелочь (вывески, крыши, столбы, неон) — одной сеткой на весь город: меньше вызовов отрисовки
  single() {
    const q = new Quads();
    return Array.from({ length: CH }, () => q);
  }

  // ---------- мокрая дорога ----------
  road() {
    const r = this.rnd, W = WALL + 0.4, K = (ROAD_HALF + CURB_W) / W, E = ROAD_HALF / W;
    const px = (w, k) => ((k + 1) / 2) * w;
    const puddles = Array.from({ length: 15 }, () => [0.1 + r() * 0.8, r(), 0.02 + r() * 0.06, 0.04 + r() * 0.09, (r() - 0.5) * 0.5]);
    const blob = (g, w, h, grow) => {
      for (const [x, y, a, b, t] of puddles)
        for (const dy of [-1, 0, 1]) {
          g.beginPath();
          g.ellipse(x * w, (y + dy) * h, a * w * grow, b * h * grow, t, 0, 7);
          g.fill();
        }
    };
    const map = canvasTex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#23262d';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26000; i++) {
        const v = 22 + r() * 34;
        g.fillStyle = `rgba(${v},${v + 2},${v + 8},.55)`;
        g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
      }
      // накатанные колеи темнее
      for (const o of [-6.9, -5, -2.9, -1.1, 1.1, 2.9, 5, 6.9]) {
        g.fillStyle = 'rgba(8,9,13,.28)';
        g.fillRect(px(w, o / W) - 14, 0, 28, h);
      }
      // заплатки и трещины
      for (let i = 0; i < 7; i++) {
        g.fillStyle = 'rgba(12,13,17,.5)';
        g.fillRect(px(w, (r() - 0.5) * E * 1.7), r() * h, 40 + r() * 90, 30 + r() * 120);
      }
      g.strokeStyle = 'rgba(5,5,8,.7)';
      g.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        let x = px(w, (r() - 0.5) * E * 1.8), y = r() * h;
        g.beginPath();
        g.moveTo(x, y);
        for (let k = 0; k < 9; k++) g.lineTo((x += (r() - 0.5) * 40), (y += 12 + r() * 20));
        g.stroke();
      }
      g.filter = 'blur(16px)';
      g.fillStyle = 'rgba(6,8,14,.4)';
      blob(g, w, h, 1.1);
      g.filter = 'none';
      // разметка: потёртая
      const ln = (o, y0, y1, wd, c) => {
        g.fillStyle = c;
        g.fillRect(px(w, o / W) - wd / 2, y0 * h, wd, (y1 - y0) * h);
      };
      for (const s of [-1, 1]) ln(s * (ROAD_HALF - 0.4), 0, 1, 9, '#cfd5df');
      for (const s of [-0.2, 0.2]) ln(s, 0, 1, 5, '#d9962a');
      for (const s of [-1, 1]) for (const y of [0.05, 0.55]) ln(s * 4.1, y, y + 0.24, 7, '#b9c0cc');
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = 'rgba(32,35,42,.8)';
        g.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 2);
      }
      // тротуар: плитка, за бордюром
      for (const s of [0, 1]) {
        const a = s ? px(w, K) : 0, b = s ? w : px(w, -K);
        g.fillStyle = '#343842';
        g.fillRect(a, 0, b - a, h);
        for (let y = 0; y < 16; y++)
          for (let x = 0; x < 4; x++) {
            const v = 46 + r() * 16;
            g.fillStyle = `rgb(${v},${v + 3},${v + 10})`;
            g.fillRect(a + ((b - a) * x) / 4 + 1.5, (y * h) / 16 + 1.5, (b - a) / 4 - 3, h / 16 - 3);
          }
        g.fillStyle = '#8f97a6';
        g.fillRect(s ? a - 4 : b - 6, 0, 10, h);
      }
    }, { aniso: 8 });
    const rough = canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = 'rgb(0,118,0)';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 6000; i++) {
        g.fillStyle = `rgba(0,${90 + r() * 80},0,.6)`;
        g.fillRect(r() * w, r() * h, 3, 3);
      }
      g.filter = 'blur(9px)';
      g.fillStyle = 'rgb(0,52,0)';
      blob(g, w, h, 1);
      g.filter = 'none';
    }, { data: 1 });
    this.roadMat = new THREE.MeshStandardMaterial({ map, roughnessMap: rough, roughness: 1, metalness: 0, envMapIntensity: 1.1 });
    const N = this.track.N, q = this.chunks(), rep = Math.round(this.track.length / 24) / N;
    for (let i = 0; i < N; i += 2) {
      const j = Math.min(N, i + 2), b = q[this.chunkOf(i)], v0 = i * rep, v1 = j * rep;
      // поперёк — четыре полосы: ровнее ложится текстура в поворотах
      for (let k = 0; k < 4; k++) {
        const a = -W + (k * W) / 2, c = a + W / 2;
        b.quad(this.v(i, a), this.v(j, a), this.v(j, c), this.v(i, c), [0, 0, 1, 1]);
        const u0 = k / 4, u1 = (k + 1) / 4;
        b.u.splice(-8, 8, u0, v0, u0, v1, u1, v1, u1, v0);
      }
    }
    this.add(q, this.roadMat, true);
    // стартовая клетка
    const chk = canvasTex(256, 64, (g) => {
      for (let y = 0; y < 3; y++) for (let x = 0; x < 12; x++) (g.fillStyle = (x + y) % 2 ? '#0b0c10' : '#e8ecf4'), g.fillRect(x * 21.4, y * 21.4, 22, 22);
    });
    const s = new Quads();
    s.quad(this.v(0, -ROAD_HALF, 0.03), this.v(2.2, -ROAD_HALF, 0.03), this.v(2.2, ROAD_HALF, 0.03), this.v(0, ROAD_HALF, 0.03), [0, 0, 1, 1]);
    s.u = [0, 0, 0, 1, 1, 1, 1, 0];
    this.add([s], new THREE.MeshStandardMaterial({ map: chk, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), true);
  }

  // ---------- бортики с полосой света, стрелки в поворотах ----------
  walls() {
    const N = this.track.N, body = this.chunks(), neon = this.single(), st = 3;
    for (const sd of [-1, 1])
      for (let i = 0; i < N; i += st) {
        const j = Math.min(N, i + st), k = this.chunkOf(i), corner = this.track.corner[i] > 0.3;
        const face = (o0, y0, o1, y1, Q, c, d = c) => {
          const a = this.v(i, sd * o0, y0), b = this.v(j, sd * o0, y0), e = this.v(j, sd * o1, y1), f = this.v(i, sd * o1, y1);
          if (sd > 0) Q[k].quad(a, b, e, f, [0, 0, 1, 1], c, d);
          else Q[k].quad(b, a, f, e, [0, 0, 1, 1], c, d);
        };
        const g = rgb(0x1a1f2b), l = rgb(0x39445c);
        face(WALL, 0, WALL + 0.12, 0.82, body, g, l);
        face(WALL + 0.12, 0.96, WALL + 0.5, 0.96, body, l);
        face(WALL + 0.5, 0.96, WALL + 0.5, -0.6, body, g);
        const on = corner ? (i / st) % 2 < 1 : true;
        face(WALL + 0.1, 0.8, WALL + 0.11, 0.95, neon, on ? rgb(corner ? RED : CYAN, corner ? 1 : 0.75) : rgb(0xffffff, 0.9));
      }
    this.add(body, new THREE.MeshLambertMaterial({ vertexColors: true }), true);
    // светящиеся стрелки
    const arrow = new Quads(), t = this.track;
    for (const [a, n] of t.ranges((i) => t.corner[i] > 0.3)) {
      let m = 0;
      for (let i = a; i < a + n; i++) if (Math.abs(t.curv[i]) > Math.abs(m)) m = t.curv[i];
      const left = m > 0, o = left ? -1 : 1;
      for (let i = a - 6; i < a + n; i += 6) {
        const p = this.v(i, o * (WALL + 0.4), 1.15), q = this.v(i + 3.4, o * (WALL + 0.4), 1.15);
        const P = [p[0], p[1] + 1.5, p[2]], Q = [q[0], q[1] + 1.5, q[2]];
        // «>» всегда показывает вперёд по дороге
        if (o > 0) arrow.quad(p, q, Q, P, [0, 0, 1, 1]);
        else arrow.quad(q, p, P, Q, [1, 0, 0, 1]);
      }
    }
    const at = canvasTex(128, 64, (g, w, h) => {
      g.fillStyle = '#12060a';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#ff3344';
      g.lineWidth = 13;
      for (const x of [26, 70]) {
        g.beginPath();
        g.moveTo(x, 8);
        g.lineTo(x + 26, 32);
        g.lineTo(x, 56);
        g.stroke();
      }
    });
    this.add([arrow], new THREE.MeshBasicMaterial({ map: at, side: THREE.DoubleSide }));
    this.neon = neon;
  }

  // ---------- тоннель ----------
  tunnel() {
    const N = this.track.N, q = new Quads(), X = WALL + 0.5, H = 7.2;
    let a = -1, b = -1;
    for (let i = 0; i < N; i++) if (this.zone(i) === 'tunnel') (a = a < 0 ? i : a), (b = i);
    this.tun = [a, b];
    if (a < 0) return;
    for (let i = a; i < b; i += 4) {
      const j = Math.min(b, i + 4), dark = rgb(0x1b2130), lit = rgb(0x5d6f92), top = rgb(0x151a26);
      const F = (o0, y0, o1, y1, c, d) => q.quad(this.v(j, o0, y0), this.v(i, o0, y0), this.v(i, o1, y1), this.v(j, o1, y1), [0, 0, 1, 1], c, d);
      F(X, -0.2, X, H - 1.8, lit, dark);
      F(X, H - 1.8, X - 3, H, dark, top);
      F(X - 3, H, -X + 3, H, top, top);
      F(-X + 3, H, -X, H - 1.8, top, dark);
      F(-X, H - 1.8, -X, -0.2, dark, lit);
      const Q = this.neon[this.chunkOf(i)];
      for (const o of [-6, 6]) if (((i - a) / 4) % 2 < 1) Q.quad(this.v(j, o + 0.35, H - 0.06), this.v(i, o + 0.35, H - 0.06), this.v(i, o - 0.35, H - 0.06), this.v(j, o - 0.35, H - 0.06), [0, 0, 1, 1], rgb(0xffe2b0));
      if (((i - a) / 4) % 4 < 1) for (const o of [-6, 6]) { const p = this.v(i, o, 0); this.lamps.push({ x: p[0], y: p[1], z: p[2], h: H, c: WARM, r: 1.4, in: 1 }); }
    }
    // порталы
    for (const [i, s] of [[a, 1], [b, -1]]) {
      const P = (o, y) => this.v(i, o, y), c = rgb(0x2a3348), d = rgb(0x46557a), Q = this.neon[this.chunkOf(i)];
      const G = (w, x, y, z) => (s > 0 ? q.quad(w, x, y, z, [0, 0, 1, 1], d, c) : q.quad(x, w, z, y, [0, 0, 1, 1], d, c));
      G(P(X, -0.3), P(X + 9, -0.3), P(X + 9, H + 4), P(X, H + 4));
      G(P(-X - 9, -0.3), P(-X, -0.3), P(-X, H + 4), P(-X - 9, H + 4));
      G(P(-X, H), P(X, H), P(X, H + 4), P(-X, H + 4));
      const E = (w, x, y, z) => { const o = s > 0 ? -0.15 : 0.15, f = (p) => [p[0] + this.track.tan[i].x * o, p[1], p[2] + this.track.tan[i].z * o]; (s > 0 ? Q.quad(f(w), f(x), f(y), f(z), [0, 0, 1, 1], rgb(AMBER)) : Q.quad(f(x), f(w), f(z), f(y), [0, 0, 1, 1], rgb(AMBER))); };
      E(P(-X, H), P(X, H), P(X, H + 0.25), P(-X, H + 0.25));
      for (const o of [-X - 0.25, X]) E(P(o, 0), P(o + 0.25, 0), P(o + 0.25, H), P(o, H));
    }
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    this.add([q], m);
    const p = this.track.pts[Math.round((a + b) / 2)];
    this.taken.push([p.x, p.z, 4]);
  }

  // ---------- мост: настил, опоры, пилоны с вантами ----------
  bridge() {
    const N = this.track.N, q = new Quads(), X = WALL + 0.5, dark = rgb(0x141a28), lit = rgb(0x33415f);
    const list = [];
    for (let i = 0; i < N; i++) if (this.zone(i) === 'bridge') list.push(i);
    for (let k = 0; k < list.length; k += 4) {
      const i = list[k], j = i + 4;
      for (const s of [-1, 1]) {
        const a = this.v(i, s * X, 0.2), b = this.v(j, s * X, 0.2), c = this.v(j, s * (X - 2), -1.8), d = this.v(i, s * (X - 2), -1.8);
        q.quad(a, b, c, d, [0, 0, 1, 1], lit, dark);
      }
      if (k % 28 === 0)
        for (const s of [-8, 8]) {
          const p = this.v(i, s, 0), w = 1.3;
          for (const [ax, az, bx, bz] of [[-w, -w, w, -w], [w, -w, w, w], [w, w, -w, w], [-w, w, -w, -w]]) q.quad([p[0] + ax, -6, p[2] + az], [p[0] + bx, -6, p[2] + bz], [p[0] + bx, p[1] - 1, p[2] + bz], [p[0] + ax, p[1] - 1, p[2] + az], [0, 0, 1, 1], dark, lit);
        }
    }
    const pos = [];
    for (const f of [0.3, 0.62]) {
      const i = list[Math.floor(list.length * f)], Q = this.neon[this.chunkOf(i)], H = 34;
      for (const s of [-1, 1]) {
        const w = 1.1, o = s * (X + 1.4), t = this.track.tan[i], e = this.track.side[i], base = this.v(i, o, -6);
        const C = (x, z, y) => [base[0] + t.x * x + e.x * z, base[1] + y, base[2] + t.z * x + e.z * z];
        for (const [ax, az, bx, bz] of [[-w, -w, w, -w], [w, -w, w, w], [w, w, -w, w], [-w, w, -w, -w]]) {
          q.quad(C(ax, az, 0), C(bx, bz, 0), C(bx * 0.6, bz * 0.6, H), C(ax * 0.6, az * 0.6, H), [0, 0, 1, 1], lit, rgb(0x7f97c9));
          Q.quad(C(ax * 0.7, az * 0.7, H - 0.6), C(bx * 0.7, bz * 0.7, H - 0.6), C(bx * 0.7, bz * 0.7, H), C(ax * 0.7, az * 0.7, H), [0, 0, 1, 1], rgb(RED));
        }
        for (let k = -7; k <= 7; k++) if (k) pos.push(...C(0, 0, H - 1 - Math.abs(k) * 0.8), ...this.v(i + k * 7, s * (X + 0.2), 0.9));
        this.lamps.push({ x: base[0], y: base[1], z: base[2], h: H, c: RED, r: 1.6, far: 1 });
      }
    }
    this.add([q], new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    this.group.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: 0.55 })));
  }

  // ---------- фонари ----------
  streetLamps() {
    const q = this.single(), N = this.track.N, H = 8.6;
    for (let i = 5, k = 0; i < N - 4; i += 17, k++) {
      const z = this.zone(i);
      if (z === 'tunnel') continue;
      const s = k % 2 ? 1 : -1, col = z === 'bridge' ? COOL : WARM, Q = q[this.chunkOf(i)], c = rgb(0x2b3346), t = this.track.tan[i];
      const P = (off, y, a) => { const p = this.v(i, s * off, y); return [p[0] + t.x * a, p[1], p[2] + t.z * a]; };
      const o = WALL + 0.9;
      for (const [a, b] of [[[-0.1, 0], [0.1, 0]], [[0, -0.1], [0, 0.1]]]) Q.quad(P(o + a[1], -0.4, a[0]), P(o + b[1], -0.4, b[0]), P(o + b[1], H, b[0]), P(o + a[1], H, a[0]), [0, 0, 1, 1], c);
      Q.quad(P(o, H - 0.1, 0), P(o - 4.2, H + 0.25, 0), P(o - 4.2, H + 0.4, 0), P(o, H + 0.12, 0), [0, 0, 1, 1], c);
      this.neon[this.chunkOf(i)].quad(P(o - 4.4, H + 0.2, -0.28), P(o - 4.4, H + 0.2, 0.28), P(o - 2.9, H + 0.1, 0.28), P(o - 2.9, H + 0.1, -0.28), [0, 0, 1, 1], rgb(col, 1.2));
      const p = this.v(i, s * (o - 3.7), 0);
      this.lamps.push({ x: p[0], y: p[1], z: p[2], h: H, c: col, r: 1.5, pool: 1 });
    }
    this.add(q, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  }

  // ---------- дома ----------
  buildings() {
    const r = this.rnd, T = this.track, N = T.N;
    // фасад 24×24 м: 8 этажей; окна горят не все
    const facade = (wall, frame, lits, cols, pLit) => canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = wall;
      g.fillRect(0, 0, w, h);
      const cw = w / cols, ch = h / 8;
      for (let y = 0; y < 8; y++) {
        for (let x = 0; x < cols; x++) {
          const on = r() < pLit, mx = cw * 0.16, my = ch * 0.2;
          g.fillStyle = frame;
          g.fillRect(x * cw + mx - 2, y * ch + my - 2, cw - mx * 2 + 4, ch - my * 1.7 + 4);
          g.fillStyle = on ? lits[Math.floor(r() * lits.length)] : `rgb(${12 + r() * 10},${18 + r() * 12},${34 + r() * 16})`;
          g.fillRect(x * cw + mx, y * ch + my, cw - mx * 2, ch - my * 1.7);
          if (on && r() < 0.6) (g.fillStyle = 'rgba(20,12,10,.45)'), g.fillRect(x * cw + mx, y * ch + my, (cw - mx * 2) * (0.2 + r() * 0.35), ch - my * 1.7);
        }
        g.fillStyle = 'rgba(255,255,255,.05)';
        g.fillRect(0, y * ch, w, 3);
      }
    });
    const mats = [
      facade('#262a3a', '#3b4258', ['#ffd08a', '#ffb765', '#ffe6bd', '#e79a4d'], 8, 0.42),
      facade('#101828', '#1d2c48', ['#a8d4ff', '#d7ecff', '#78b4f2', '#ffdca0'], 6, 0.5),
      facade('#35262c', '#533a41', ['#ffc27a', '#ffdfa8', '#ff9f5a'], 7, 0.38),
    ].map((map) => new THREE.MeshBasicMaterial({ map, vertexColors: true, side: THREE.DoubleSide }));
    const shop = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, map: canvasTex(1024, 256, (g, w, h) => {
      for (let k = 0; k < 6; k++) {
        const x = (k * w) / 6, W = w / 6, hue = [34, 200, 320, 42, 170, 12][k];
        g.fillStyle = '#0d1018';
        g.fillRect(x, 0, W, h);
        const l = g.createLinearGradient(0, 70, 0, h);
        l.addColorStop(0, `hsl(${hue},85%,78%)`);
        l.addColorStop(1, `hsl(${hue},70%,32%)`);
        g.fillStyle = l;
        g.fillRect(x + 8, 74, W - 16, h - 88);
        for (let i = 0; i < 7; i++) (g.fillStyle = `hsla(${hue + r() * 60},60%,${15 + r() * 30}%,.8)`), g.fillRect(x + 14 + r() * (W - 50), 130 + r() * 60, 10 + r() * 22, 100);
        g.fillStyle = '#0d1018';
        g.fillRect(x + W / 2 - 3, 74, 6, h);
        g.fillStyle = `hsl(${hue},95%,60%)`;
        g.fillRect(x + 6, 52, W - 12, 12);
      }
    }) });
    const signTex = canvasTex(1024, 1024, (g) => {
      g.clearRect(0, 0, 1024, 1024);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      WORDS.forEach((s, k) => {
        const x = (k % 2) * 512, y = Math.floor(k / 2) * 128, c = SIGN_COL[k % SIGN_COL.length];
        g.fillStyle = '#080a12';
        g.fillRect(x, y, 512, 128);
        g.strokeStyle = c;
        g.lineWidth = 7;
        g.strokeRect(x + 10, y + 10, 492, 108);
        g.font = 'italic 800 78px "NR", "Arial Black", sans-serif';
        g.shadowColor = c;
        g.shadowBlur = 18;
        g.fillStyle = '#ffffff';
        g.fillText(s, x + 256, y + 68, 450);
        g.shadowBlur = 0;
        g.globalAlpha = 0.55;
        g.fillStyle = c;
        g.fillText(s, x + 256, y + 68, 450);
        g.globalAlpha = 1;
      });
    });
    const B = mats.map(() => this.chunks()), S = this.chunks(), G = this.single(), roofs = this.single();
    const place = (i, sd, back, w, d, h, kind, front) => {
      const t = T.tan[((i % N) + N) % N], o = this.v(i, sd * (WALL + back), 0), e = T.side[((i % N) + N) % N];
      const nx = e.x * sd, nz = e.z * sd; // вглубь от дороги
      const P = (x, z, y) => [o[0] + t.x * x * sd + nx * z, -0.4 + y, o[2] + t.z * x * sd + nz * z];
      const c = P(0, d / 2, 0), R = Math.hypot(w, d) / 2;
      if (c[0] - R * 0.7 > 196) return false; // дальше — море
      for (const [x, z] of [[-w / 2, 0.5], [w / 2, 0.5], [-w / 2, d], [w / 2, d], [0, d], [0, d / 2]]) {
        const p = P(x, z, 0);
        if (Math.sqrt(T.nearestGlobal(p[0], p[2]).bd) < WALL + Math.min(back, 4) - 0.6) return false;
      }
      if (this.taken.some(([x, z, q]) => (x - c[0]) ** 2 + (z - c[2]) ** 2 < ((q + R) * 0.82) ** 2)) return false;
      this.taken.push([c[0], c[2], R]);
      const k = this.chunkOf(i), Q = B[kind][k], lo = front ? 4.4 : 0, ou = Math.floor(r() * 8) / 8, ov = Math.floor(r() * 8) / 8;
      const face = (a, b, len) => {
        // низ стены подсвечен улицей
        Q.quad([a[0], a[1] + lo, a[2]], [b[0], b[1] + lo, b[2]], [b[0], b[1] + Math.min(h, 14), b[2]], [a[0], a[1] + Math.min(h, 14), a[2]], [ou, ov + lo / 24, ou + Math.max(1, Math.round(len / 3)) / 8, ov + Math.min(h, 14) / 24], [1.35, 1.15, 1.05], [0.95, 0.95, 1]);
        if (h > 14) Q.quad([a[0], a[1] + 14, a[2]], [b[0], b[1] + 14, b[2]], [b[0], b[1] + h, b[2]], [a[0], a[1] + h, a[2]], [ou, ov + 14 / 24, ou + Math.max(1, Math.round(len / 3)) / 8, ov + h / 24], [0.95, 0.95, 1], [0.7, 0.75, 0.95]);
      };
      const A = P(-w / 2, 0, 0), D = P(w / 2, 0, 0), E = P(w / 2, d, 0), F = P(-w / 2, d, 0);
      face(D, A, w);
      face(A, F, d);
      face(E, D, d);
      roofs[k].quad(P(-w / 2, 0, h), P(w / 2, 0, h), P(w / 2, d, h), P(-w / 2, d, h), [0, 0, 1, 1], rgb(0x1a2133));
      if (front) {
        const n = Math.max(1, Math.round(w / 6)), u = Math.floor(r() * 6) / 6;
        const z = -0.06;
        S[k].quad(P(w / 2, z, 0), P(-w / 2, z, 0), P(-w / 2, z, 4.4), P(w / 2, z, 4.4), [u, 0, u + n / 6, 1]);
        S[k].quad(P(-w / 2, 0, 0), P(-w / 2, d, 0), P(-w / 2, d, 4.4), P(-w / 2, 0, 4.4), [0, 0.9, 0.01, 0.95]);
        S[k].quad(P(w / 2, d, 0), P(w / 2, 0, 0), P(w / 2, 0, 4.4), P(w / 2, d, 4.4), [0, 0.9, 0.01, 0.95]);
        if (r() < 0.75) {
          const s = Math.floor(r() * WORDS.length), uv = [(s % 2) / 2, 1 - (Math.floor(s / 2) + 1) / 8, (s % 2) / 2 + 0.5, 1 - Math.floor(s / 2) / 8], y = 5.2 + r() * 2.4;
          if (r() < 0.5) {
            // вывеска поперёк улицы — её видно издалека
            const W = 5, x = (r() - 0.5) * w * 0.6;
            G[k].quad(P(x, -0.2, y), P(x, -0.2 - W, y), P(x, -0.2 - W, y + 1.5), P(x, -0.2, y + 1.5), uv);
            G[k].quad(P(x + 0.15, -0.2 - W, y), P(x + 0.15, -0.2, y), P(x + 0.15, -0.2, y + 1.5), P(x + 0.15, -0.2 - W, y + 1.5), uv);
          } else {
            const W = Math.min(w * 0.8, 11);
            G[k].quad(P(-W / 2, -0.3, y), P(W / 2, -0.3, y), P(W / 2, -0.3, y + W / 4), P(-W / 2, -0.3, y + W / 4), uv);
          }
          const p = P(0, -1.5, 0.4);
          this.lamps.push({ x: p[0], y: this.v(i, 0)[1], z: p[2], h: y + 0.8, c: new THREE.Color(SIGN_COL[s % SIGN_COL.length]).getHex(), r: 2.2 });
        }
      } else if (h > 50) {
        const p = P(0, d / 2, h + 1);
        this.lamps.push({ x: p[0], y: 0, z: p[2], h: h + 1, c: RED, r: 1.5, far: 1 });
      }
      return true;
    };
    for (const sd of [-1, 1]) {
      for (let i = 0; i < N; ) {
        const w = 14 + Math.round(r() * 5) * 3, n = w / T.seg;
        if (!this.zone(i + n / 2)) place(Math.round(i + n / 2), sd, 3.4, w, 14 + r() * 6, 13 + Math.round(r() * r() * 9) * 3, Math.floor(r() * 3), true);
        i += n + 1;
      }
      // второй ряд — башни
      for (let i = 0; i < N; i += 14) if (this.zone(i) !== 'bridge') place(i, sd, 30 + r() * 34, 18 + r() * 14, 18 + r() * 12, 36 + r() * 62, r() < 0.6 ? 1 : Math.floor(r() * 3), false);
    }
    B.forEach((q, k) => this.add(q, mats[k]));
    this.add(S, shop);
    this.add(G, new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide }));
    this.add(roofs, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    this.signTex = signTex;
  }

  // ---------- арки над дорогой: старт и указатели ----------
  gantries() {
    const N = this.track.N, q = new Quads(), face = new Quads(), X = WALL + 0.7;
    const tex = canvasTex(1024, 256, (g, w) => {
      g.fillStyle = '#05070d';
      g.fillRect(0, 0, w, 256);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = 'italic 800 92px "NR", "Arial Black", sans-serif';
      g.fillStyle = '#ffc61a';
      g.fillText('NITRO RUSH', w / 2, 68);
      for (const s of [0, 1]) for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) (g.fillStyle = (x + y) % 2 ? '#e9eef8' : '#0a0d14'), g.fillRect(s * (w - 144) + x * 24, 16 + y * 24, 24, 24);
      g.fillStyle = '#0b3b8c';
      g.fillRect(0, 128, w, 128);
      g.font = '800 60px "NR", "Arial Black", sans-serif';
      g.fillStyle = '#fff';
      g.fillText('▲ МАРКАЗ   ·   БАНДАР ▲', w / 2, 196);
    });
    for (const [i, kind] of [[1, 0], [Math.round(N * 0.2), 1], [Math.round(N * 0.47), 1], [Math.round(N * 0.66), 1]]) {
      if (this.zone(i) === 'tunnel') continue;
      const t = this.track.tan[i % N], H = kind ? 7 : 7.6, D = kind ? 2 : 2.6, c = rgb(0x2c3650), d = rgb(0x5b6f9e);
      const P = (o, y, a) => { const p = this.v(i, o, y); return [p[0] + t.x * a, p[1], p[2] + t.z * a]; };
      for (const s of [-1, 1]) {
        const a = s * X, w = 0.45;
        q.quad(P(a - w, -0.4, -w), P(a + w, -0.4, -w), P(a + w, H + D, -w), P(a - w, H + D, -w), [0, 0, 1, 1], c, d);
        q.quad(P(a + w, -0.4, w), P(a - w, -0.4, w), P(a - w, H + D, w), P(a + w, H + D, w), [0, 0, 1, 1], c, d);
        for (const e of [-w, w]) q.quad(P(a + e, -0.4, -w), P(a + e, -0.4, w), P(a + e, H + D, w), P(a + e, H + D, -w), [0, 0, 1, 1], c, d);
      }
      const L = kind ? 9 : X, v = kind ? [0, 0, 1, 0.5] : [0, 0.5, 1, 1];
      q.quad(P(-X, H + D * 0.4, -0.2), P(X, H + D * 0.4, -0.2), P(X, H + D * 0.6, -0.2), P(-X, H + D * 0.6, -0.2), [0, 0, 1, 1], d);
      // лицом к машинам, которые подъезжают
      face.quad(P(L, H, -0.4), P(-L, H, -0.4), P(-L, H + D, -0.4), P(L, H + D, -0.4), v);
      const b = this.v(i, 0);
      this.lamps.push({ x: b[0], y: b[1], z: b[2], h: H + 1, c: kind ? 0x3a78ff : AMBER, r: 3.4 });
    }
    this.redraw = () => [tex, this.signTex].forEach((t) => t.redraw());
    const dbl = { side: THREE.DoubleSide };
    this.add([q], new THREE.MeshBasicMaterial({ vertexColors: true, ...dbl }));
    this.add([face], new THREE.MeshBasicMaterial({ map: tex, ...dbl }));
    this.add(this.neon, new THREE.MeshBasicMaterial({ vertexColors: true, ...dbl }));
  }

  // ---------- земля и море ----------
  ground() {
    const land = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1400).rotateX(-Math.PI / 2).translate(206 - 500, -0.45, 0), new THREE.MeshLambertMaterial({ color: 0x171c29 }));
    const quay = new THREE.Mesh(new THREE.PlaneGeometry(1400, 6).rotateY(Math.PI / 2).translate(206, -3.4, 0), new THREE.MeshBasicMaterial({ color: 0x232c42 }));
    const waves = canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = 'rgb(128,128,255)';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) {
        g.fillStyle = `rgba(${100 + this.rnd() * 56},${90 + this.rnd() * 76},255,.35)`;
        g.beginPath();
        g.ellipse(this.rnd() * w, this.rnd() * h, 8 + this.rnd() * 22, 2 + this.rnd() * 4, 0, 0, 7);
        g.fill();
      }
    }, { data: 1 });
    waves.repeat.set(60, 60);
    this.waves = waves;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(1800, 2400).rotateX(-Math.PI / 2).translate(206 + 900, -6, 0), new THREE.MeshStandardMaterial({ color: 0x1a3460, roughness: 0.4, metalness: 0, normalMap: waves, envMapIntensity: 0.5 }));
    for (const m of [land, quay, sea]) (m.matrixAutoUpdate = false), this.group.add(m);
  }

  // ---------- небо: звёзды, луна, зарево и далёкий город ----------
  sky() {
    const r = this.rnd;
    const tex = canvasTex(2048, 512, (g, w, h) => {
      const l = g.createLinearGradient(0, 0, 0, h);
      l.addColorStop(0, '#050a1c');
      l.addColorStop(0.45, '#0d1b3f');
      l.addColorStop(0.72, '#2a3268');
      l.addColorStop(0.86, '#6a4478');
      l.addColorStop(0.93, '#b5624f');
      l.addColorStop(1, '#2a2440');
      g.fillStyle = l;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 700; i++) {
        g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.7})`;
        const s = r() < 0.08 ? 2.4 : 1.3;
        g.fillRect(r() * w, r() * r() * h * 0.75, s, s);
      }
      const m = g.createRadialGradient(1500, 150, 10, 1500, 150, 120);
      m.addColorStop(0, 'rgba(220,232,255,.8)');
      m.addColorStop(0.2, 'rgba(160,190,255,.25)');
      m.addColorStop(1, 'rgba(120,160,255,0)');
      g.fillStyle = m;
      g.fillRect(1380, 30, 240, 240);
      g.fillStyle = '#f3f6ff';
      g.beginPath();
      g.arc(1500, 150, 17, 0, 7);
      g.fill();
      // два слоя силуэтов
      for (const [c, hh, p] of [['#1d2348', 46, 0.35], ['#0d1226', 70, 0.5]])
        for (let x = 0; x < w; ) {
          const bw = 12 + r() * 30, bh = 12 + r() * r() * hh + (r() < 0.05 ? 34 : 0);
          g.fillStyle = c;
          g.fillRect(x, h - 22 - bh, bw, bh + 22);
          for (let y = h - 20 - bh + 4; y < h - 12; y += 5) for (let q = x + 2; q < x + bw - 3; q += 4) if (r() < p * 0.5) (g.fillStyle = r() < 0.7 ? 'rgba(255,200,120,.75)' : 'rgba(150,200,255,.75)'), g.fillRect(q, y, 1.7, 2.2);
          x += bw + r() * 3;
        }
    }, { aniso: 1 });
    const m = new THREE.Mesh(new THREE.CylinderGeometry(1500, 1500, 900, 40, 1, true).translate(0, 420, 0), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
    tex.repeat.set(2, 1);
    m.renderOrder = -2;
    const cap = new THREE.Mesh(new THREE.CircleGeometry(1520, 24).rotateX(Math.PI / 2).translate(0, 868, 0), new THREE.MeshBasicMaterial({ color: 0x050a1c, fog: false }));
    this.dome = new THREE.Group();
    this.dome.add(m, cap);
    this.group.add(this.dome);
  }

  // ---------- свет: пятна под фонарями, блики на мокром асфальте, ореолы ----------
  glows() {
    const soft = canvasTex(128, 128, (g) => {
      const l = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      l.addColorStop(0, 'rgba(255,255,255,1)');
      l.addColorStop(0.25, 'rgba(255,255,255,.42)');
      l.addColorStop(0.6, 'rgba(255,255,255,.1)');
      l.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = l;
      g.fillRect(0, 0, 128, 128);
    }, { repeat: false });
    this.soft = soft;
    const quad = (list, vs, strength, extra = {}) => {
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const a = [], c = [];
      for (const l of list) {
        a.push(l.x, l.y, l.z, l.h);
        c.push(...rgb(l.c), l.r);
      }
      g.setAttribute('lamp', new THREE.InstancedBufferAttribute(new Float32Array(a), 4));
      g.setAttribute('tint', new THREE.InstancedBufferAttribute(new Float32Array(c), 4));
      g.instanceCount = list.length;
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { map: { value: soft }, road: { value: 0 }, k: { value: strength } },
        vertexShader: `attribute vec4 lamp, tint; uniform float road; varying vec2 u; varying vec3 c; varying float f; void main() { u = position.xy * 0.5 + 0.5; c = tint.rgb; f = 1.0; vec3 p; ${vs} gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
        fragmentShader: 'uniform sampler2D map; uniform float k; varying vec2 u; varying vec3 c; varying float f; void main() { gl_FragColor = vec4(c * texture2D(map, u).a * f * k, 1.0); }',
        ...extra,
      });
      const m = new THREE.Mesh(g, mat);
      m.frustumCulled = false;
      m.renderOrder = 3;
      this.group.add(m);
      return m;
    };
    const offs = { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 };
    // пятно света на дороге
    this.pool = quad(this.lamps.filter((l) => l.pool), 'p = vec3(lamp.x + position.x * 10.0, lamp.y + 0.06, lamp.z + position.y * 10.0);', 0.3, offs);
    // блик на мокрой дороге: тянется от лампы к камере, как отражение
    this.streak = quad(this.lamps.filter((l) => !l.far), `
      vec2 d = lamp.xz - cameraPosition.xz; float L = max(length(d), 0.1); vec2 n = d / L;
      float ch = max(cameraPosition.y - road, 0.6), m = L * ch / (ch + lamp.w);
      float along = m + position.y * min(L * 0.42, 15.0), w = tint.a * (0.35 + L * 0.006);
      float y = mix(road, lamp.y, clamp(along / L, 0.0, 1.0)) + 0.07;
      p = vec3(cameraPosition.x + n.x * along - n.y * position.x * w, y, cameraPosition.z + n.y * along + n.x * position.x * w);
      f = smoothstep(150.0, 60.0, L) * smoothstep(4.0, 20.0, L);`, 0.6, offs);
    // ореол лампы
    this.halo = quad(this.lamps.filter((l) => !l.in), `
      vec4 q = viewMatrix * vec4(lamp.x, lamp.y + lamp.w, lamp.z, 1.0); float s = tint.a * (1.0 + min(-q.z, 400.0) * 0.004);
      q.xy += position.xy * s; p = (inverse(viewMatrix) * q).xyz; f = smoothstep(5.0, 22.0, -q.z);`, 0.42);
  }

  // каждый кадр: небо едет за камерой, высота дороги под камерой — для бликов
  update(t, camera, roadY, wet) {
    this.dome.position.set(camera.position.x, 0, camera.position.z);
    this.streak.material.uniforms.road.value = roadY;
    this.streak.visible = wet;
    this.waves.offset.set(t * 0.01, t * 0.016);
  }
}

// Окружение для отражений в лаке и мокром асфальте: маленькая сцена из полос света
export function makeEnv(renderer, night) {
  const s = new THREE.Scene();
  const add = (hex, k, sx, sy, sz, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    s.add(m);
  };
  if (night) {
    s.background = new THREE.Color(0x0b1430);
    add(0x05070c, 1, 60, 0.2, 60, 0, -4, 0);
    for (const z of [-14, -7, 0, 7, 14]) add(0xffd9a0, 9, 1.4, 0.2, 2.4, 5, 8, z), add(0xcfe4ff, 7, 1.2, 0.2, 2, -5, 8.5, z + 3);
    add(0xff7a4c, 1.1, 0.4, 3, 12, 17, 1.5, 4);
    add(0x2aa8ff, 2.6, 0.4, 5, 12, -17, 2, -5);
    add(0xffb070, 0.9, 30, 2, 0.4, 0, 0.6, 19);
    add(0x8a5cff, 1.2, 24, 2.6, 0.4, 0, 1, -19);
  } else {
    s.background = new THREE.Color(0x7fc1f5);
    add(0x5f7a4a, 1, 60, 0.2, 60, 0, -4, 0);
    add(0xffffff, 5, 16, 0.2, 10, 4, 14, -4);
    add(0xdff0ff, 1.4, 50, 6, 0.4, 0, 4, 22);
    add(0xdff0ff, 1.4, 50, 6, 0.4, 0, 4, -22);
  }
  const g = new THREE.PMREMGenerator(renderer), rt = g.fromScene(s, 0.03);
  g.dispose();
  s.traverse((o) => o.isMesh && (o.geometry.dispose(), o.material.dispose()));
  return rt.texture;
}

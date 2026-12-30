/*
 * The opening is one list of shapes. Every shape knows how it looks as a sketch, a wireframe,
 * a prototype and a finished page. Scrolling moves all of them from one look to the next.
 */
class Portfolio {
  constructor(root) {
    this.on = false;
    this.draw = 0;
    this.e = {};
    this.im = {};
    this.T = {};
    this.Hw = {};
    root.querySelectorAll('[data-ref]').forEach((n) => {
      this.e[n.dataset.ref] = n;
    });
    this.e.root = root;
    root.querySelectorAll('[data-i]').forEach((n) => {
      this.im[n.dataset.i] = n;
    });
    root.querySelectorAll('[data-t]').forEach((n) => {
      this.T[n.dataset.t] = n;
    });
    root.querySelectorAll('[data-h]').forEach((n) => {
      this.Hw[n.dataset.h] = n;
    });
    root
      .querySelectorAll('[data-stage]')
      .forEach((n) => n.addEventListener('click', () => this.to(+n.dataset.stage)));
    root.querySelectorAll('[data-notes]').forEach((n) =>
      n.addEventListener('click', () => {
        this.on = !this.on;
        this.ask();
      }),
    );
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.P = this.progress();
    if (this.P > 0 || this.calm) this.draw = 1;
    this.lay();
    this.more();
    this.fit();
    this.ask();
    addEventListener('scroll', () => this.ask(), { passive: true });
    this.vw = root.clientWidth;
    new ResizeObserver(() => this.resize()).observe(this.e.stk);
    document.fonts.ready.then(() => {
      this.lay();
      this.fit();
      this.ask();
    });
  }
  /** Lays the page out again. The stage is kept on a real resize, not when a phone hides its address bar. */
  resize() {
    const w = this.e.root.clientWidth,
      turned = w !== this.vw,
      p = this.P,
      inStage = scrollY <= this.max() + 4;
    this.vw = w;
    this.lay();
    if (turned) {
      if (inStage) scrollTo({ top: (p / 3) * this.max(), behavior: 'instant' });
      this.fit();
    }
    this.ask();
  }
  /** How far the opening can scroll. */
  max() {
    return Math.max(1, this.e.trk.offsetHeight - this.e.stk.clientHeight);
  }
  /** 0 is the sketch, 1 the wireframe, 2 the prototype, 3 the finished page. */
  progress() {
    return Math.min(3, Math.max(0, (scrollY / this.max()) * 3));
  }
  /** Asks for one repaint on the next frame. */
  ask() {
    if (!this.raf)
      this.raf = requestAnimationFrame((t) => {
        this.raf = 0;
        this.paint(t);
      });
  }
  /** Scrolls to a stage. Any touch or wheel movement by the visitor stops it. */
  to(i) {
    const a = scrollY,
      b = (i / 3) * this.max(),
      jump = (top) => scrollTo({ top, behavior: 'instant' });
    cancelAnimationFrame(this.gr);
    if (this.calm) {
      jump(b);
      return;
    }
    const d = 900 + ((650 * Math.abs(b - a)) / this.max()) * 3;
    let t0 = 0;
    const f = (t) => {
      t0 = t0 || t;
      const q = Math.min(1, (t - t0) / d),
        e = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      jump(a + (b - a) * e);
      if (q < 1) this.gr = requestAnimationFrame(f);
    };
    const stop = () => cancelAnimationFrame(this.gr);
    ['wheel', 'touchstart', 'keydown'].forEach((n) =>
      addEventListener(n, stop, { passive: true, once: true }),
    );
    this.gr = requestAnimationFrame(f);
  }

  /* one list of shapes; every shape knows how it looks at each of the four stages */
  /** Places every shape and text for the current screen size. */
  lay() {
    const r = this.e.root,
      vw = r.clientWidth,
      ph = (this.ph = matchMedia('(max-width: 760px)').matches),
      vh = this.e.stk.clientHeight,
      bar = ph ? 124 : 76,
      W = ph ? 390 : 1280,
      H = ph ? 720 : 724,
      k = Math.min(vw / W, (vh - bar) / H),
      ox = (vw - W * k) / 2,
      oy = Math.max(0, (vh - bar - H * k) / 2);
    Object.assign(this, { W, H, k, ox, oy });
    this.last = -1;
    const s = this.e.sg.style;
    s.width = W + 'px';
    s.height = H + 'px';
    s.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + k + ')';
    const c = this.e.cv,
      q = Math.min(2.5, Math.max(1, (window.devicePixelRatio || 1) * k));
    this.dpr = q;
    [c, this.e.mk].forEach((n) => {
      n.width = Math.round(W * q);
      n.height = Math.round(H * q);
    });
    const S = (this.S = []),
      M = ph ? 20 : 56,
      R = (x, y, w, h, o, f, x2) => S.push({ t: 'r', x, y, w, h, o, f, ...(x2 || {}) }),
      L = (x0, y0, x1, y1, o, c2, x2) => S.push({ t: 'l', x0, y0, x1, y1, o, c: c2, ...(x2 || {}) }),
      N = null;
    const G = (this.G = ph
      ? {
          hx: 20,
          hy: [66, 104, 142, 180],
          hs: 36,
          sub: [20, 232, 16],
          b0: [20, 266, 136, 46],
          b1: [166, 266, 106, 46],
          pic: [20, 330, 350, 156],
          cards: [0, 1, 2, 3].map((i) => [20 + (i % 2) * 179, 502 + (i > 1 ? 112 : 0), 171, 76]),
        }
      : {
          hx: 56,
          hy: [100, 164, 228],
          hs: 63,
          sub: [56, 318, 21],
          b0: [56, 368, 146, 50],
          b1: [214, 368, 118, 50],
          pic: [824, 92, 400, 340],
          cards: [0, 1, 2, 3].map((i) => [56 + i * 297, 470, 277, 156]),
        });
    const p = G.pic;
    R(p[0], p[1], p[2], p[3], 0.3, [N, '#ECEDEE', '#D6D8DA', '#FFB31F'], { rad: [0, 0, 14, 16] });
    L(p[0], p[1], p[0] + p[2], p[1] + p[3], 0.3, [0, '#B4B8BC', 0, 0], { only: 1 });
    L(p[0] + p[2], p[1], p[0], p[1] + p[3], 0.3, [0, '#B4B8BC', 0, 0], { only: 1 });
    R(...G.b0, 0.12, [N, '#6D7277', '#26292D', '#15171A'], { rad: [4, 0, 10, 25] });
    R(...G.b1, 0.14, [N, '#FBFBFA', '#FBFBFA', '#FBFBFA'], { rad: [4, 0, 10, 25], keep: 1 });
    if (!ph) L(56, 74, 1224, 74, 0.02, ['#5b5552', '#C9CCCF', '#E2E3E3', 0]);
    G.cards.forEach((c, i) => this.card(S, i, c, 0.42 + i * 0.14));
    const place = (id, x, y, size, o, st, hs) => {
      const t = this.T[id],
        h = this.Hw[id];
      if (!t) return;
      Object.assign(t.style, {
        left: x + 'px',
        top: y + 'px',
        fontSize: size + 'px',
        lineHeight: 1,
        ...(st || {}),
      });
      t.o = h.o = o;
      const f = hs || size * 1.38;
      Object.assign(h.style, {
        left: x + ((st && st.dx) || 0) + 'px',
        top: y + size * 0.5 - f * 0.52 + 'px',
        fontSize: f + 'px',
        lineHeight: 1,
        display: '',
      });
      t.style.display = '';
      t.base = (st && st.color) || '#15171A';
    };
    Object.keys(this.T).forEach((q) => {
      this.T[q].style.display = this.Hw[q].style.display = 'none';
    });
    place('name', M, ph ? 24 : 34, ph ? 17 : 18, 0.02, { fontWeight: 700 });
    if (ph) place('n3', 316, 25, 15.5, 0.04, { fontWeight: 500 });
    else
      [952, 1015, 1084, 1158].forEach((x, i) =>
        place('n' + i, x, 35, 16.5, 0.02 + i * 0.02, { fontWeight: 500 }),
      );
    G.hy.forEach((y, i) =>
      place(
        (ph ? 'p' : 'h') + i,
        G.hx,
        y,
        G.hs,
        0.06 + i * 0.07,
        { fontWeight: 600, letterSpacing: '-.042em' },
        G.hs * 1.34,
      ),
    );
    place('sub', G.sub[0], G.sub[1], G.sub[2], 0.1, { fontWeight: 450 }, G.sub[2] * 1.42);
    const cen = (id, b, sz, col, o) => {
      const t = this.T[id],
        h = this.Hw[id];
      place(id, b[0], b[1] + b[3] / 2 - sz / 2, sz, o, { fontWeight: 650, color: col });
      [t, h].forEach((n) => {
        n.style.width = b[2] + 'px';
        n.style.textAlign = 'center';
      });
    };
    cen('b0', G.b0, ph ? 15.5 : 16.5, '#FFFFFF', 0.14);
    cen('b1', G.b1, ph ? 15.5 : 16.5, '#15171A', 0.16);
    G.cards.forEach((c, i) => {
      place('c' + i, c[0], c[1] + c[3] + (ph ? 9 : 16), ph ? 15 : 18, 0.46 + i * 0.14, { fontWeight: 700 });
      if (!ph)
        place('d' + i, c[0], c[1] + c[3] + 41, 15.5, 0.48 + i * 0.14, { fontWeight: 400, color: '#4C5156' });
      const t = this.T['c' + i];
      t.style.boxShadow = 'none';
    });
    const pen = this.im.pen.style,
      cut = this.im.cut.style,
      sz = ph ? 236 : 400;
    [pen, cut].forEach((n) => {
      n.width = sz + 'px';
      n.height = p[3] + (ph ? 0 : 14) + 'px';
      n.left = p[0] + 'px';
      n.top = p[1] - (ph ? 0 : 14) + 'px';
    });
    pen.borderRadius = cut.borderRadius = ph ? '16px 0 0 16px' : '0 0 16px 16px';
    const nt = this.e.nts.querySelectorAll('.nt'),
      pos = [
        [366, 354],
        [p[0] + 154, p[1] + 240],
        [612, 354],
      ],
      pp = ph
        ? [
            [330, 60],
            [p[0] + p[2] - 20, p[1] - 6],
            [G.cards[0][0] + 156, G.cards[0][1] - 8],
          ]
        : [
            [694, 176],
            [p[0] + p[2] - 16, p[1] - 10],
            [G.cards[2][0] - 24, G.cards[2][1] - 12],
          ];
    this.e.nts.querySelectorAll('.pin').forEach((n, j) => {
      n.style.left = ox + pp[j][0] * k + 'px';
      n.style.top = oy + pp[j][1] * k + 'px';
    });
    nt.forEach((n) => {
      const j = +n.dataset.k;
      if (ph) {
        n.style.top = '';
        n.style.bottom = 132 + (2 - j) * 64 + 'px';
      } else {
        n.style.bottom = '';
        n.style.left = ox + pos[j][0] * k + 'px';
        n.style.top = oy + pos[j][1] * k + 'px';
      }
    });
    const hn = this.e.hint.style;
    hn.left = ph ? '84px' : ox + 366 * k + 'px';
    hn.top = ph ? 'auto' : oy + 382 * k + 'px';
    hn.bottom = ph ? '126px' : 'auto';
    hn.fontSize = ph ? '22px' : 27 * k + 'px';
    hn.display = ph ? 'none' : '';
    hn.transform = 'rotate(-3deg)';
  }
  /** The small picture for one project. */
  card(S, i, c, o, big) {
    const N = null,
      R = (x, y, w, h, o, f, x2) => S.push({ t: 'r', x, y, w, h, o, f, ...(x2 || {}) }),
      L = (x0, y0, x1, y1, o, c2, x2) => S.push({ t: 'l', x0, y0, x1, y1, o, c: c2, ...(x2 || {}) });
    const BG = ['#2447F9', '#BFE5D2', '#DCD0F7', '#FF6B47'],
      PG = ['#C9CCD0', '#DADCDE', '#D0D3D6', '#C2C5C9'];
    {
      const [x, y, w, h] = c,
        u = w / 277,
        v = h / 156,
        X = (a) => x + a * u,
        Y = (a) => y + a * v,
        B = (a, b, m, n, f, rr, z) =>
          R(X(a), Y(b), m * u, n * v, o + 0.06, f, {
            rad: [0, 0, (rr || 0) * (big ? u : 1), (rr || 0) * (big ? u : 1)],
            ...(z || {}),
          });
      R(x, y, w, h, o, [N, '#F0F1F2', PG[i], BG[i]], { rad: big ? [0, 0, 0, 0] : [0, 0, 12, 14] });
      if (i === 0) {
        [
          [24, 30, 74],
          [24, 47, 52],
          [40, 64, 62],
          [40, 81, 40],
          [24, 98, 66],
          [24, 115, 34],
        ].forEach((q) => B(q[0], q[1], q[2], 6, ['z', '#C3C7CB', '#A5AAB0', '#8FA4FF'], 3));
        B(128, 34, 125, 88, [N, '#FBFBFA', '#FBFBFA', '#FFFFFF'], 12);
        [
          [144, 54, 92],
          [144, 73, 78],
          [144, 92, 50],
        ].forEach((q) => B(q[0], q[1], q[2], 9, ['z', '#C3C7CB', '#4A4F55', '#15171A'], 5));
      }
      if (i === 1) {
        [28, 42, 38, 62, 84].forEach((q, j) =>
          B(
            26 + j * 25,
            128 - q,
            18,
            q,
            ['x', '#C3C7CB', j === 4 ? '#3A3F44' : '#8E949A', j === 4 ? '#0B4F3C' : '#5DB692'],
            4,
          ),
        );
        B(164, 36, 90, 92, [N, '#FBFBFA', '#FBFBFA', '#FFFFFF'], 10);
        [
          [176, 52, 66],
          [176, 68, 58],
          [176, 92, 64],
          [176, 104, 50],
        ].forEach((q, j) =>
          B(
            q[0],
            q[1],
            q[2],
            j < 2 ? 9 : 5,
            ['z', '#C3C7CB', j < 2 ? '#4A4F55' : '#B4B9BE', j < 2 ? '#0B4F3C' : '#9FCDB9'],
            4,
          ),
        );
      }
      if (i === 2) {
        for (let j = 0; j < 8; j++) {
          const a = j < 4;
          const q = a ? [26 + j * 58, 34] : [26 + (j - 4) * 58, 90];
          B(
            q[0],
            q[1],
            44,
            32,
            [a ? N : 'x', '#FBFBFA', a ? '#FBFBFA' : '#8E949A', a ? '#FFFFFF' : '#5B3CC4'],
            8,
          );
          if (j % 4 < 3)
            L(X(q[0] + 44), Y(q[1] + 16), X(q[0] + 58), Y(q[1] + 16), o + 0.06, [
              '#5b5552',
              '#9EA3A8',
              '#7B8187',
              '#5B3CC4',
            ]);
        }
        L(X(222), Y(66), X(222), Y(78), o + 0.06, ['#5b5552', '#9EA3A8', '#7B8187', '#5B3CC4']);
        L(X(48), Y(78), X(222), Y(78), o + 0.06, ['#5b5552', '#9EA3A8', '#7B8187', '#5B3CC4']);
        L(X(48), Y(78), X(48), Y(90), o + 0.06, ['#5b5552', '#9EA3A8', '#7B8187', '#5B3CC4']);
        B(124, 67, 23, 23, ['x', '#6D7277', '#26292D', '#15171A'], 12);
      }
      if (i === 3) {
        B(24, 30, 229, 96, [N, '#FBFBFA', '#FBFBFA', '#FFFFFF'], 12);
        B(42, 48, 150, 9, ['z', '#C3C7CB', '#4A4F55', '#15171A'], 5);
        B(42, 65, 104, 9, ['z', '#C3C7CB', '#4A4F55', '#15171A'], 5);
        for (let j = 0; j < 10; j++)
          B(
            42 + j * 19.4,
            96,
            15,
            12,
            [
              j < 7 ? 'x' : N,
              j < 7 ? '#9EA3A8' : '#FBFBFA',
              j < 7 ? '#3A3F44' : '#D0D3D6',
              j < 7 ? '#E8431C' : '#FFD9CE',
            ],
            4,
          );
      }
    }
  }
  /** Draws one shape at stage P. f is how much of it has been drawn so far. */
  shape(g, s, i, P, f) {
    const ss = (v) => {
      v = Math.max(0, Math.min(1, v));
      return v * v * (3 - 2 * v);
    };
    {
      const a = [0, 1, 2].map((q) => ss((P - q - 0.12 - s.o * 0.42) / 0.34)),
        w = 1 - a[0],
        sd = i * 31 + 5;
      if (f <= 0) return;
      if (s.t === 't') {
        g.fillStyle = s.c || '#3A3634';
        [
          [1 - a[0] * 1.8, '"Nanum Pen Script",cursive', 1.35, 400],
          [a[0] * 1.8 - 0.8, '"Schibsted Grotesk",sans-serif', 1, 600],
        ].forEach((q) => {
          if (q[0] <= 0) return;
          g.globalAlpha = Math.min(1, q[0]) * f;
          g.font = q[3] + ' ' + s.s * q[2] + 'px ' + q[1];
          g.fillText(s.v, s.x, s.y);
        });
        return;
      }
      if (s.t === 'l') {
        const c = s.c;
        let col, al;
        if (s.only) {
          al = a[0] * (1 - a[1]);
          col = c[1];
        } else {
          col =
            a[1] > 0
              ? a[2] > 0 && c[3]
                ? this.mix(c[2], c[3], a[2])
                : this.mix(c[1], c[2], a[1])
              : this.mix(c[0], c[1], a[0]);
          al = c[3] ? 1 : 1 - a[2];
        }
        if (al < 0.01) return;
        g.strokeStyle = col;
        this.pen(
          g,
          s.x0,
          s.y0,
          s.x0 + (s.x1 - s.x0) * f,
          s.y0 + (s.y1 - s.y0) * f,
          s.only ? 0 : w,
          sd,
          al,
          1.25,
        );
        return;
      }
      const F = s.f,
        rad = s.rad || [0, 0, 0, 0],
        rr = Math.min(
          s.w / 2,
          s.h / 2,
          rad[1] * (1 - a[1]) + (a[2] > 0 ? rad[2] + (rad[3] - rad[2]) * a[2] : rad[2] * a[1]),
        );
      const col = a[2] > 0 ? this.mix(F[2], F[3], a[2]) : this.mix(F[1], F[2], a[1]);
      if (a[0] > 0.01) {
        g.globalAlpha = a[0];
        g.fillStyle = col;
        g.beginPath();
        g.roundRect(s.x, s.y, s.w, s.h, rr);
        g.fill();
      }
      const pa = (1 - a[0]) * f;
      if (F[0] === 'z') {
        if (pa > 0.01) {
          g.strokeStyle = '#4b4643';
          const n = Math.max(3, Math.round(s.w / 7));
          g.lineWidth = 1.2;
          g.globalAlpha = 0.72 * pa;
          g.beginPath();
          for (let q = 0; q <= n * f; q++) {
            const x = s.x + (s.w * q) / n,
              y = s.y + s.h / 2 + (q % 2 ? 1 : -1) * (1.8 + 1.8 * this.rnd(sd + q));
            q
              ? g.quadraticCurveTo(x - (s.w / n) * 0.5, y + (this.rnd(sd + q * 2) - 0.5) * 4, x, y)
              : g.moveTo(x, y);
          }
          g.stroke();
        }
        return;
      }
      if (F[0] === 'x' && pa > 0.01) {
        g.save();
        g.beginPath();
        g.rect(s.x, s.y, s.w, s.h);
        g.clip();
        g.strokeStyle = '#4b4643';
        const st = Math.max(4.2, Math.min(6, s.h / 7));
        let q = 0;
        for (let x = s.x - s.h; x < s.x + s.w * f; x += st, q++)
          this.pen(
            g,
            x + this.rnd(sd + q) * 2,
            s.y + s.h,
            x + s.h + this.rnd(sd + q + 9) * 2,
            s.y,
            0.8,
            sd + q * 7,
            0.62 * pa,
            1.05,
          );
        g.restore();
      }
      const la = s.keep ? 1 : 1 - a[1];
      if (la > 0.01) {
        g.strokeStyle =
          a[0] > 0
            ? this.mix('#4b4643', s.keep ? (a[1] > 0.5 ? '#15171A' : '#8B9096') : '#A6ABB0', a[0])
            : '#4b4643';
        if (a[1] > 0 && s.keep) {
          g.globalAlpha = 1;
          g.lineWidth = 1.4;
          g.beginPath();
          g.roundRect(s.x + 0.7, s.y + 0.7, s.w - 1.4, s.h - 1.4, rr);
          g.stroke();
        } else {
          const q = [
            [s.x, s.y, s.x + s.w, s.y],
            [s.x + s.w, s.y, s.x + s.w, s.y + s.h],
            [s.x + s.w, s.y + s.h, s.x, s.y + s.h],
            [s.x, s.y + s.h, s.x, s.y],
          ];
          q.forEach((l, j) => {
            const ff = Math.max(0, Math.min(1, f * 4 - j));
            if (ff > 0)
              this.pen(
                g,
                l[0],
                l[1],
                l[0] + (l[2] - l[0]) * ff,
                l[1] + (l[3] - l[1]) * ff,
                w * (s.w < 30 ? 0.5 : 1),
                sd + j * 11,
                la,
                1.15,
              );
          });
        }
      }
    }
  }
  /* the page below the fold: same shapes, same pencil */
  /** Finds the comparison pictures and result drawings below the opening. */
  more() {
    const r = this.e.root;
    this.pj = [...r.querySelectorAll('[data-p]')].map((n) => ({
      n,
      c: n.querySelector('canvas'),
      i: +n.dataset.p,
      k: n.querySelector('input'),
      d: n.querySelector('.dv'),
    }));
    this.pj.forEach((o) => {
      o.k.addEventListener('input', () => this.wipe(o));
    });
    this.dg = [...r.querySelectorAll('[data-d]')].map((c) => ({ c, i: +c.dataset.d, p: -1 }));
  }
  /** Sizes a canvas for the screen and returns its pen. */
  prep(c) {
    const w = c.clientWidth,
      h = c.clientHeight,
      q = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
    c.width = Math.round(w * q);
    c.height = Math.round(h * q);
    const g = c.getContext('2d');
    g.setTransform(q, 0, 0, q, 0, 0);
    g.lineCap = 'round';
    return { g, w, h };
  }
  /** Redraws everything that depends on the screen size. */
  fit() {
    this.pj.forEach((o) => {
      const { w, h } = (o.v = this.prep(o.c));
      o.S = [];
      this.card(o.S, o.i, [0, 0, w, h], 0.2, true);
      this.wipe(o);
    });
    this.dg.forEach((o) => {
      o.v = this.prep(o.c);
      o.S = this.dia(o.i);
      o.p = -1;
    });
    this.scan();
  }
  /** Draws a project picture: sketch left of the line, finished right of it. */
  wipe(o) {
    const { g, w, h } = o.v,
      x = (w * o.k.value) / 100;
    g.clearRect(0, 0, w, h);
    g.save();
    g.beginPath();
    g.rect(x, 0, w - x, h);
    g.clip();
    o.S.forEach((s, i) => this.shape(g, s, i, 3, 1));
    g.restore();
    g.globalAlpha = 1;
    g.save();
    g.beginPath();
    g.rect(0, 0, x, h);
    g.clip();
    g.fillStyle = '#F6F6F4';
    g.fillRect(0, 0, x, h);
    o.S.forEach((s, i) => {
      if (i) this.shape(g, s, i, 0, 1);
    });
    g.restore();
    g.globalAlpha = 1;
    o.d.style.left = o.k.value + '%';
  }
  /* four small drawings, one for each result (340 x 190) */
  dia(k) {
    const S = [],
      N = null,
      R = (x, y, w, h, f, rr, o) =>
        S.push({ t: 'r', x, y, w, h, o: o || 0.2, f, rad: [0, 0, rr || 0, rr || 0] }),
      L = (a, b, c, d, col, o) =>
        S.push({
          t: 'l',
          x0: a,
          y0: b,
          x1: c,
          y1: d,
          o: o || 0.2,
          c: ['#4b4643', '#9EA3A8', '#7B8187', col],
        }),
      T = (x, y, v, s) => S.push({ t: 't', x, y, v, s: s || 16, o: 0.2, c: '#15171A' });
    if (k === 0) {
      T(6, 34, 'Before: 6 minutes');
      R(6, 46, 324, 36, [N, '#E3E5E7', '#C9CCD0', '#CBD3FB'], 8);
      T(6, 122, 'After: under 1 minute');
      R(6, 134, 50, 36, ['x', '#9EA3A8', '#3A3F44', '#2447F9'], 8, 0.5);
    }
    if (k === 1) {
      R(6, 34, 118, 122, [N, '#E3E5E7', '#C9CCD0', '#BFE5D2'], 14);
      R(212, 34, 118, 122, [N, '#E3E5E7', '#C9CCD0', '#BFE5D2'], 14);
      [6, 212].forEach((x, j) => {
        R(x + 43, 58, 32, 32, ['x', '#9EA3A8', '#6D7277', '#0B4F3C'], 16, 0.3);
        R(x + 27, 100, 64, 32, ['x', '#9EA3A8', '#6D7277', '#0B4F3C'], 14, 0.3);
      });
      L(124, 95, 212, 95, '#0B4F3C', 0.5);
      R(153, 80, 30, 30, [N, '#FBFBFA', '#FBFBFA', '#0B4F3C'], 15, 0.6);
    }
    if (k === 2) {
      T(6, 34, 'Before');
      T(6, 128, 'After');
      [0, 1].forEach((j) => {
        const y = 66 + j * 94;
        L(24, y, 312, y, '#B9A6EC', 0.2 + j * 0.3);
        [0, 1, 2, 3, 4, 5].forEach((q) => {
          const miss = !j && (q === 1 || q === 3 || q === 4);
          R(
            8 + q * 57,
            y - 16,
            32,
            32,
            miss ? [N, '#FBFBFA', '#FBFBFA', '#EFE9FB'] : ['x', '#9EA3A8', '#6D7277', '#5B3CC4'],
            16,
            0.2 + j * 0.3,
          );
        });
      });
    }
    if (k === 3) {
      const hot = [2, 11, 19, 21, 27];
      for (let j = 0; j < 4; j++)
        for (let q = 0; q < 7; q++) {
          const n = j * 7 + q;
          R(
            6 + q * 47,
            10 + j * 44,
            41,
            38,
            hot.includes(n)
              ? ['x', '#9EA3A8', '#6D7277', '#FF6B47']
              : [N, '#ECEDEE', '#DADCDE', (n * 5) % 3 ? '#FFE1D8' : '#FFD0C2'],
            6,
            0.1 + q * 0.06,
          );
        }
    }
    return S;
  }
  /** Moves the result drawings from pencil to finished as they scroll into view. */
  scan() {
    const H = innerHeight;
    this.dg.forEach((o) => {
      const y = o.c.getBoundingClientRect().top;
      const p = this.calm ? 3 : Math.max(0, Math.min(1, (H * 0.86 - y) / (H * 0.52))) * 3;
      if (Math.abs(p - o.p) < 0.004) return;
      o.p = p;
      const { g, w, h } = o.v;
      g.clearRect(0, 0, w, h);
      g.save();
      const k = Math.min(w / 340, h / 190);
      g.scale(k, k);
      o.S.forEach((s, i) => this.shape(g, s, i, p, 1));
      g.restore();
      g.globalAlpha = 1;
    });
  }
  /** A repeatable random number, so the pencil lines never jitter. */
  rnd(n) {
    const s = Math.sin(n * 127.1 + 3.7) * 43758.5453;
    return s - Math.floor(s);
  }
  /** A color between a and b. */
  mix(a, b, t) {
    if (t <= 0) return a;
    if (t >= 1) return b;
    const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
      p = h(a),
      q = h(b);
    return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * t)).join(',') + ')';
  }
  /* a pencil stroke: wobble goes from 1 (hand) to 0 (ruler) */
  pen(g, x0, y0, x1, y1, w, sd, al, wd) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 1) return;
    const n = Math.max(2, Math.min(22, Math.round(len / 15))),
      nx = -(y1 - y0) / len,
      ny = (x1 - x0) / len,
      ux = (x1 - x0) / len,
      uy = (y1 - y0) / len,
      amp = Math.min(2.4, 0.5 + len * 0.007) * w,
      ov = Math.min(7, len * 0.06) * w;
    for (let d = 0; d < (w > 0.04 ? 2 : 1); d++) {
      const s = sd + d * 57,
        a0 = -ov * this.rnd(s + 1),
        a1 = len + ov * this.rnd(s + 2),
        bow = (this.rnd(s + 3) - 0.5) * amp * 2.2;
      let px, py;
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          m = a0 + (a1 - a0) * t,
          j = (this.rnd(s + i * 1.7) - 0.5) * amp + Math.sin(t * Math.PI) * bow + (d ? 0.9 * w : 0),
          x = x0 + ux * m + nx * j,
          y = y0 + uy * m + ny * j;
        if (i) {
          g.globalAlpha = al * (1 - w * (d ? 0.62 : 0.12 + 0.3 * this.rnd(s + i * 3.1)));
          g.lineWidth = wd * (1 + w * (0.15 + 0.5 * this.rnd(s + i * 2.3)));
          g.beginPath();
          g.moveTo(px, py);
          g.lineTo(x, y);
          g.stroke();
        }
        px = x;
        py = y;
      }
    }
  }
  /** Paints one frame of the opening. */
  paint(ts) {
    if (this.dg) this.scan();
    this.e.root.classList.toggle('non', this.on);
    this.e.sw2.setAttribute('aria-pressed', this.on);
    {
      const q = this.progress();
      if (q === 3 && this.last === 3 && this.draw >= 1 && this.lon === this.on) return;
      this.last = q;
      this.lon = this.on;
    }
    let g = this.e.cv.getContext('2d');
    this.P = this.progress();
    const P = this.P;
    if (this.draw < 1) {
      this.t0 = this.t0 || ts;
      this.draw = P > 0.1 ? 1 : Math.min(1, (ts - this.t0) / 1900);
      this.ask();
    }
    const D = this.draw,
      ss = (v) => {
        v = Math.max(0, Math.min(1, v));
        return v * v * (3 - 2 * v);
      },
      loc = (o) => [0, 1, 2].map((q) => ss((P - q - 0.12 - o * 0.42) / 0.34)),
      fr = (o) => ss((D * 1.55 - o) / 0.5);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.W, this.H);
    g.lineCap = 'round';
    const A = loc(0.2),
      grid = A[0] * (1 - ss((P - 1.15) / 0.5)),
      G = this.G;
    if (grid > 0.01) {
      const c = this.ph ? 4 : 12,
        m = this.ph ? 20 : 56,
        gp = this.ph ? 12 : 20,
        cw = (this.W - 2 * m - gp * (c - 1)) / c;
      g.fillStyle = '#F2555A';
      g.globalAlpha = 0.055 * grid;
      for (let i = 0; i < c; i++)
        g.fillRect(m + i * (cw + gp), 0, cw, this.H * ss((P - 0.12 - i * 0.02) / 0.5));
      g.globalAlpha = 1;
    }
    this.S.forEach((s, i) => this.shape(g, s, i, P, fr(s.o)));
    /* working marks sit above the photo: measurements, then prototype links */ g =
      this.e.mk.getContext('2d');
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.W, this.H);
    g.lineCap = 'round';
    const mt = grid,
      red = '#D5343B';
    if (mt > 0.01) {
      g.globalAlpha = mt;
      g.strokeStyle = g.fillStyle = red;
      g.lineWidth = 1;
      g.font = '600 12px "Schibsted Grotesk",sans-serif';
      g.textAlign = 'center';
      const c = G.cards,
        dim = (x0, y0, x1, y1, t) => {
          g.beginPath();
          g.moveTo(x0, y0);
          g.lineTo(x1, y1);
          const v = x0 === x1;
          [
            [x0, y0],
            [x1, y1],
          ].forEach((q) => {
            g.moveTo(q[0] - (v ? 4 : 0), q[1] - (v ? 0 : 4));
            g.lineTo(q[0] + (v ? 4 : 0), q[1] + (v ? 0 : 4));
          });
          g.stroke();
          const w = g.measureText(t).width + 10,
            mx = (x0 + x1) / 2 + (v ? w / 2 + 6 : 0),
            my = (y0 + y1) / 2 - (v ? 0 : 12);
          g.fillRect(mx - w / 2, my - 9, w, 18);
          g.fillStyle = '#fff';
          g.fillText(t, mx, my + 4);
          g.fillStyle = red;
        };
      dim(
        c[0][0] + c[0][2],
        c[0][1] + 40,
        c[1][0],
        c[1][1] + 40,
        String(Math.round(c[1][0] - c[0][0] - c[0][2])),
      );
      dim(
        G.pic[0],
        G.pic[1] + G.pic[3] + 14,
        G.pic[0] + G.pic[2],
        G.pic[1] + G.pic[3] + 14,
        String(G.pic[2]),
      );
      if (!this.ph) dim(G.b0[0] + 74, G.sub[1] + 22, G.b0[0] + 74, G.b0[1], '28');
      g.textAlign = 'left';
    }
    const pr = ss((P - 1.42) / 0.4) * (1 - ss((P - 2.12) / 0.4));
    if (pr > 0.01) {
      const bl = '#2447F9',
        b = G.b0,
        c = G.cards[0],
        p = G.pic;
      g.globalAlpha = pr;
      g.strokeStyle = g.fillStyle = bl;
      g.lineWidth = 2;
      const dot = (x, y) => {
        g.beginPath();
        g.arc(x, y, 5.5, 0, 7);
        g.fillStyle = '#fff';
        g.fill();
        g.stroke();
        g.fillStyle = bl;
      };
      const x0 = b[0] + b[2] * 0.5,
        y0 = b[1] + b[3],
        x1 = c[0] + c[2] * 0.5,
        y1 = c[1] - 3;
      if (!this.ph) {
        g.beginPath();
        g.moveTo(x0, y0);
        g.bezierCurveTo(x0, y0 + 34, x1, y1 - 34, x1, y1);
        g.stroke();
        g.beginPath();
        g.moveTo(x1 - 6, y1 - 8);
        g.lineTo(x1, y1);
        g.lineTo(x1 + 6, y1 - 8);
        g.stroke();
        dot(x0, y0);
      }
      g.lineWidth = 1.5;
      g.strokeRect(p[0] - 3, p[1] - 3, p[2] + 6, p[3] + 6);
      [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ].forEach((q) => {
        const x = p[0] - 3 + q[0] * (p[2] + 6),
          y = p[1] - 3 + q[1] * (p[3] + 6);
        g.fillStyle = '#fff';
        g.fillRect(x - 4, y - 4, 8, 8);
        g.strokeRect(x - 4, y - 4, 8, 8);
      });
      const cx = p[0] + p[2] - (this.ph ? 110 : 96),
        cy = p[1] + p[3] - (this.ph ? 40 : 34);
      g.fillStyle = bl;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + 5, cy + 19);
      g.lineTo(cx + 9, cy + 11);
      g.lineTo(cx + 18, cy + 9);
      g.closePath();
      g.fill();
      g.font = '600 13px "Schibsted Grotesk",sans-serif';
      g.beginPath();
      g.roundRect(cx + 14, cy + 16, 76, 24, 7);
      g.fill();
      g.fillStyle = '#fff';
      g.fillText('Swapneel', cx + 23, cy + 33);
    }
    g.globalAlpha = 1;
    Object.keys(this.T).forEach((q) => {
      const t = this.T[q],
        h = this.Hw[q];
      if (t.style.display === 'none') return;
      const a = loc(t.o),
        f = fr(t.o);
      h.style.opacity = Math.max(0, 1 - a[0] * 1.8) * f;
      h.style.visibility = a[0] > 0.6 ? 'hidden' : 'visible';
      h.style.clipPath = f < 1 ? 'inset(-20% ' + (100 - f * 104) + '% -20% -2%)' : 'none';
      t.style.opacity = Math.max(0, a[0] * 1.8 - 0.8);
      t.style.color = q === 'b0' ? '#FFFFFF' : a[1] < 1 ? this.mix('#5F656B', t.base, a[1]) : t.base;
    });
    const a = loc(0.3),
      f = fr(0.45),
      pn = this.im.pen.style,
      ct = this.im.cut.style;
    pn.opacity = f * (1 - a[0]);
    pn.clipPath = f < 1 ? 'inset(0 0 ' + (100 - f * 100) + '% 0)' : 'none';
    ct.opacity = a[1];
    ct.filter =
      a[2] < 1 ? 'contrast(' + (0.72 + 0.28 * a[2]) + ') brightness(' + (1.12 - 0.12 * a[2]) + ')' : 'none';
    const st = Math.min(3, Math.round(P));
    [...this.e.cap.children].forEach((n, i) => {
      n.style.opacity = Math.max(0, Math.min(1, (0.5 - Math.abs(P - i)) / 0.12));
    });
    const tb = this.e.tb,
      bs = tb.querySelectorAll('button'),
      bw = tb.offsetWidth,
      C = [...bs].map((n) => n.offsetLeft + n.offsetWidth);
    bs.forEach((n, i) => {
      i === st ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current');
    });
    const j = Math.min(2, Math.floor(P));
    tb.querySelector('i').style.transform = 'scaleX(' + (C[j] + (C[j + 1] - C[j]) * (P - j)) / bw + ')';
    const N = this.e.nts;
    N.classList.toggle('on', this.on);
    this.e.sw.setAttribute('aria-pressed', this.on);
    N.querySelectorAll('.nt').forEach((n) => n.classList.toggle('s', +n.dataset.s === st));
    this.e.hint.style.opacity = this.on ? 0 : Math.max(0, 1 - P * 9) * (D >= 1 ? 1 : 0);
    this.e.hint.style.visibility = P > 0.15 ? 'hidden' : 'visible';
  }
}

new Portfolio(document.querySelector('[data-ref=root]'));

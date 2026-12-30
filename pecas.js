/* Demonstração de cada peça. As figuras usam a mesma ideia do plugin: pontos coloridos em blocos (x lado, y altura, z profundidade).
   Serve de desenho de referência para o Coder. */
const PECAS = (() => {
  const C = { O: "#FFC21A", o: "#FF9A1F", L: "#FFE07A", A: "#2F7BFF", a: "#8FC2FF", R: "#9A4DFF", r: "#C9A6FF", P: "#FF5FA8", p: "#FFA3CE", W: "#FFFFFF" };
  const mapa = l => { const W = Math.max(...l.map(x => x.length)), s = []; l.forEach((t, j) => [...t].forEach((k, i) => { if (C[k]) s.push({ x: (i - (W - 1) / 2) * .17, y: (l.length - 1 - j) * .17, c: C[k], n: l.length - 1 - j }); })); return s; };
  const ESCUDO = mapa(["OOOOOOOOO", "OAAAAAAAO", "OAWAAAWAO", "OAWWAWWAO", "OAWAWAWAO", "OAWAAAWAO", ".OAAAAAO.", "..OAAAO..", "...OOO..."]);
  const LUSTRE = mapa(["......O......", "......O......", "...OOOOOOO...", "..W..OOO..W..", ".OOO.rRr.OOO.", "..r..rRr..r..", "..W...r...W..", "......W......"]);
  const TRONO = mapa(["L...L...L", "OL.LOL.LO", "OOOOOOOOO", "OPPPPPPPO", "OPPPpPPPO", "OPPpppPPO", "OPPPPPPPO", "LOOOOOOOL", "LOPPPPPOL", "OOOOOOOOO", "O.......O"]);
  const BANDEIRA = mapa(["OOOOOOO", "AAAAAAA", "AWAAAWA", "AWWAWWA", "AWAWAWA", "AWAAAWA", "AAAAAAA", "AAA.AAA", "AA...AA"]).map(p => ({ ...p, x: p.x * .8 }));
  const CARRO = mapa(["....L.....L....", "...OOOOOOOOO...", "...OPPPOPPPO...", "...OWWPOPWWO...", "L..OWWPOPWWO..L", "OOOOPPPOPPPOOOO", "...OOOOOOOOO...", "..OOO.....OOO..", "..OoO.....OoO..", "..OOO.....OOO.."]);
  const SIMBOLOS = [["..X..", ".XXX.", "XXXXX", ".XXX.", "..X.."], ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"], [".X.X.", "XXXXX", "XXXXX", ".XXX.", "..X.."], ["..X..", "..X..", "XXXXX", "..X..", "..X.."], ["X.X.X", ".XXX.", "XXXXX", ".XXX.", "X.X.X"], ["..XXX", ".XX..", "XXX..", ".XX..", "..XXX"]];
  const PANOS = [["#9A4DFF", "#FFE07A"], ["#1FA9A0", "#FFF3E6"], ["#FF5FA8", "#FFFFFF"], ["#2F7BFF", "#FFC21A"], ["#FF9A1F", "#5A1F8F"], ["#17131F", "#5FE3DC"]];
  let nick = "SeuNick", pano = 0;
  const rnd = (a, b) => a + Math.random() * (b - a), T = Math.PI * 2;
  /* cada figura: dur em segundos, e quadro(t, solta) chamado 20 vezes por segundo, como no jogo */
  const F = {
    brasao: { tipo: "abate", dur: 3.4, quadro(t, i, s) { const y = 1.5; if (t < 1.9) ESCUDO.forEach(p => { if (p.n < t * 11) s(p.x, y + p.y, 0, p.c, .09); }); if (i === 38) ESCUDO.forEach(p => s(p.x, y + p.y, 0, p.c, rnd(.5, 1), p.x * 2.6, (p.y - .5) * 2.2 + 1, rnd(-1, 1), 4)); } },
    lustre: { tipo: "abate", dur: 3.6, quadro(t, i, s) { const y = 3 - Math.min(1, t / 1.1) ** 2 * 1.9; if (t < 1.15) LUSTRE.forEach(p => s(p.x, y + p.y, 0, p.c, .09)); if (i === 23) LUSTRE.forEach(p => s(p.x, y + p.y, 0, p.c === C.O ? C.r : p.c, rnd(.7, 1.5), p.x * 2 + rnd(-.8, .8), rnd(.6, 3), rnd(-1.4, 1.4), 6)); if (t > 1.15 && t < 2 && i % 2) for (let k = 0; k < 14; k++) { const a = k / 14 * T, r = (t - 1.1) * 2.1; s(Math.cos(a) * r, .06, Math.sin(a) * r, C.r, .22); } } },
    trono: { tipo: "abate", dur: 4, quadro(t, i, s) { if (t < 2.9) TRONO.forEach(p => { if (p.n < t * 12) s(p.x, 1 + p.y, 0, p.c, .09); }); if (t > .9 && t < 2.9) for (let k = 0; k < 2; k++) s(rnd(-1.4, 1.4), 3.4, rnd(-.7, .7), Math.random() < .5 ? C.O : C.L, 1.2, 0, -.6, 0, 2.6); if (i === 58) TRONO.forEach(p => s(p.x, 1 + p.y, 0, p.c, .7, 0, .9, 0, 0)); } },
    fitas: { tipo: "rastro", quadro(t, i, s, x, d) { for (const l of [-1, 1]) { s(x, .1 + Math.sin(i * .5) * .05, l * .38 + Math.sin(i * .35) * .16, l < 0 ? C.A : C.a, 1.7); s(x - d * .06, .1, l * .38 + Math.sin(i * .35 - .2) * .16, l < 0 ? C.A : C.a, 1.7); } } },
    ametistas: { tipo: "rastro", quadro(t, i, s, x) { if (i % 4) return; const z = i % 8 ? .3 : -.3, h = 2 + i / 4 % 3; for (let k = 0; k < h; k++) s(x, .08 + k * .15, z, k === h - 1 ? C.W : k % 2 ? C.r : C.R, 1.5); s(x + .13, .08, z, C.R, 1.3); s(x - .13, .08, z, C.r, 1.3); } },
    tapete: { tipo: "rastro", quadro(t, i, s, x) { for (let k = -3; k <= 3; k++) s(x, .04, k * .17, Math.abs(k) === 3 ? C.O : (i >> 2) % 3 === 0 && k === 0 ? C.L : C.P, 1.9); } },
    estandartes: { tipo: "entrada", dur: 3.4, quadro(t, i, s) { if (t > 2.7) return; const h = Math.min(1, t / .8); for (const l of [-1, 1]) { for (let k = 0; k < 14 * h; k++) s(l * 1.3 - l * .0, k * .17, -.1, C.O, .09); BANDEIRA.forEach(p => { if (h > .45) s(l * 1.3 + p.x + Math.sin(t * 5 + p.y * 3) * .03, .75 * h + p.y * h + .2, 0, p.c, .09); }); } if (i < 16) for (let k = 0; k < 10; k++) { const a = k / 10 * T; s(Math.cos(a) * (.4 + i * .06), .06, Math.sin(a) * (.4 + i * .06), C.a, .2); } } },
    baile: { tipo: "entrada", dur: 3.8, quadro(t, i, s) { if (t > 3) return; for (let k = 0; k < 4; k++) { const a = t * 3 + k * T / 4, y = .5 + Math.sin(t * 4 + k) * .3 + t * .35; s(Math.cos(a) * 1.05, y, Math.sin(a) * 1.05, k % 2 ? C.r : C.R, .7); s(Math.cos(a + .25) * 1.05, y + .16, Math.sin(a + .25) * 1.05, C.W, .22); } for (let k = 0; k < 12; k++) { const a = k / 12 * T - t; s(Math.cos(a) * 1.25, .05, Math.sin(a) * 1.25, k % 3 ? C.R : C.O, .1); } } },
    cortejo: { tipo: "entrada", dur: 4, quadro(t, i, s) { if (t > 3.2) return; const n = Math.min(27, t * 26); for (let k = 0; k <= n; k++) { const a = Math.PI - k / 27 * Math.PI; s(Math.cos(a) * 1.45, Math.sin(a) * 2.5 + .1, 0, k % 4 === 0 ? C.P : C.O, .09); if (k % 4 === 2) s(Math.cos(a) * 1.62, Math.sin(a) * 2.7 + .1, 0, C.L, .09); } if (t > .7) { s(rnd(-1.2, 1.2), 2.4, rnd(-.6, .6), Math.random() < .6 ? C.p : C.P, 1.9, rnd(-.3, .3), -.5, 0, .9); } } },
    vagalumes: { tipo: "aura", quadro(t, i, s) { if (i % 3) return; const a = i * 2.4, r = .75 + (i % 7) * .07; s(Math.cos(a) * r, .3 + (i * .37 % 1) * 1.5, Math.sin(a) * r, i % 9 ? C.a : C.O, 1.7, Math.cos(a + 1.5) * .22, .22, Math.sin(a + 1.5) * .22, 0); } },
    orbita: { tipo: "aura", quadro(t, i, s) { for (let k = 0; k < 3; k++) { const a = t * 1.5 + k * T / 3, x = Math.cos(a) * 1.15, z = Math.sin(a) * 1.15, y = 1 + Math.sin(t * 2 + k * 2) * .15; s(x, y + .17, z, C.W, .09); s(x, y, z, C.r, .09); s(x + .15, y, z, C.R, .09); s(x - .15, y, z, C.R, .09); s(x, y - .17, z, C.R, .09); s(x, y, z, C.r, .5); } } },
    resplendor: { tipo: "aura", quadro(t, i, s) { for (let k = 0; k < 12; k++) { const a = k / 12 * T + t * .5, n = k % 2 ? 4 : 6; for (let m = 0; m < n; m++) { const r = 1 + m * .16; s(Math.cos(a) * r, 1.15 + Math.sin(a) * r, -.3, m === n - 1 ? C.L : k % 2 ? C.o : C.O, .09); } } } },
    selo: { tipo: "viagem", dur: 3.8, nasce: .9, quadro(t, i, s) { if (t > 2.9) return; const h = Math.min(1, t / .8); for (let k = 0; k < 26 * h; k++) { const a = k / 26 * T + t * 1.4; s(Math.cos(a) * 1.3, .05, Math.sin(a) * 1.3, k % 3 ? C.A : C.O, .09); } for (let k = 0; k < 5; k++) for (let m = 1; m < 6 * h; m++) { const a = k / 5 * T - t * 1.4; s(Math.cos(a) * m * .2, .05, Math.sin(a) * m * .2, C.a, .09); } if (i > 15 && i < 24) for (let k = 0; k < 12; k++) { const a = k / 12 * T; s(Math.cos(a) * .7, (i - 15) * .24, Math.sin(a) * .7, C.a, .4); } } },
    espelho: { tipo: "viagem", dur: 3.8, nasce: 1, quadro(t, i, s) { if (t > 3) return; const h = Math.min(1, t / .8) * (t > 2.4 ? (3 - t) / .6 : 1); for (let k = 0; k < 34; k++) { const a = k / 34 * T; s(Math.cos(a) * 1 * h, 1.3 + Math.sin(a) * 1.3, -.35, k % 4 ? C.R : C.W, .09); } for (let k = 0; k < 5; k++) { const a = rnd(0, T), r = Math.sqrt(Math.random()) * .85; s(Math.cos(a) * r * h, 1.3 + Math.sin(a) * r * 1.3, -.4, Math.random() < .5 ? C.r : C.W, .45); } } },
    carruagem: { tipo: "viagem", dur: 4.6, nasce: 1.7, quadro(t, i, s) { const x = t < 1.3 ? -3.4 + 2.4 * (1 - (1 - t / 1.3) ** 2) : t < 2.8 ? -1 : -1 + (t - 2.8) ** 2 * 2.6; if (x > 3.4) return; CARRO.forEach(p => s(x + p.x, .1 + p.y, -.55, p.c, .09)); if (t < 1.3 || t > 2.8) for (let k = 0; k < 2; k++) s(x + rnd(-1.4, -.9), rnd(.05, .4), -.3, C.L, .5, -.4, .3, 0); } },
    placa: { tipo: "cena", dur: 6, sem: true, fundo: (g, S, cx, ch) => casa(g, S, cx, ch, false), quadro(t, i, s) { if (i % 12 === 0) s(rnd(-1.4, 1.4), rnd(2.1, 2.5), .4, C.a, 1, 0, .2, 0); } },
    bandeira: { tipo: "cena", dur: 6, sem: true, fundo: (g, S, cx, ch, t) => casa(g, S * .8, cx, ch, true, t), quadro() {} },
    sentar: { tipo: "cena", dur: 6, sem: true, fundo(g, S, cx, ch, t, b) { const r = tinta(g, S, cx, ch); r(-1.5, .5, 3, .22, "#8A5A34"); r(-1.5, 1, 3, .2, "#A56C3F"); r(-1.4, 0, .2, 1.2, "#6B4427"); r(1.2, 0, .2, 1.2, "#6B4427"); [[b[0], -.62], [b[1], .62]].forEach(([m, x], k) => { if (!m.naturalWidth) return; const h = S * 1.75, w = h * m.naturalWidth / m.naturalHeight, corte = .79; g.drawImage(m, 0, 0, m.naturalWidth, m.naturalHeight * corte, cx + x * S - w / 2, ch - S * .66 - h * corte + Math.sin(t * 5 + k * 2) * S * .025, w, h * corte); r(x - .3, .32, .26, .4, "#2B4FB0"); r(x + .04, .32, .26, .4, "#2B4FB0"); }); r(-1.7, .0, .12, 2.6, "#3A3148"); r(-1.82, 2.5, .36, .4, "#FFE07A"); }, quadro() {} },
    festa: { tipo: "cena", dur: 6, sem: true, noite: true, fundo(g, S, cx, ch, t, b) { const r = tinta(g, S, cx, ch); [[-2.6, 1.1, 1], [-1.5, 1.5, .8], [.7, 1.2, 1], [1.8, 1.7, .9]].forEach(([x, h, w]) => { r(x, 0, w, h, "#2A2140"); r(x - .1, h, w + .2, .16, "#3A2F55"); r(x + .22, h * .45, .18, .22, "#FFC21A"); r(x + w - .4, h * .45, .18, .22, "#FFC21A"); }); [[b[0], -.45], [b[1], .45]].forEach(([m, x], k) => { if (m.naturalWidth) { const h = S * .95, w = h * m.naturalWidth / m.naturalHeight; g.drawImage(m, cx + x * S - w / 2, ch - h - Math.abs(Math.sin(t * 6 + k)) * S * .12, w, h); } }); }, quadro(t, i, s) { const k = i % 14, n = (i / 14 | 0), x = [-1.3, 1.1, 0, -.6, 1.5][n % 5], y = [2.6, 2.4, 2.8, 2.3, 2.7][n % 5]; if (t > 5) return; if (k < 5) s(x, .9 + k * (y - .9) / 5, -.2, C.L, .35); if (k === 5) for (let q = 0; q < 34; q++) { const a = q / 34 * T, v = q % 2 ? 2.1 : 1.2; s(x, y, -.2, [[C.P, C.O], [C.O, C.W], [C.p, C.P]][n % 3][q % 2], 1.1, Math.cos(a) * v, Math.sin(a) * v, 0, 1.3); } } },
    mural: { tipo: "cena", dur: 6, sem: true, fundo(g, S, cx, ch) { const r = tinta(g, S, cx, ch); r(-1.65, 0, .24, 3.1, "#6B4427"); r(1.41, 0, .24, 3.1, "#6B4427"); r(-1.85, .75, 3.7, 2.3, "#C98A1B"); r(-1.72, .87, 3.44, 2.06, "#2A2140"); letra(g, "MURAL DA CORTE", cx, ch - S * 2.6, S * .3, "#FFC21A", S * 3.2); [["MAJESTADE " + nick, "#FF8FC2"], ["MAJESTADE Zeca", "#D8CDE6"], ["MAJESTADE Bia_BR", "#D8CDE6"]].forEach(([x, c], k) => letra(g, x, cx, ch - S * (2.13 - k * .44), S * .27, c, S * 3.2)); }, quadro(t, i, s) { if (i % 10 === 0) s(rnd(-1.8, 1.8), 3.1, .2, C.L, .8, 0, .35, 0); } }
  };
  /* retângulo em blocos, com x a partir do meio e y a partir do chão */
  const tinta = (g, S, cx, ch) => (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(cx + x * S, ch - (y + h) * S, w * S, h * S); };
  function letra(g, x, px, py, tam, c, max) { g.font = `800 ${tam}px Rubik,sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = c; g.fillText(x, px, py, max); }
  function casa(g, S, cx, ch, com, t = 0) {
    const r = tinta(g, S, cx, ch); r(-1.7, 0, 3.4, 2.7, "#E9D3B0");
    [-1.7, 1.5].forEach(x => r(x, 0, .2, 2.7, "#6B4427")); r(-1.7, 1.75, 3.4, .16, "#6B4427");
    [[-2, 2.7, 4, .25], [-1.75, 2.95, 3.5, .25], [-1.5, 3.2, 3, .25]].forEach((q, k) => r(...q, k % 2 ? "#A8433A" : "#8F352E"));
    r(-.42, 0, .84, 1.6, "#6B4427"); r(-.34, 0, .68, 1.52, "#8A5A34"); r(.16, .7, .1, .1, "#FFC21A");
    if (com) { const [a, b] = PANOS[pano % PANOS.length], z = SIMBOLOS[pano * 5 % SIMBOLOS.length]; const o = Math.sin(t * 2.4) * .02, y = 2.3; r(-.42, y + 1.6, .84, .09, "#FFC21A"); r(-.35 + o, y + .17, .7, 1.43, a); r(-.35 + o, y, .23, .17, a); r(.12 + o, y, .23, .17, a); z.forEach((l, j) => [...l].forEach((q, i) => { if (q === "X") r(-.275 + i * .11 + o, y + 1.17 - j * .11, .111, .111, b); })); }
    [-1.05, 1.05].forEach(x => { r(x - .3, .75, .6, .7, "#6B4427"); r(x - .23, .82, .46, .56, "#BFEFFF"); });
    const d = com ? .32 : 0; r(-1.12, 1.98 - d, 2.24, .68, "#C98A1B"); r(-1.05, 2.04 - d, 2.1, .56, com ? "#4A1F8F" : "#17408F");
    letra(g, "CASA DE", cx, ch - S * (2.46 - d), S * .17, "#FFFFFF", S * 2); letra(g, (com ? "ALTEZA " : "NOBRE ") + nick, cx, ch - S * (2.21 - d), S * .23, com ? "#E2CBFF" : "#BFD8FF", S * 1.95);
  }
  function liga(tela, id, boneco, outro) {
    const f = F[id], g = tela.getContext("2d"); let ps = [], t0 = null, ult = 0, i = 0, vivo = false, laco = 0;
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function quadro(agora) {
      if (!vivo) return;
      if (t0 === null) { t0 = ult = agora; i = 0; }
      const w = tela.clientWidth, h = tela.clientHeight, k = Math.min(2, devicePixelRatio || 1); if (!w) { laco = requestAnimationFrame(quadro); return; }
      if (tela.width !== Math.round(w * k)) { tela.width = Math.round(w * k); tela.height = Math.round(h * k); }
      const S = Math.min(h / 4.3, w / 4), cx = w / 2, chao = h * .84, dur = f.dur || 6; let t = (agora - t0) / 1000;
      if (t >= dur && f.dur) { if (calmo) { vivo = false; } t0 = agora; t = 0; i = 0; ps = []; }
      if (calmo && !f.dur && t > dur) vivo = false;
      const vai = ((t * .42) % 2 + 2) % 2, d = vai < 1 ? 1 : -1, bx = f.tipo === "rastro" ? (vai < 1 ? vai * 2 - 1 : 3 - vai * 2) * 1.55 : 0;
      const solta = (x, y, z, c, vida, vx = 0, vy = 0, vz = 0, peso = 0) => ps.push({ x, y, z, c, vida, tot: vida, vx, vy, vz, peso });
      while (i < t * 20) { f.quadro(i / 20, i, solta, bx - d * .25, d); i++; }
      const dt = Math.min(.05, (agora - ult) / 1000); ult = agora;
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
      ps = ps.filter(p => (p.vida -= dt) > 0); ps.forEach(p => { p.vy -= p.peso * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < .04) { p.y = .04; p.vx *= .6; p.vz *= .6; p.vy = 0; } });
      const pinta = p => { const s = S * .15; g.globalAlpha = Math.min(1, p.tot > .3 ? p.vida / p.tot * 2.2 : 1); g.fillStyle = p.c; g.fillRect(cx + p.x * S - s / 2, chao - p.y * S + p.z * S * .32 - s / 2, s, s); };
      if (f.noite) { g.fillStyle = "#1B1630"; g.fillRect(0, 0, w, h * .84); }
      if (f.fundo) f.fundo(g, S, cx, chao, t, [boneco, outro]);
      ps.filter(p => p.z < 0).forEach(pinta); g.globalAlpha = 1;
      if (!f.sem && boneco.complete && boneco.naturalWidth) {
        const bh = S * 1.75, bw = bh * boneco.naturalWidth / boneco.naturalHeight, cai = f.tipo === "abate" ? Math.min(1, t / .35) : 0, nasce = f.nasce ? Math.max(0, Math.min(1, (t - f.nasce) / .25)) : f.tipo === "entrada" ? Math.min(1, t / .3) : 1, pula = f.tipo === "rastro" ? Math.abs(Math.sin(t * 9)) * S * .08 : 0;
        if (cai < 1 && nasce > 0) { g.save(); g.translate(cx + bx * S, chao - pula); g.scale(d < 0 ? -nasce : nasce, nasce); g.rotate(-cai * 1.4); g.globalAlpha = 1 - cai * .8; g.drawImage(boneco, -bw / 2, -bh + S * .08, bw, bh); g.restore(); }
      }
      ps.filter(p => p.z >= 0).forEach(pinta); g.globalAlpha = 1; laco = requestAnimationFrame(quadro);
    }
    return { toca() { cancelAnimationFrame(laco); vivo = true; t0 = null; ps = []; laco = requestAnimationFrame(quadro); }, para() { vivo = false; cancelAnimationFrame(laco); } };
  }
  /* sons aproximados: no jogo são os sons do próprio Minecraft */
  let ctx; const nota = (q, f, em, dura, tipo = "triangle", v = .25, fim = f) => { const o = q.createOscillator(), g = q.createGain(), t = q.currentTime + em; o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(fim, t + dura); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dura); o.connect(g).connect(q.destination); o.start(t); o.stop(t + dura + .05); };
  const SONS = {
    taca: q => [0, .2].forEach((e, i) => [2093, 3136, 4699].forEach((f, k) => nota(q, f * (1 + i * .06), e, .9 - k * .2, "sine", .12))),
    valsa: q => [[523, 0], [659, .28], [784, .5]].forEach(([f, e]) => { nota(q, f, e, .6); nota(q, f * 2, e, .35, "sine", .1); }),
    salva: q => [0, .55, 1.1].forEach(e => { nota(q, 130, e, .5, "sine", .6, 38); nota(q, 70, e, .28, "square", .08, 30); })
  };
  return { liga, nick(n) { nick = n; }, outroPano() { pano++; }, som(id) { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); SONS[id](ctx); }, FIGURAS: F, SONS };
})();

// Motor de animação: um boneco articulado em SVG, com vista lateral e frontal.
//
// Medidas em unidades do desenho (240 x 215), com o chão em y = 205. O boneco lateral olha para a direita.
// Ângulos em graus. Pernas e braços: 0 = para baixo, 90 = para a frente. Tronco (t): 0 = em pé, 90 = de bruços,
// -90 = de barriga para cima. Pé (fp): 0 = apoiado no chão, positivo = ponta para baixo.
// Membros aceitam um alvo (cinemática inversa) ou ângulos. O comprimento dos ossos nunca muda.
var ANIMACOES = (function () {
  'use strict';

  var CHAO = 205, TORN = 197; // altura do tornozelo com o pé no chão
  var O = { coxa: 38, canela: 37, tronco: 47, braco: 27, ante: 25, cabeca: 21 };
  var OMBRO = 18, QUADRIL = 9; // meia largura na vista frontal
  var RAD = Math.PI / 180;
  var EX = {};

  /* ---------- Contas ---------- */
  function v3(p) { return [p[0], p[1], p[2] || 0]; }
  function soma(a, b, k) { k = k === undefined ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, (a[2] || 0) + (b[2] || 0) * k]; }
  function dist(a, b) { var d = soma(b, a, -1); return Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]); }
  function dir(a) { return [Math.sin(a * RAD), Math.cos(a * RAD), 0]; }
  function gira(x, y, a) { var c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [x * c - y * s, x * s + y * c, 0]; }
  function lin(a, b, u) {
    if (typeof a === 'number') return a + (b - a) * u;
    return a.map(function (x, i) { return lin(x, b[i], u); });
  }
  // Passa pelas três poses: início, meio e fim.
  function quad(a, m, b, u) {
    if (typeof a === 'number') return a * (1 - u) * (1 - 2 * u) + m * 4 * u * (1 - u) + b * u * (2 * u - 1);
    return a.map(function (x, i) { return quad(x, m[i], b[i], u); });
  }
  // Dois ossos entre a origem e o alvo; o polo diz para que lado a junta dobra.
  var pior = 0;
  function ik(origem, alvo, l1, l2, polo) {
    origem = v3(origem); alvo = v3(alvo); polo = v3(polo);
    var d = dist(origem, alvo), max = l1 + l2 - .001, min = Math.abs(l1 - l2) + .001, u;
    if (d < .001) { alvo = soma(origem, [0, 1, 0], min); d = min; }
    u = soma(alvo, origem, -1).map(function (x) { return x / d; });
    var certo = Math.max(min, Math.min(max, d));
    pior = Math.max(pior, Math.abs(certo - d));
    if (certo !== d) { alvo = soma(origem, u, certo); d = certo; }
    var x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    var e = polo[0] * u[0] + polo[1] * u[1] + polo[2] * u[2];
    var p = soma(polo, u, -e), n = dist(p, [0, 0, 0]) || 1;
    return { meio: soma(soma(origem, u, x), p, h / n), fim: alvo };
  }

  /* ---------- Esqueleto lateral ---------- */
  function perna(q, p, n) {
    var k = function (c) { return p[c + n]; }, r, fp = k('fp');
    var alvo = k('pe');
    if (k('ponta')) alvo = soma(k('ponta'), gira(9, 4.5, fp || 0), -1); // gira sobre a ponta do pé
    if (alvo) r = ik(q, alvo, O.coxa, O.canela, k('jp') || [1, -.3]);
    else {
      var j = soma(q, dir(k('cx')), O.coxa);
      r = { meio: j, fim: soma(j, dir(k('cn')), O.canela) };
      if (fp === undefined) fp = -k('cn');
    }
    fp = fp || 0;
    return { q: q, j: r.meio, t: r.fim, calc: soma(r.fim, gira(-4, 4.5, fp)), dedo: soma(r.fim, gira(11, 4.5, fp)), fp: fp };
  }
  function braco(s, p, n) {
    var k = function (c) { return p[c + n]; }, alvo = k('m'), r;
    if (k('mr')) alvo = soma(soma(s.o, s.frente, k('mr')[0]), s.cima, k('mr')[1]); // preso ao tronco
    if (typeof alvo === 'function') alvo = alvo(s, p);
    if (alvo) r = ik(s.o, alvo, O.braco, O.ante, k('cp') || [-1, .3]);
    else {
      var c = soma(s.o, dir(k('br')), O.braco);
      r = { meio: c, fim: soma(c, dir(k('an')), O.ante) };
    }
    return { o: s.o, c: r.meio, m: r.fim };
  }
  function lateral(p) {
    var t2 = p.t2 === undefined ? p.t : p.t2, meio = O.tronco / 2;
    var d1 = [Math.sin(p.t * RAD), -Math.cos(p.t * RAD), 0], d2 =[Math.sin(t2 * RAD), -Math.cos(t2 * RAD), 0];
    var q = p.q ? v3(p.q) : soma(soma(v3(p.om), d2, -meio), d1, -meio); // raiz no quadril ou no ombro
    var s = { q: q, cintura: soma(q, d1, meio), cima: d2, frente: gira(1, 0, t2), frenteQ: gira(1, 0, p.t) };
    s.o = soma(s.cintura, d2, meio);
    var tc = t2 + (p.c || 0);
    s.pescoco = soma(s.o, d2, 6);
    s.cab = soma(s.pescoco, [Math.sin(tc * RAD), -Math.cos(tc * RAD), 0], O.cabeca - 6);
    s.p1 = perna(q, p, '');
    s.ang = p.cn; // ângulo da canela, para os rolos das máquinas
    if (p.pe2 || p.ponta2 || p.cx2 !== undefined) s.p2 = perna(q, p, '2');
    s.b1 = braco(s, p, '');
    if (p.m2 || p.mr2 || p.br2 !== undefined) s.b2 = braco(s, p, '2');
    return s;
  }

  /* ---------- Esqueleto frontal ----------
     Coordenadas: x = para o lado, a partir do centro; y = altura; z = na direção de quem olha. */
  function tela(p) { return [120 + p[0], p[1] + p[2] * .3]; }
  function frontal(p) {
    var o = [OMBRO, p.qy - O.tronco, 0], q = [QUADRIL, p.qy, 0], b, j;
    if (p.ab !== undefined) { // braço aberto para o lado, cotovelo quase fixo
      var c = soma(o, dir(p.ab), O.braco), an = p.ab - 7;
      b = { meio: c, fim: soma(c, dir(an), O.ante) };
    } else if (p.az !== undefined) { // braço na horizontal, girando para a frente
      var h = function (a, l, y) { var k = Math.sqrt(1 - y * y); return [Math.cos(a * RAD) * l * k, l * y, Math.sin(a * RAD) * l * k]; };
      var c2 = soma(o, h(p.az, O.braco, .16));
      b = { meio: c2, fim: soma(c2, h(p.az + 24, O.ante, .05)) };
    } else b = ik(o, p.m, O.braco, O.ante, p.cp || [.5, 1, 0]);
    if (p.coxaAb !== undefined) { // sentado, coxas na direção de quem olha
      var k = soma(q, [Math.sin(p.coxaAb * RAD), 0, Math.cos(p.coxaAb * RAD)], O.coxa);
      j = { meio: k, fim: soma(k, [0, 1, 0], O.canela) };
    } else j = ik(q, p.pe, O.coxa, O.canela, p.jp || [.1, 0, 1]);
    return { o: o, q: q, c: b.meio, m: b.fim, j: j.meio, t: j.fim, cab: [0, o[1] - 21, 0], alto: o[1] };
  }

  /* ---------- Traço ---------- */
  function n1(x) { return Math.round(x * 10) / 10; }
  function pts(l) { return 'M' + l.map(function (p) { return n1(p[0]) + ' ' + n1(p[1]); }).join('L'); }
  function traco(classe, l, w) { return '<path class="' + classe + '" stroke-width="' + w + '" d="' + pts(l) + '"/>'; }
  function osso(l, w, longe) { return traco('halo', l, w + 4) + traco('membro' + (longe ? ' longe' : ''), l, w); }
  function bola(classe, p, r) { return '<path class="' + classe + '" stroke-width="' + n1(r * 2) + '" d="M' + n1(p[0]) + ' ' + n1(p[1]) + 'h.01"/>'; }
  // Faixa muscular de um lado do osso. lado 1 = frente, -1 = trás.
  function faixa(a, b, lado, larg, desl, ini, fim) {
    var d = soma(b, a, -1), n = dist(a, b), f = [d[1] / n * lado * desl, -d[0] / n * lado * desl];
    return traco('ativo', [soma(soma(a, d, ini), f), soma(soma(a, d, fim), f)], larg);
  }

  function desenharPerna(l, longe, m) {
    var h = osso([l.calc, l.t, l.dedo], 5, longe) + osso([l.t, l.j], 10, longe) + osso([l.j, l.q], 14, longe) +
      traco('membro' + (longe ? ' longe' : ''), [l.t, l.j, l.q], 9) + traco('membro' + (longe ? ' longe' : ''), [l.calc, l.t, l.dedo], 6);
    if (longe) return h;
    if (m.quad) h += faixa(l.q, l.j, 1, 7, 3.6, .2, .88);
    if (m.post) h += faixa(l.q, l.j, -1, 7, 3.6, .2, .88);
    if (m.pant) h += faixa(l.j, l.t, -1, 6, 2.4, .16, .62);
    return h;
  }
  function desenharBraco(b, longe, m) {
    var h = osso([b.o, b.c], 10, longe) + osso([b.c, b.m], 8, longe) + traco('membro' + (longe ? ' longe' : ''), [b.o, b.c, b.m], 8);
    if (longe) return h;
    if (m.biceps) h += faixa(b.o, b.c, 1, 6, 2, .25, .85);
    if (m.triceps) h += faixa(b.o, b.c, -1, 6, 2, .25, .85);
    if (m.ombro) h += bola('ativo', b.o, 5.5);
    return h;
  }
  function desenharLateral(s, ex, p) {
    var m = ex.musc, resp = p.resp || 0;
    var tronco = osso([s.q, s.cintura, s.o], 17 + resp);
    if (m.costas) tronco += faixa(s.o, s.cintura, -1, 7, 5, .1, 1) + faixa(s.cintura, s.q, -1, 7, 5, 0, .5);
    if (m.peito) tronco += faixa(s.o, s.cintura, 1, 8, 5, .15, .85);
    if (m.core) tronco += faixa(s.o, s.cintura, 1, 7, 5, .75, 1) + faixa(s.cintura, s.q, 1, 7, 5, 0, .8);
    var cabeca = traco('membro', [s.o, s.pescoco, s.cab], 8) + bola('halo', s.cab, 12) + bola('membro', s.cab, 10);
    var h = (ex.fundo ? ex.fundo(s, p) : '') + (s.b2 ? desenharBraco(s.b2, true, m) : '') + (s.p2 ? desenharPerna(s.p2, true, m) : '') +
      (ex.meio ? ex.meio(s, p) : '') + cabeca + tronco + desenharPerna(s.p1, false, m);
    if (m.glut) h += bola('ativo', soma(s.q, s.frenteQ, -3.5), 6);
    return h + (ex.antesBraco ? ex.antesBraco(s, p) : '') + desenharBraco(s.b1, false, m) + (ex.frente ? ex.frente(s, p) : '');
  }
  function espelho(p) { return [-p[0], p[1], p[2]]; }
  function desenharFrontal(s, ex, p) {
    var m = ex.musc, h = ex.fundo ? ex.fundo(s, p) : '';
    var L = function (l, k) { return l.map(function (a) { return tela(k < 0 ? espelho(a) : a); }); };
    var ps = '', bs = '';
    [1, -1].forEach(function (k) {
      var pe = soma(s.t, [3, 5, 10]);
      ps += osso(L([s.t, pe], k), 8) + osso(L([s.j, s.t], k), 10) + osso(L([s.q, s.j], k), 14) + traco('membro', L([s.q, s.j, s.t], k), 9);
      if (m.quad) ps += traco('ativo', L([lin(s.q, s.j, .25), lin(s.q, s.j, .85)], k), 7);
      bs += osso(L([s.o, s.c], k), 10) + osso(L([s.c, s.m], k), 8) + traco('membro', L([s.o, s.c, s.m], k), 8);
      if (m.biceps || m.triceps) bs += traco('ativo', L([lin(s.o, s.c, .3), lin(s.o, s.c, .85)], k), 5.5);
      if (m.ombro) bs += bola('ativo', tela(k < 0 ? espelho(s.o) : s.o), 6);
    });
    var o = L([s.o], 1)[0], q = L([s.q], 1)[0], cx = 120, a = o[1], b = q[1];
    var d = 'M' + n1(cx - 13) + ' ' + n1(a + 4) + 'H' + n1(cx + 13) + 'L' + n1(cx + 7) + ' ' + n1(b - 2) + 'H' + n1(cx - 7) + 'Z';
    var tronco = '<path class="halo" stroke-width="20" d="' + d + '"/><path class="membro" style="fill:var(--corpo)" stroke-width="15" d="' + d + '"/>';
    [1, -1].forEach(function (k) {
      if (m.costas) tronco += traco('ativo', [[cx + 14 * k, a + 12], [cx + 9 * k, a + 32]], 7);
      if (m.peito) tronco += traco('ativo', [[cx + 5 * k, a + 11], [cx + 13 * k, a + 9]], 9);
      if (m.glutMedio) ps += bola('ativo', [cx + 12 * k, b - 3], 6);
    });
    var cab = tela(s.cab), cabeca = traco('membro', [[cx, a], [cx, a - 10]], 9) + bola('halo', cab, 12) + bola('membro', cab, 10);
    if (ex.pernasAtras) h += ps + tronco + cabeca; else h += tronco + cabeca + ps;
    return h + (ex.antesBraco ? ex.antesBraco(s, p) : '') + bs + (ex.frente ? ex.frente(s, p) : '');
  }

  /* ---------- Equipamentos ---------- */
  function linha(l, c) { return '<path class="' + (c || 'eq') + '" d="' + pts(l) + '"/>'; }
  function circ(p, r, c) { return '<circle class="' + (c || 'eq') + '" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="' + r + '"/>'; }
  function chao(x1, x2) { return linha([[x1 || 24, CHAO], [x2 || 216, CHAO]]); }
  function anilha(p, r) { return circ(p, r || 16) + circ(p, 3.5, 'eq-cheio'); }
  function halter(p) { return circ(p, 7) + circ(p, 3, 'eq-cheio'); }
  function halterFrente(x, y) { return linha([[x - 9, y], [x + 9, y]]) + linha([[x - 10, y - 5], [x - 10, y + 5]], 'eq-grosso') + linha([[x + 10, y - 5], [x + 10, y + 5]], 'eq-grosso'); }
  function roldana(p) { return circ(p, 6) + circ(p, 2, 'eq-cheio'); }
  function estofado(a, b) { return linha([a, b], 'eq-grosso'); }
  // Braço esticado até a vertical x (barra rente ao corpo).
  function maoReta(x) {
    return function (s) { var dx = s.o[0] - x, r = 51; return [x, s.o[1] + Math.sqrt(r * r - dx * dx)]; };
  }
  function pendurada(s) { return [s.o[0] + 2, s.o[1] + 50.5]; }

  /* ---------- Exercícios ----------
     a = pose inicial, m = pose do meio (opcional), b = pose final; esforco diz qual dos trechos dura 1 s. */
  EX['agachamento'] = {
    musc: { quad: 1, glut: 1 }, esforco: 'volta',
    a: { q: [112, 123], t: 4, pe: [112, TORN], mr: [-7, -1], cp: [-.6, 1] },
    b: { q: [91, 163], t: 37, c: -22, pe: [112, TORN], mr: [-7, -1], cp: [-.9, .6] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m); }
  };
  EX['supino-reto'] = {
    musc: { peito: 1, triceps: 1 }, esforco: 'volta',
    a: { q: [122, 150], t: -90, pe: [161, TORN], jp: [1, -1], m: [77, 99.5], cp: [.5, .6] },
    b: { q: [122, 150], t: -90, pe: [161, TORN], jp: [1, -1], m: [93, 135], cp: [.5, 1] },
    fundo: function () {
      return chao() + estofado([46, 163], [132, 163]) + linha([[60, 166], [60, CHAO]]) + linha([[120, 166], [120, CHAO]]) +
        linha([[44, CHAO], [44, 92], [50, 92]]);
    },
    frente: function (s) { return anilha(s.b1.m); }
  };
  EX['puxada-frente'] = {
    vista: 'frontal', musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { qy: 148, coxaAb: 14, m: [42, 57, 6], cp: [.6, 1, 0] },
    b: { qy: 148, coxaAb: 14, m: [42, 102, 12], cp: [.05, 1, 0] },
    fundo: function (s) {
      var y = tela(s.m)[1];
      return chao() + linha([[120, 8], [120, y]]) + roldana([120, 8]) + linha([[84, 160], [156, 160]], 'eq-grosso') + linha([[120, 162], [120, CHAO]]);
    },
    antesBraco: function (s) { var y = tela(s.j)[1] - 11; return linha([[88, y], [152, y]], 'eq-grosso'); },
    frente: function (s) { var y = tela(s.m)[1]; return linha([[62, y + 6], [70, y], [170, y], [178, y + 6]]); }
  };
  EX['terra-romeno'] = {
    musc: { post: 1, glut: 1 }, esforco: 'volta',
    a: { q: [113, 123], t: 2, pe: [115, TORN], m: maoReta(122), cp: [-1, .1] },
    b: { q: [88, 131], t: 76, c: -14, pe: [115, TORN], m: maoReta(122), cp: [-1, .1] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m); }
  };

  // Pernas
  EX['agachamento-frontal'] = {
    musc: { quad: 1, core: 1 }, esforco: 'volta',
    a: { q: [112, 123], t: 2, pe: [112, TORN], mr: [5, 8], cp: [1, .4] },
    b: { q: [94, 164], t: 16, c: -8, pe: [112, TORN], mr: [5, 8], cp: [1, .4] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m); }
  };
  function legPress(dx, dy, musc) {
    return {
      musc: musc, esforco: 'volta',
      a: { q: [78, 170], t: -50, c: 12, pe: [130 + dx, 117 + dy], fp: -135, jp: [-1, -1], m: [74, 178], cp: [-1, .6] },
      b: { q: [78, 170], t: -50, c: 12, pe: [111 + dx, 137 + dy], fp: -135, jp: [-1, -1], m: [74, 178], cp: [-1, .6] },
      fundo: function (s) {
        var p = soma([s.p1.t[0] - dx, s.p1.t[1] - dy, 0], gira(0, 9, -135));
        return chao() + linha([[96, 190], [192, 94]]) + linha([[192, 94], [192, CHAO]]) +
          estofado(soma(p, [-24, -24]), soma(p, [13, 13])) + anilha(soma(p, [9, -9]), 13);
      },
      meio: function () { return estofado([28, 142], [72, 186]) + estofado([72, 186], [94, 184]) + linha([[60, 178], [60, CHAO]]) + linha([[84, 188], [84, CHAO]]); }
    };
  }
  EX['leg-press'] = legPress(2, 2, { quad: 1, glut: 1 });
  EX['leg-press-alto'] = legPress(-10, -8, { post: 1, glut: 1 });
  EX['mesa-flexora'] = {
    musc: { post: 1 }, esforco: 'ida',
    a: { q: [122, 146], t: 90, c: -8, cx: -90, cn: -88, m: [184, 164], cp: [.2, 1] },
    b: { q: [122, 146], t: 90, c: -8, cx: -90, cn: -205, m: [184, 164], cp: [.2, 1] },
    fundo: function () {
      return chao() + estofado([92, 159], [186, 159]) + linha([[106, 162], [106, CHAO]]) + linha([[174, 162], [174, CHAO]]) + linha([[84, 146], [84, CHAO]]);
    },
    frente: function (s) {
      var d = dir(s.ang), rolo = soma(soma(s.p1.t, d, -6), [-d[1], d[0], 0], 10);
      return linha([s.p1.j, rolo]) + circ(rolo, 5, 'eq-cheio');
    }
  };
  EX['cadeira-flexora'] = {
    musc: { post: 1 }, esforco: 'ida', mini: .6,
    a: { q: [92, 142], t: -12, c: 10, cx: 90, cn: 78, m: [102, 142.5], cp: [-1, .4] },
    b: { q: [92, 142], t: -12, c: 10, cx: 90, cn: -28, m: [102, 142.5], cp: [-1, .4] },
    fundo: cadeira,
    antesBraco: function () { return estofado([112, 130], [126, 130]) + linha([[119, 130], [119, 118]]); },
    frente: function (s) {
      var d = dir(s.ang), rolo = soma(soma(s.p1.t, d, -4), [-d[1], d[0], 0], 10);
      return linha([s.p1.j, rolo]) + circ(rolo, 5, 'eq-cheio');
    }
  };
  function cadeira() {
    return chao() + estofado([88, 154], [122, 154]) + estofado([76, 144], [63, 86]) + linha([[80, 157], [80, CHAO]]) + linha([[112, 157], [112, CHAO]]) + linha([[80, 157], [74, 144]]);
  }
  EX['cadeira-extensora'] = {
    musc: { quad: 1 }, esforco: 'ida',
    a: { q: [92, 142], t: -12, c: 10, cx: 90, cn: -4, m: [102, 142.5], cp: [-1, .4] },
    b: { q: [92, 142], t: -12, c: 10, cx: 90, cn: 84, m: [102, 142.5], cp: [-1, .4] },
    fundo: cadeira,
    frente: function (s) {
      var d = dir(s.ang), rolo = soma(soma(s.p1.t, d, -6), [d[1], -d[0], 0], 10);
      return linha([s.p1.j, rolo]) + circ(rolo, 5, 'eq-cheio');
    }
  };
  EX['panturrilha-em-pe'] = {
    musc: { pant: 1 }, esforco: 'ida',
    a: { ponta: [116, 185.5], fp: -20, t: 0, mr: [17, 4], cp: [.2, 1] },
    b: { ponta: [116, 185.5], fp: 42, t: 0, mr: [17, 4], cp: [.2, 1] },
    ajuste: function (p) { var t = soma(p.ponta, gira(9, 4.5, p.fp), -1); p.q = [t[0] + 1, t[1] - 74.8]; },
    fundo: function (s) {
      var y = s.o[1];
      return chao() + linha([[112, 189], [140, 189], [140, CHAO]]) + linha([[112, 189], [112, CHAO]]) + linha([[158, 24], [158, CHAO]]) +
        linha([[158, y + 4], [s.b1.m[0], y + 4]]) + linha([[158, y - 12], [s.o[0], y - 12]]);
    },
    frente: function (s) { return estofado([s.o[0] - 7, s.o[1] - 10], [s.o[0] + 7, s.o[1] - 10]); }
  };
  EX['panturrilha-sentado'] = {
    musc: { pant: 1 }, esforco: 'ida',
    a: { q: [88, 154], t: 2, ponta: [138, 194], fp: -18, jp: [1, -1], m: maoNoApoio, cp: [-.6, 1] },
    b: { q: [88, 154], t: 2, ponta: [138, 194], fp: 32, jp: [1, -1], m: maoNoApoio, cp: [-.6, 1] },
    fundo: function (s) {
      return chao() + estofado([72, 166], [104, 166]) + linha([[88, 169], [88, CHAO]]) + linha([[132, 197.5], [154, 197.5], [154, CHAO]]) +
        linha([[178, CHAO], [178, 140], soma(s.p1.j, [-2, -13])]) + anilha([166, lin(140, s.p1.j[1] - 13, .28)], 14);
    },
    frente: function (s) { var j = s.p1.j; return estofado(soma(j, [-14, -12]), soma(j, [2, -12])); }
  };
  function maoNoApoio(s) { return [s.p1.j[0] - 8, s.p1.j[1] - 18]; }
  EX['bulgaro'] = {
    musc: { quad: 1, glut: 1 }, esforco: 'volta',
    a: { q: [122, 126], t: 6, pe: [138, TORN], jp: [1, -.3], pe2: [66, 153], jp2: [.6, 1], fp2: 165, m: pendurada, m2: pendurada },
    b: { q: [105, 161], t: 14, pe: [138, TORN], jp: [1, -.5], pe2: [66, 153], jp2: [.3, 1], fp2: 165, m: pendurada, m2: pendurada },
    fundo: function () { return chao() + estofado([34, 164], [80, 164]) + linha([[42, 167], [42, CHAO]]) + linha([[72, 167], [72, CHAO]]); },
    frente: function (s) { return halterFrente(s.b1.m[0], s.b1.m[1]); }
  };
  EX['passada'] = {
    musc: { quad: 1, glut: 1 }, duracao: 7, mini: .2, fim: .2,
    ciclo: function (u) {
      var passo = 75, metade = u < .5, s = (metade ? u : u - .5) * 2;
      var sv = function (x) { x = Math.max(0, Math.min(1, x)); return (1 - Math.cos(Math.PI * x)) / 2; };
      var av = sv(s / .3), desce = sv((s - .08) / .32), sobe = sv((s - .5) / .3), traz = sv((s - .55) / .35);
      var qx = 38 * desce + (passo - 38) * sobe, qy = 123.5 + 34.5 * (desce - sobe);
      var cam = 82 - 38 * desce - (passo - 38) * sobe; // o boneco fica parado e o chão corre
      var frente = { pe: [cam + passo * av + 0, TORN - 14 * Math.sin(Math.PI * av)], jp: [1, -.4], fp: 0 };
      var fp = 55 * desce * (1 - traz);
      var tras = { ponta: [cam + 9 + passo * traz, 201.5 - 16 * Math.sin(Math.PI * traz)], fp: fp, jp: [1, .3] };
      var p = { q: [cam + qx + 1, qy], t: 4 + 4 * (desce - sobe), m: pendurada, m2: pendurada, pista: cam + (metade ? 0 : passo) };
      var perto = metade ? frente : tras, longe = metade ? tras : frente, k;
      for (k in perto) p[k] = perto[k];
      for (k in longe) p[k + '2'] = longe[k];
      return p;
    },
    fundo: function (s, p) { return pista(-p.pista, 37.5, true); },
    frente: function (s) { return halterFrente(s.b1.m[0], s.b1.m[1]); }
  };
  EX['elevacao-pelvica'] = {
    musc: { glut: 1, post: 1 }, esforco: 'ida',
    a: { om: [70, 156], t: -56, c: 22, pe: [156, TORN], jp: [.4, -1], m: barraNoQuadril, cp: [0, 1] },
    b: { om: [70, 156], t: -92, c: 26, pe: [156, TORN], jp: [.4, -1], m: barraNoQuadril, cp: [0, 1] },
    fundo: function () { return chao() + estofado([38, 168], [80, 168]) + linha([[46, 171], [46, CHAO]]) + linha([[72, 171], [72, CHAO]]); },
    frente: function (s) { return anilha(s.b1.m); }
  };
  function barraNoQuadril(s) { return soma(s.q, s.frenteQ, 13); }
  EX['gluteo-polia'] = {
    musc: { glut: 1, post: 1 }, esforco: 'ida',
    a: { q: [112, 123], t: 12, pe2: [113, TORN], cx: 24, cn: 2, m: [152, 100], cp: [.1, 1] },
    b: { q: [112, 123], t: 16, pe2: [113, TORN], cx: -30, cn: -42, m: [152, 100], cp: [.1, 1] },
    fundo: function (s) {
      return chao() + linha([[178, 20], [178, CHAO]]) + linha([[178, 100], [152, 100]]) + roldana([178, 190]) + linha([[178, 190], s.p1.t]);
    },
    frente: function (s) { var t = s.p1.t; return linha([soma(t, [-6, -2]), soma(t, [6, -4])], 'eq-grosso'); }
  };
  EX['subida-banco'] = {
    musc: { quad: 1, glut: 1 }, esforco: 'ida',
    a: { q: [104, 126], t: 16, pe: [140, 157], jp: [1, -.8], pe2: [88, TORN], fp2: 0, jp2: [1, -.2], m: pendurada, m2: pendurada },
    m: { q: [126, 108], t: 20, pe2: [98, 168], fp2: 25 },
    b: { q: [139, 83.5], t: 2, pe: [140, 157], jp: [1, -.3], pe2: [134, 157], fp2: 0, jp2: [1, -.2], m: pendurada, m2: pendurada },
    fundo: function () { return chao() + estofado([122, 168], [176, 168]) + linha([[128, 171], [128, CHAO]]) + linha([[170, 171], [170, CHAO]]); },
    frente: function (s) { return halterFrente(s.b1.m[0], s.b1.m[1]); }
  };
  EX['terra'] = {
    musc: { post: 1, glut: 1, costas: 1 }, esforco: 'ida', mini: 0,
    a: { q: [84, 157], t: 58, c: -18, pe: [112, TORN], jp: [1, -.3], m: maoReta(124), cp: [-1, .1] },
    m: { q: [87, 136], t: 55, c: -14 },
    b: { q: [112, 123], t: 0, c: 0, pe: [112, TORN], jp: [1, -.3], m: maoReta(124), cp: [-1, .1] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m, 21); }
  };
  EX['abdutora'] = {
    vista: 'frontal', musc: { glutMedio: 1 }, esforco: 'ida',
    a: { qy: 146, coxaAb: 2, m: [30, 146, 6], cp: [1, .1, 0] },
    b: { qy: 146, coxaAb: 42, m: [30, 146, 6], cp: [1, .1, 0] },
    fundo: function () {
      return chao() + linha([[100, 84], [140, 84], [142, 150], [98, 150], [100, 84]]) + linha([[90, 158], [150, 158]], 'eq-grosso') + linha([[120, 160], [120, CHAO]]);
    },
    frente: function (s) {
      var j = tela(s.j), x = j[0] - 120 + 10, y = j[1];
      return linha([[120 + x, y - 9], [120 + x, y + 11]], 'eq-grosso') + linha([[120 - x, y - 9], [120 - x, y + 11]], 'eq-grosso');
    }
  };

  // Abdômen
  function prancha(comCarga) {
    return {
      musc: { core: 1 }, fixo: true, mini: 0,
      a: { om: [170, 174], t: 81, c: -4, cx: -81, cn: -81, m: [195, 201], cp: [-1, 1] },
      b: { om: [170, 174], t: 81, c: -4, cx: -81, cn: -81, m: [195, 201], cp: [-1, 1] },
      fundo: function (s, p) {
        var seg = Math.floor(p.tempo);
        return seg < 0 ? chao() : chao() + '<text class="eq-texto" x="120" y="112">0:' + (seg % 60 < 10 ? '0' : '') + seg % 60 + '</text>';
      },
      frente: comCarga ? function (s) {
        var c = soma(s.cintura, s.frenteQ, -13), d = soma(s.o, s.q, -1), n = dist(s.o, s.q);
        return estofado(soma(c, d, -17 / n), soma(c, d, 17 / n)) + linha([soma(c, s.frenteQ, -5), c], 'eq-grosso');
      } : null
    };
  }
  EX['prancha'] = prancha(false);
  EX['prancha-carga'] = prancha(true);
  EX['abdominal-polia'] = {
    musc: { core: 1 }, esforco: 'ida',
    a: { q: [92, 163], t: 6, t2: 14, c: 6, pe: [66, 198], fp: 180, jp: [1, .3], mr: [13, 17], cp: [1, -.5] },
    b: { q: [86, 166], t: 48, t2: 112, c: 22, pe: [66, 198], fp: 180, jp: [1, .3], mr: [13, 17], cp: [1, -.5] },
    fundo: function (s) { return chao() + linha([[190, 14], [190, CHAO]]) + roldana([182, 22]) + linha([[182, 28], s.b1.m]); },
    frente: function (s) { return circ(s.b1.m, 4, 'eq-cheio'); }
  };
  EX['elevacao-pernas'] = {
    musc: { core: 1 }, esforco: 'ida',
    a: { q: [112, 114], t: 0, cx: 4, cn: -6, fp: 28, m: [113, 16], cp: [1, 0] },
    b: { q: [112, 114], t: -8, t2: -2, cx: 100, cn: -4, fp: 20, m: [113, 16], cp: [1, 0] },
    fundo: function () { return chao() + linha([[70, CHAO], [70, 16], [122, 16]]); },
    frente: function (s) { return circ(s.b1.m, 4, 'eq-cheio'); }
  };

  // Peito e ombros
  function supino(cfg) {
    return {
      musc: cfg.musc, esforco: 'volta',
      a: { q: cfg.q, t: cfg.t, c: 4, pe: [162, TORN], jp: [1, -1], m: cfg.alto, cp: [.5, .6] },
      b: { q: cfg.q, t: cfg.t, c: 4, pe: [162, TORN], jp: [1, -1], m: cfg.baixo, cp: [.5, 1] },
      fundo: cfg.fundo,
      frente: function (s) { return cfg.halter ? halter(s.b1.m) : anilha(s.b1.m); }
    };
  }
  EX['supino-halteres'] = supino({
    musc: { peito: 1, triceps: 1 }, q: [122, 150], t: -90, alto: [77, 99.5], baixo: [88, 139], halter: true,
    fundo: function () { return chao() + estofado([46, 163], [132, 163]) + linha([[60, 166], [60, CHAO]]) + linha([[120, 166], [120, CHAO]]); }
  });
  function bancoInclinado(suporte) {
    return function () {
      return chao() + estofado([106, 174], [46, 139]) + estofado([108, 174], [134, 174]) + linha([[120, 177], [120, CHAO]]) + linha([[68, 154], [68, CHAO]]) +
        (suporte ? linha([[40, CHAO], [40, 74], [46, 74]]) : '');
    };
  }
  EX['supino-inclinado-halteres'] = supino({
    musc: { peito: 1, ombro: 1 }, q: [116, 162], t: -60, alto: [78, 88], baixo: [87, 133], halter: true, fundo: bancoInclinado(false)
  });
  EX['supino-inclinado-barra'] = supino({
    musc: { peito: 1, ombro: 1 }, q: [116, 162], t: -60, alto: [78, 88], baixo: [89, 127], halter: false, fundo: bancoInclinado(true)
  });
  EX['flexao'] = {
    musc: { peito: 1, triceps: 1, core: 1 }, esforco: 'volta',
    a: { fi: 21.5, m: [164, 200], cp: [-1, -.2] },
    b: { fi: 4.5, m: [164, 200], cp: [-1, -.5] },
    ajuste: function (p) { // corpo reto girando sobre a ponta dos pés
      var c = Math.cos(p.fi * RAD), s = Math.sin(p.fi * RAD), t = [46, 193];
      p.om = [t[0] + 121.9 * c, t[1] - 121.9 * s]; p.t = 90 - p.fi; p.c = -8;
      p.pe = t; p.fp = 82; p.jp = [.2, 1];
    },
    fundo: function () { return chao(); }
  };
  EX['crucifixo-polia'] = {
    vista: 'frontal', musc: { peito: 1 }, esforco: 'ida', mini: .35,
    a: { qy: 124, pe: [14, TORN, 0], az: 4 },
    b: { qy: 124, pe: [14, TORN, 0], az: 101 },
    fundo: function () { return chao(14, 226) + linha([[18, CHAO], [18, 40]]) + linha([[222, CHAO], [222, 40]]) + roldana([18, 62]) + roldana([222, 62]); },
    antesBraco: function (s) { var m = tela(s.m), x = m[0] - 120; return linha([[222, 62], [120 + x, m[1]]]) + linha([[18, 62], [120 - x, m[1]]]); },
    frente: function (s) { var m = tela(s.m), x = m[0] - 120; return circ([120 + x, m[1]], 4.5, 'eq-cheio') + circ([120 - x, m[1]], 4.5, 'eq-cheio'); }
  };
  EX['desenvolvimento-halteres'] = {
    vista: 'frontal', musc: { ombro: 1, triceps: 1 }, esforco: 'ida',
    a: { qy: 148, coxaAb: 16, m: [38, 82, 4], cp: [.7, 1, 0] },
    b: { qy: 148, coxaAb: 16, m: [20, 50.5, 2], cp: [1, .2, 0] },
    fundo: function () { return chao() + linha([[102, 92], [138, 92], [138, 152], [102, 152], [102, 92]]) + linha([[88, 160], [152, 160]], 'eq-grosso') + linha([[120, 162], [120, CHAO]]); },
    frente: function (s) { var m = tela(s.m), x = m[0] - 120; return halterFrente(120 + x, m[1]) + halterFrente(120 - x, m[1]); }
  };
  EX['desenvolvimento-barra'] = {
    musc: { ombro: 1, triceps: 1 }, esforco: 'ida',
    a: { q: [112, 122.5], t: -3, pe: [112, TORN], mr: [12, -2], cp: [.5, 1] },
    m: { mr: [17, 26] },
    b: { q: [112, 122.5], t: 0, pe: [112, TORN], mr: [2, 51], cp: [1, .2] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m); }
  };
  EX['elevacao-lateral'] = {
    vista: 'frontal', musc: { ombro: 1 }, esforco: 'ida',
    a: { qy: 123, pe: [11, TORN, 0], ab: 12 },
    b: { qy: 123, pe: [11, TORN, 0], ab: 92 },
    fundo: function () { return chao(); },
    frente: function (s) { var m = tela(s.m), x = m[0] - 120; return halter([120 + x, m[1]]) + halter([120 - x, m[1]]); }
  };

  // Costas
  EX['remada-baixa'] = {
    musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { q: [76, 166], t: 10, pe: [143, 172], fp: -84, jp: [.2, -1], m: [132, 128], cp: [-.4, 1] },
    b: { q: [76, 166], t: -5, pe: [143, 172], fp: -84, jp: [.2, -1], m: [95, 143], cp: [-1, .3] },
    fundo: function (s) {
      return chao() + estofado([56, 179], [112, 179]) + linha([[66, 182], [66, CHAO]]) + linha([[104, 182], [104, CHAO]]) + estofado([152, 152], [152, 184]) +
        linha([[152, 184], [152, CHAO]]) + linha([[196, 60], [196, CHAO]]) + roldana([190, 140]) + linha([[184, 140], s.b1.m]);
    },
    frente: function (s) { return linha([soma(s.b1.m, [0, -7]), soma(s.b1.m, [0, 7])], 'eq-grosso'); }
  };
  EX['remada-apoio'] = {
    musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { q: [84, 132], t: 52, c: -14, ponta: [49, 201.5], fp: 28, m: [123, 153], cp: [-1, 0] },
    b: { q: [84, 132], t: 52, c: -14, ponta: [49, 201.5], fp: 28, m: [113, 128], cp: [-1, -.7] },
    fundo: function () { return chao() + estofado([88, 151], [137, 113]) + linha([[112, 135], [112, CHAO]]) + linha([[84, CHAO], [140, CHAO]], 'eq-grosso'); },
    frente: function (s) { return halterFrente(s.b1.m[0], s.b1.m[1]); }
  };
  EX['remada-curvada'] = {
    musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { q: [90, 134], t: 62, c: -16, pe: [112, TORN], m: [132, 162], cp: [-1, 0] },
    b: { q: [90, 134], t: 62, c: -16, pe: [112, TORN], m: [113, 139], cp: [-1, -.8] },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m); }
  };
  EX['remada-unilateral'] = {
    musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { q: [92, 133], t: 80, c: -8, pe: [80, TORN], jp: [1, 0], pe2: [58, 169], fp2: 180, jp2: [1, .6], m: [137, 175], cp: [-1, 0], m2: [146, 172], cp2: [-1, 0] },
    b: { q: [92, 133], t: 80, c: -8, pe: [80, TORN], jp: [1, 0], pe2: [58, 169], fp2: 180, jp2: [1, .6], m: [108, 146], cp: [-.6, -1], m2: [146, 172], cp2: [-1, 0] },
    fundo: function () { return chao() + estofado([40, 179], [172, 179]) + linha([[54, 182], [54, CHAO]]) + linha([[158, 182], [158, CHAO]]); },
    frente: function (s) { return halterFrente(s.b1.m[0], s.b1.m[1]); }
  };
  EX['puxada-neutra'] = {
    vista: 'frontal', musc: { costas: 1, biceps: 1 }, esforco: 'ida',
    a: { qy: 148, coxaAb: 14, m: [9, 51.5, 6], cp: [1, .3, .2] },
    b: { qy: 148, coxaAb: 14, m: [9, 106, 14], cp: [.8, 1, 0] },
    fundo: EX['puxada-frente'].fundo, antesBraco: EX['puxada-frente'].antesBraco,
    frente: function (s) {
      var y = tela(s.m)[1];
      return linha([[111, y], [120, y - 12], [129, y]]) + linha([[111, y - 5], [111, y + 6]], 'eq-grosso') + linha([[129, y - 5], [129, y + 6]], 'eq-grosso');
    }
  };
  function naBarra(apoio) {
    var py = apoio ? 35 : 56, pz = apoio ? -36 : -32;
    return {
      vista: 'frontal', musc: { costas: 1, biceps: 1 }, esforco: 'ida', pernasAtras: true,
      a: { qy: 126, pe: [9, 126 + py, pz], jp: [0, .3, 1], m: [36, 31, 0], cp: [.6, 1, 0] },
      b: { qy: 85, pe: [9, 85 + py, pz], jp: [0, .3, 1], m: [36, 31, 0], cp: [.2, 1, 0] },
      fundo: function (s) {
        var h = chao() + linha([[46, CHAO], [46, 31], [194, 31], [194, CHAO]]);
        if (apoio) { var y = tela(s.j)[1] + 9; h += estofado([92, y], [148, y]) + linha([[148, y], [194, y]]); }
        return h;
      },
      frente: function () { return linha([[76, 31], [164, 31]]); }
    };
  }
  EX['barra-fixa'] = naBarra(false);
  EX['graviton'] = naBarra(true);

  // Braços
  EX['rosca'] = {
    musc: { biceps: 1 }, esforco: 'ida', mini: .7,
    a: { q: [112, 122.4], t: 0, pe: [112, TORN], br: 2, an: 8 },
    b: { q: [112, 122.4], t: 0, pe: [112, TORN], br: 6, an: 142 },
    fundo: function () { return chao(); },
    frente: function (s) { return anilha(s.b1.m, 11); }
  };
  EX['triceps'] = {
    musc: { triceps: 1 }, esforco: 'ida', mini: .5,
    a: { q: [108, 122.6], t: 6, pe: [110, TORN], br: 2, an: 92 },
    b: { q: [108, 122.6], t: 6, pe: [110, TORN], br: 2, an: 6 },
    fundo: function (s) { return chao() + linha([[176, 10], [176, CHAO]]) + linha([[176, 14], [150, 14]]) + roldana([150, 20]) + linha([[150, 26], s.b1.m]); },
    frente: function (s) { var m = s.b1.m; return circ(m, 4.5, 'eq-cheio'); }
  };

  // Corrida e caminhada: o pé de apoio anda junto com o chão.
  function pista(desloc, vao, marcas) {
    var h = chao(14, 226), x = ((-desloc % vao) + vao) % vao;
    for (; x < 212; x += vao) h += linha([[14 + x, CHAO + 5], [14 + x + (marcas ? 6 : 12), CHAO + 5]]);
    return h;
  }
  function ciclo(c) {
    function pe(f, cx) {
      if (f < c.apoio) {
        var s = f / c.apoio;
        return { ponta: [cx + c.A - 2 * c.A * s + 9, 201.5], fp: c.giro * Math.pow(Math.max(0, (s - .55) / .45), 1.5) };
      }
      var v = (f - c.apoio) / (1 - c.apoio), sv = (1 - Math.cos(Math.PI * v)) / 2;
      return { ponta: [cx - c.A + 2 * c.A * sv + 9, 201.5 - c.alto * Math.sin(Math.PI * v)], fp: c.giro * (1 - sv) + c.chute * Math.sin(Math.PI * v) * (1 - v) };
    }
    return {
      musc: { quad: 1, pant: 1 }, duracao: c.duracao, mini: c.mini, fim: c.fim,
      ciclo: function (u) {
        var cx = 114, a = pe(u, cx), b = pe((u + .5) % 1, cx), w = Math.cos(2 * Math.PI * u);
        return {
          q: [cx, c.quadril - c.salto * Math.cos(4 * Math.PI * (u - c.apoio / 2 - .25))], t: c.inclina, ponta: a.ponta, fp: a.fp, ponta2: b.ponta, fp2: b.fp,
          jp: [1, -.2], jp2: [1, -.2], br: -c.braco * w, an: -c.braco * w + c.cotovelo, br2: c.braco * w, an2: c.braco * w + c.cotovelo,
          pista: u * 2 * c.A / c.apoio
        };
      },
      fundo: function (s, p) { return pista(p.pista, 2 * c.A / c.apoio / 4); }
    };
  }
  EX['corrida'] = ciclo({ A: 24, apoio: .36, giro: 45, alto: 22, chute: 75, duracao: .74, quadril: 128, salto: 2, inclina: 9, braco: 38, cotovelo: 88, mini: .92, fim: .5 });
  EX['caminhada'] = ciclo({ A: 20, apoio: .6, giro: 30, alto: 5, chute: 12, duracao: 1.15, quadril: 126.5, salto: 1, inclina: 2, braco: 22, cotovelo: 16, mini: .02, fim: .3 });

  /* ---------- Reprodução ---------- */
  function poseEm(ex, u) {
    if (ex.ciclo) return ex.ciclo(u);
    var p = {}, k;
    for (k in ex.b) {
      var a = ex.a[k] === undefined ? (typeof ex.b[k] === 'number' ? 0 : ex.b[k]) : ex.a[k], b = ex.b[k];
      if (typeof b === 'function') p[k] = b;
      else if (ex.m && ex.m[k] !== undefined) p[k] = quad(a, ex.m[k], b, u);
      else p[k] = lin(a, b, u);
    }
    if (ex.ajuste) ex.ajuste(p, u);
    return p;
  }
  function quadro(ex, u, tempo) {
    var p = poseEm(ex, u);
    p.tempo = tempo || 0;
    if (ex.fixo) p.resp = Math.sin(p.tempo * 1.6) * .9;
    return ex.vista === 'frontal' ? desenharFrontal(frontal(p), ex, p) : desenharLateral(lateral(p), ex, p);
  }
  function svg(conteudo, caixa) {
    return '<svg viewBox="' + (caixa || '10 0 220 215') + '" aria-hidden="true" focusable="false">' + conteudo + '</svg>';
  }
  function miniatura(id) {
    var ex = EX[id];
    if (!ex) return '';
    // Enquadra o boneco, para a miniatura ficar legível.
    var h = quadro(ex, ex.mini === undefined ? 1 : ex.mini, -1), x = [], y = [];
    (h.match(/class="(membro|eq-grosso)[^>]*/g) || []).forEach(function (t) {
      (t.match(/-?[\d.]+ -?[\d.]+(?=[MLHh"])/g) || []).forEach(function (c) { c = c.split(' '); x.push(+c[0]); y.push(+c[1]); });
    });
    var x1 = Math.min.apply(0, x) - 14, x2 = Math.max.apply(0, x) + 14, y1 = Math.min.apply(0, y) - 14, y2 = Math.max.apply(0, y) + 12;
    var lado = Math.max(x2 - x1, y2 - y1);
    return svg(h, [(x1 + x2 - lado) / 2, y2 - lado, lado, lado].map(n1).join(' '));
  }

  // Esforço em 1 s, pausa curta, volta em 2 s, pausa curta.
  function fracao(ex, t) {
    if (ex.ciclo) return (t / ex.duracao) % 1;
    var ida = ex.esforco === 'ida' ? 1 : 2, volta = 3 - ida, pausa = .35, total = 3 + pausa * 2;
    var suave = function (x) { return (1 - Math.cos(Math.PI * x)) / 2; };
    t = t % total;
    if (t < ida) return suave(t / ida);
    if (t < ida + pausa) return 1;
    if (t < ida + pausa + volta) return 1 - suave((t - ida - pausa) / volta);
    return 0;
  }

  function criar(palco, id, reduzido) {
    var ex = EX[id], nada = { parar: function () {}, pausar: function () { return false; }, lento: function () { return false; } };
    if (!ex) return nada;
    if (reduzido) {
      var f = function (u, nome) { return '<figure>' + svg(quadro(ex, u, -1), ex.caixa) + '<figcaption>' + nome + '</figcaption></figure>'; };
      palco.innerHTML = ex.fixo ? f(0, 'Posição fixa') : ex.ciclo ? f(0, 'Início') + f(ex.fim || .25, 'Meio') : f(0, 'Início') + f(1, 'Fim');
      return nada;
    }
    palco.innerHTML = svg('<g></g>', ex.caixa);
    var g = palco.querySelector('g'), tempo = 0, antes = null, pausado = false, ritmo = 1, vivo = true, pedido;
    function passo(agora) {
      if (!vivo) return;
      if (antes !== null && !pausado) tempo += Math.min(.1, (agora - antes) / 1000) * ritmo;
      antes = agora;
      if (!pausado || !g.firstChild) g.innerHTML = quadro(ex, fracao(ex, tempo), tempo);
      pedido = requestAnimationFrame(passo);
    }
    g.innerHTML = quadro(ex, 0, 0);
    pedido = requestAnimationFrame(passo);
    return {
      parar: function () { vivo = false; cancelAnimationFrame(pedido); },
      pausar: function () { pausado = !pausado; return pausado; },
      lento: function () { ritmo = ritmo === 1 ? .35 : 1; return ritmo !== 1; }
    };
  }

  // Maior distância entre uma mão ou um pé e o seu apoio, em todo o movimento (0 = sempre preso).
  function folga(id) {
    pior = 0;
    for (var i = 0; i <= 60; i++) quadro(EX[id], EX[id].ciclo ? i / 60.001 : i / 60, 0);
    return Math.round(pior * 100) / 100;
  }
  return {
    miniatura: miniatura, criar: criar, folga: folga, ids: function () { return Object.keys(EX); },
    quadro: function (id, u) { return svg(quadro(EX[id], u, 0), EX[id].caixa); }
  };
})();

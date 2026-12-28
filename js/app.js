// Telas e interação. As regras ficam em plano.js e os desenhos em animacoes.js.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var raiz = document.documentElement, principal = $('conteudo');
  var painel = $('painel'), ajuste = $('ajuste');
  var P = PLANO;

  /* ---------- Preferências ---------- */
  var memoria = {};
  function ler(chave) {
    try { var v = localStorage.getItem('t27.' + chave); if (v !== null) return v; } catch (e) {}
    return memoria[chave] || null;
  }
  function gravar(chave, valor) {
    memoria[chave] = valor;
    try {
      if (valor === null) localStorage.removeItem('t27.' + chave);
      else localStorage.setItem('t27.' + chave, valor);
    } catch (e) {}
  }
  function lerTrocas() {
    try { return JSON.parse(ler('trocas')) || {}; } catch (e) { return {}; }
  }

  var perfilSalvo = ler('perfil');
  var estado = {
    perfil: DADOS.perfis[perfilSalvo] ? perfilSalvo : null,
    tela: 'hoje', data: P.hoje(), aba: 'treino'
  };
  var hojeVisto = P.hoje(), animacao = null, focoAnterior = null;

  function opcoes(data) {
    var todas = lerTrocas(), trocas = {}, prefixo = estado.perfil + '|' + data + '|';
    Object.keys(todas).forEach(function (k) {
      if (k.indexOf(prefixo) === 0) trocas[k.slice(prefixo.length)] = true;
    });
    return { nivel: ler('nivel.' + estado.perfil), trocas: trocas };
  }
  function diaDoPlano(data) { return P.dia(estado.perfil, data, opcoes(data)); }

  /* ---------- Ajudantes ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var ICONES = {
    antes: '<path d="M15 5l-7 7 7 7"/>', depois: '<path d="M9 5l7 7-7 7"/>', fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
    troca: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>', sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    lua: '<path d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'
  };
  function icone(n) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONES[n] + '</svg>';
  }
  function botaoIcone(acao, nome, rotulo, desligado) {
    return '<button type="button" class="icone-botao" data-acao="' + acao + '" aria-label="' + rotulo + '"' +
      (desligado ? ' disabled' : '') + '>' + icone(nome) + '</button>';
  }
  function separarReps(reps) {
    var i = reps.indexOf(' por perna');
    return i < 0 ? { valor: reps, resto: '' } : { valor: reps.slice(0, i), resto: 'por perna' };
  }
  function carga(series, reps) {
    var r = separarReps(reps);
    return series + 'x' + esc(r.valor) + (r.resto ? '<small>' + r.resto + '</small>' : '');
  }
  // Só quebra o texto em linhas; o sanduíche fica inteiro.
  function listarItens(texto) {
    var partes = texto.split(', ');
    if (/^Sanduíche/.test(partes[0])) partes.splice(0, 2, partes[0] + ', ' + partes[1]);
    return partes;
  }

  /* ---------- Telas ---------- */
  function telaEscolha() {
    return '<div class="escolha"><h1>Treino 2027</h1><div class="cartoes">' +
      Object.keys(DADOS.perfis).map(function (id) {
        return '<button type="button" class="cartao ' + id + '" data-acao="perfil" data-valor="' + id + '">' +
          esc(DADOS.perfis[id].nome) + '</button>';
      }).join('') + '</div></div>';
  }

  function controlesDia(data) {
    return '<div class="controles">' +
      botaoIcone('dia-antes', 'antes', 'Dia anterior', data <= P.INICIO) +
      '<label class="data-campo"><span>' + P.dataCurta(data, true) + '</span>' +
      '<input type="date" id="seletor" aria-label="Escolher data" min="' + P.INICIO + '" max="' + P.FIM + '" value="' + data + '"></label>' +
      botaoIcone('dia-depois', 'depois', 'Próximo dia', data >= P.FIM) +
      '<button type="button" class="botao-hoje" data-acao="hoje"' + (estado.data === P.hoje() ? ' disabled' : '') + '>Hoje</button></div>';
  }

  function descanso(d) {
    if (estado.perfil === 'joao' && d.fase === 3) {
      return '3 min nos exercícios de 4 a 6 repetições, 2 a 3 min nos outros exercícios grandes e 1 min nos demais.';
    }
    return '2 a 3 min nos exercícios grandes e 1 min nos demais.';
  }

  function blocoTreino(d) {
    var t = d.treino;
    var h = '<div class="bloco-topo"><h2>' + esc(t.nome) + '</h2></div>';
    if (t.tipo !== 'forca') {
      return h + '<button type="button" class="corrida" data-acao="exercicio" data-valor="' + t.movimento + '">' +
        '<span class="mini">' + ANIMACOES.miniatura(t.movimento) + '</span><span class="texto">' + esc(t.texto) + '</span>' +
        '<span class="link">Ver o movimento</span></button>' +
        (t.aviso ? '<div class="notas"><p><b>' + esc(t.aviso) + '.</b></p><p class="suave">' + esc(DADOS.exercicios.corrida.dica) + '.</p></div>' : '');
    }
    return h + (t.etiqueta ? '<p class="etiqueta">' + esc(t.etiqueta) + '</p>' : '') + '<ul>' +
      t.exercicios.map(function (e, i) {
        return '<li><button type="button" class="exercicio" data-acao="exercicio" data-valor="' + e.id + '" data-indice="' + i + '">' +
          '<span class="mini">' + ANIMACOES.miniatura(e.id) + '</span>' +
          '<span><span class="nome">' + esc(e.nome) + '</span><span class="musculos">' + esc(e.musculos) + '</span></span>' +
          '<span class="carga">' + carga(e.series, e.reps) + '</span></button></li>';
      }).join('') + '</ul><div class="notas"><p><b>Descanso:</b> ' + descanso(d) + '</p><p class="suave">' + esc(d.nota) + '</p></div>';
  }

  function blocoDieta(d, data) {
    var dieta = d.dieta;
    return '<div class="bloco-topo"><h2>Dieta</h2><p class="meta-kcal"><span class="so-leitor">Meta do dia: </span>' +
      P.milhar(dieta.kcal) + ' <small>kcal</small></p></div>' +
      dieta.refeicoes.map(function (r) {
        var outra = r.opcao === 'A' ? 'B' : 'A';
        return '<article class="refeicao"><div class="refeicao-topo"><h3>' + esc(r.nome) + '</h3><p class="kcal">' + P.milhar(r.kcal) +
          ' <small>kcal' + (r.extras.length ? ' sem os extras' : '') + '</small></p></div><ul class="itens">' +
          listarItens(r.itens).map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') +
          r.extras.map(function (x) { return '<li class="extra">+ ' + esc(x) + '</li>'; }).join('') +
          '</ul><div class="troca"><span>Opção ' + r.opcao + (r.trocada ? ' (trocada)' : '') + '</span>' +
          '<button type="button" class="link" data-acao="trocar" data-valor="' + r.id + '" data-data="' + data + '" aria-label="' +
          (r.trocada ? 'Voltar à' : 'Ver a') + ' opção ' + outra + ' de ' + esc(r.nome) + '">' +
          (r.trocada ? 'Voltar à opção ' : 'Ver opção ') + outra + '</button></div></article>';
      }).join('') +
      '<div class="rodape-dieta"><button type="button" class="link suave" data-acao="ajuste">Ajustar calorias</button></div>';
  }

  function corpoDoDia(d, data) {
    var abas = [['treino', 'Treino'], ['dieta', 'Dieta']].map(function (a) {
      var ativa = estado.aba === a[0];
      return '<button type="button" role="tab" id="aba-' + a[0] + '" aria-controls="sec-' + a[0] + '" aria-selected="' + ativa +
        '" tabindex="' + (ativa ? 0 : -1) + '" data-acao="aba" data-valor="' + a[0] + '">' + a[1] + '</button>';
    }).join('');
    function secao(id, html) {
      return '<section id="sec-' + id + '" aria-labelledby="aba-' + id + '"' + (estado.aba === id ? '' : ' data-oculta') + '>' + html + '</section>';
    }
    return '<div class="abas" role="tablist" aria-label="Treino ou dieta">' + abas + '</div><div class="colunas">' +
      secao('treino', blocoTreino(d)) + secao('dieta', blocoDieta(d, data)) + '</div>';
  }

  function telaHoje() {
    var s = P.situacao(estado.data), data = P.limitar(estado.data), d = diaDoPlano(data), h = '';
    if (s.tipo === 'antes') {
      h += '<div class="placar"><h1>' + (s.dias === 1 ? 'Falta' : 'Faltam') + '<span class="numero">' + s.dias + '</span>' +
        (s.dias === 1 ? 'dia' : 'dias') + ' para começar</h1></div><p class="suave">Prévia do primeiro dia</p>';
    } else if (s.tipo === 'depois') {
      return '<div class="placar"><h1>O plano terminou</h1><p class="sub">Foram 52 semanas, até 02/01/2028. Você ainda pode consultar qualquer data.</p>' +
        '<div class="acoes"><button type="button" class="botao" data-acao="ir" data-valor="' + P.FIM + '">Ver o último dia</button>' +
        '<button type="button" class="botao" data-acao="tela" data-valor="ano">Ver o ano</button></div></div>' + controlesDia(P.FIM);
    }
    h += controlesDia(data) +
      '<' + (s.tipo === 'antes' ? 'h2' : 'h1') + ' class="titulo-dia">' + P.dataExtenso(data) + '</' + (s.tipo === 'antes' ? 'h2' : 'h1') + '>' +
      '<p class="sub"><b>Fase ' + d.fase + ', semana ' + d.semana + '</b> · ' + esc(d.foco) + '</p>';
    if (d.dieta.fixado) {
      h += '<p class="aviso-nivel">Calorias fixadas em ' + P.milhar(d.dieta.kcal) + ' kcal' +
        '<button type="button" class="link" data-acao="ajuste">Alterar</button></p>';
    }
    return h + corpoDoDia(d, data);
  }

  function telaSemana() {
    var dias = P.semanaDe(P.limitar(estado.data)), hoje = P.hoje(), primeiro = diaDoPlano(dias[0]);
    return '<div class="semana-topo"><div><h1>' + P.dataCurta(dias[0]) + ' a ' + P.dataCurta(dias[6]) + '</h1>' +
      '<p class="sub"><b>Fase ' + primeiro.fase + ', semana ' + primeiro.semana + '</b> · ' + esc(primeiro.foco) + '</p></div>' +
      '<div class="setas">' + botaoIcone('semana-antes', 'antes', 'Semana anterior', dias[0] <= P.INICIO) +
      botaoIcone('semana-depois', 'depois', 'Próxima semana', dias[6] >= P.FIM) + '</div></div>' +
      (primeiro.treino.etiqueta ? '<p class="etiqueta">' + esc(primeiro.treino.etiqueta) + '</p>' : '') +
      '<div class="grade">' + dias.map(function (data, i) {
        var d = diaDoPlano(data), t = d.treino;
        var trocou = d.dieta.refeicoes.some(function (r) { return r.trocada; });
        return '<button type="button" class="dia' + (data === hoje ? ' atual' : '') + '" data-acao="ir" data-valor="' + data + '"' +
          (data === hoje ? ' aria-current="date"' : '') + '>' +
          '<span class="quando">' + P.NOMES_DIA[i].slice(0, 3) + '<small>' + P.dataCurta(data) + (data === hoje ? ' hoje' : '') + '</small></span>' +
          '<span class="treino">' + esc(t.nome) + '</span><span class="lista">' +
          (t.tipo === 'forca' ? t.exercicios.map(function (e) { return '<span>' + esc(e.nome) + ' <i>' + e.series + 'x' + esc(e.reps).replace(' por perna', '</i> <i>por perna') + '</i></span>'; }).join('')
            : '<span>' + esc(t.texto) + '</span>') + '</span>' +
          '<span class="dieta">' + P.milhar(d.dieta.kcal) + ' kcal <em>· opção ' + d.dieta.opcao + (trocou ? ', com trocas' : '') + '</em></span>' +
          '<span class="pratos">' + d.dieta.refeicoes.map(function (r) {
            return '<span><b>' + esc(r.nome) + '</b>' + esc([r.itens].concat(r.extras.map(function (x) { return '+ ' + x; })).join(', ')) + '</span>';
          }).join('') + '</span></button>';
      }).join('') + '</div>';
  }

  function telaAno() {
    var hoje = P.hoje(), perfil = DADOS.perfis[estado.perfil], atual = P.dia(estado.perfil, hoje), s = P.situacao(hoje);
    return '<h1 class="pagina-titulo">O ano em 4 fases</h1>' +
      (s.tipo === 'antes' ? '<p class="sub" style="margin-bottom:20px">O plano começa em ' + P.dataCurta(P.INICIO, true) + '.</p>' : '') +
      (s.tipo === 'depois' ? '<p class="sub" style="margin-bottom:20px">O plano terminou em ' + P.dataCurta(P.FIM, true) + '.</p>' : '') +
      '<div class="linha-tempo">' + perfil.fases.map(function (f) {
        var aqui = atual && atual.fase === f.numero;
        var kcal = perfil.dieta.niveis[f.nivelDieta].kcal, kcal13 = perfil.dieta.niveis[f.nivelDietaSemana13].kcal, regua = '';
        for (var i = 1; i <= 13; i++) {
          regua += '<i class="' + (aqui && i === atual.semana ? 'agora' : hoje > f.fim || (aqui && i < atual.semana) ? 'foi' : '') + '"></i>';
        }
        return '<button type="button" class="fase' + (aqui ? ' atual' : '') + '" data-acao="abrir-fase" data-valor="' + f.inicio + '">' +
          '<span class="datas">Fase ' + f.numero + ' · ' + P.dataCurta(f.inicio) + ' a ' + P.dataCurta(f.fim, f.fim.slice(0, 4) !== '2027') + '</span>' +
          '<h2>' + esc(f.foco) + '</h2><p class="kcal">' + P.milhar(kcal) + ' kcal' +
          (kcal13 !== kcal ? ' <small>e ' + P.milhar(kcal13) + ' kcal na semana 13</small>' : '') + '</p>' +
          '<div class="regua" aria-hidden="true">' + regua + '</div>' +
          (aqui ? '<p class="aqui">Você está aqui: semana ' + atual.semana + ' de 13</p>' : '') + '</button>';
      }).join('') + '</div>';
  }

  function telaGuia() {
    var dieta = DADOS.perfis[estado.perfil].dieta;
    function secao(titulo, html) { return '<section><h2>' + titulo + '</h2>' + html + '</section>'; }
    function lista(itens) { return '<ul>' + itens.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
    function comTermo(t) {
      var i = t.indexOf(':');
      return i < 0 ? esc(t) : '<b>' + esc(t.slice(0, i + 1)) + '</b>' + esc(t.slice(i + 1));
    }
    return '<h1 class="pagina-titulo">Guia</h1><div class="guia">' +
      secao('Progressão', '<p>Ao atingir o máximo de repetições em todas as séries, aumente a carga no menor passo disponível.</p>') +
      secao('Descanso entre séries', '<p>2 a 3 min nos exercícios grandes e 1 min nos demais.' +
        (estado.perfil === 'joao' ? ' Na fase 3, 3 min nos exercícios de 4 a 6 repetições.' : '') + '</p>') +
      secao('Trocas de alimentos', lista(dieta.trocas.map(comTermo)) +
        '<p class="suave">Pesos dos alimentos já prontos, com valores aproximados. Um nutricionista pode refinar a dieta.</p>') +
      secao('Dicas', lista(dieta.dicas.map(esc))) +
      secao('Ritmo da corrida', lista(['<b>Leve:</b> dá para conversar.', '<b>Firme:</b> só saem frases curtas.', '<b>Forte:</b> só saem palavras soltas.']) +
        '<p>Se uma etapa ficar difícil, repita a semana.</p>') +
      secao('Se perder treinos', lista(['<b>Até 1 semana:</b> continue de onde parou.',
        '<b>De 2 a 3 semanas:</b> volte com 2 séries e cerca de 80% da carga por uma semana. Na corrida, retome 2 semanas atrás.',
        '<b>4 semanas ou mais:</b> refaça as semanas 1 a 4 da fase 1 e depois volte à fase em que estava.'])) +
      secao('Segurança', lista(['Faça um check-up antes de aumentar a intensidade.',
        'Pare e procure atendimento se tiver dor no peito, desmaio ou falta de ar fora do normal.'].concat(
        estado.perfil === 'caroline' ? ['Este plano não serve para gestantes ou lactantes.',
          'Se a menstruação falhar ou ficar irregular, suspenda o déficit de calorias e procure um médico.'] : []))) +
      '</div>';
  }

  /* ---------- Desenho da página ---------- */
  function desenhar() {
    var semPerfil = !estado.perfil;
    $('topo').hidden = semPerfil;
    if (semPerfil) raiz.removeAttribute('data-perfil'); else raiz.setAttribute('data-perfil', estado.perfil);
    if (!semPerfil) {
      var outro = estado.perfil === 'joao' ? 'caroline' : 'joao';
      $('trocar-perfil').innerHTML = esc(DADOS.perfis[estado.perfil].nome) + icone('troca');
      $('trocar-perfil').setAttribute('aria-label', 'Perfil: ' + DADOS.perfis[estado.perfil].nome + '. Trocar para ' + DADOS.perfis[outro].nome);
      [].forEach.call($('navegacao').children, function (b) {
        if (b.getAttribute('data-tela') === estado.tela) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
    }
    principal.innerHTML = semPerfil ? telaEscolha() :
      { hoje: telaHoje, semana: telaSemana, ano: telaAno, guia: telaGuia }[estado.tela]();
  }
  function desenharTema() {
    var escuro = raiz.getAttribute('data-tema') === 'escuro';
    $('trocar-tema').innerHTML = icone(escuro ? 'sol' : 'lua');
    $('trocar-tema').setAttribute('aria-label', escuro ? 'Usar tema claro' : 'Usar tema escuro');
    document.querySelector('meta[name="theme-color"]').content = escuro ? '#0E0F11' : '#F6F6F3';
  }
  // Redesenha sem perder o foco do teclado no botão usado.
  function redesenharComFoco(seletor) {
    desenhar();
    var alvo = seletor && principal.querySelector(seletor);
    if (alvo && !alvo.disabled) alvo.focus({ preventScroll: true });
  }

  /* ---------- Navegação e histórico ---------- */
  function registrar(novo) {
    var e = { tela: estado.tela, data: estado.data };
    try { history[novo ? 'pushState' : 'replaceState'](e, ''); } catch (x) {}
  }
  function irPara(tela, data) {
    var novo = tela !== estado.tela;
    estado.tela = tela;
    if (data) estado.data = data;
    registrar(novo);
    desenhar();
    window.scrollTo(0, 0);
    if (novo) principal.focus({ preventScroll: true });
  }
  function mudarDia(passo) {
    var nova = P.somar(P.limitar(estado.data), passo);
    if (nova < P.INICIO || nova > P.FIM) return;
    estado.data = nova; registrar(false);
    var acao = document.activeElement && document.activeElement.getAttribute('data-acao');
    redesenharComFoco(acao ? '[data-acao="' + acao + '"]' : '');
  }
  function mudarSemana(passo) {
    var nova = P.somar(P.segundaDe(P.limitar(estado.data)), passo * 7);
    if (nova < P.INICIO || nova > P.FIM) return;
    estado.data = nova; registrar(false);
    redesenharComFoco('[data-acao="' + (passo < 0 ? 'semana-antes' : 'semana-depois') + '"]');
  }

  /* ---------- Painel do exercício ---------- */
  function abrirExercicio(id, indice) {
    var d = diaDoPlano(P.limitar(estado.data)), t = d.treino, info = DADOS.exercicios[id];
    var e = indice === null ? null : t.exercicios[+indice];
    var reduzido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    painel.innerHTML = '<div class="painel-topo"><div><h2 id="painel-titulo">' + esc(info.nome) + '</h2><p class="musculos">' + esc(info.musculos) + '</p></div>' +
      botaoIcone('fechar', 'fechar', 'Fechar') + '</div><div class="palco" id="palco" role="img" aria-label="' +
      esc('Demonstração: ' + info.nome) + '"></div>' +
      (reduzido ? '' : '<div class="acoes"><button type="button" class="botao" data-acao="pausar" aria-pressed="false">Pausar</button>' +
        '<button type="button" class="botao" data-acao="lento" aria-pressed="false">Câmera lenta</button></div>') +
      '<p class="carga' + (e ? '' : ' longa') + '">' + (e ? carga(e.series, e.reps) : esc(t.texto)) + '</p><p>' + esc(info.dica) + '.</p>';
    focoAnterior = document.activeElement;
    animacao = ANIMACOES.criar($('palco'), id, reduzido);
    painel.showModal();
    painel.scrollTop = 0;
    try { history.pushState({ painel: true, tela: estado.tela, data: estado.data }, ''); } catch (x) {}
  }
  function encerrarPainel() {
    if (!painel.open) return;
    if (animacao) animacao.parar();
    animacao = null;
    painel.close(); painel.innerHTML = '';
    if (focoAnterior && document.contains(focoAnterior)) focoAnterior.focus({ preventScroll: true });
  }
  function fecharPainel() {
    if (history.state && history.state.painel) history.back(); else encerrarPainel();
  }

  /* ---------- Ajuste das calorias ---------- */
  function abrirAjuste() {
    var niveis = DADOS.perfis[estado.perfil].dieta.niveis, atual = ler('nivel.' + estado.perfil);
    if (!niveis[atual]) atual = '';
    var frase = estado.perfil === 'joao'
      ? 'Se ainda não chegou à cintura prevista no PDF para a fase 3, fixe em 2.300 kcal até chegar.'
      : 'Chegou ao peso da meta antes da hora? Fixe em 2.100 kcal. Ainda não chegou na fase 4? Fixe em 1.800 kcal até chegar.';
    function opcao(valor, texto) {
      return '<label class="opcao"><input type="radio" name="nivel" value="' + valor + '"' + (atual === valor ? ' checked' : '') + '>' + texto + '</label>';
    }
    ajuste.innerHTML = '<h2 id="ajuste-titulo">Ajustar calorias</h2><p>' + frase + '</p>' + opcao('', 'Seguir o calendário') +
      Object.keys(niveis).map(function (n) { return opcao(n, 'Fixar em ' + P.milhar(niveis[n].kcal) + ' kcal'); }).join('') +
      '<button type="button" class="botao" data-acao="fechar-ajuste">Pronto</button>';
    ajuste.showModal();
  }

  /* ---------- Eventos ---------- */
  var acoes = {
    perfil: function (b) {
      estado.perfil = b.getAttribute('data-valor'); gravar('perfil', estado.perfil);
      desenhar(); window.scrollTo(0, 0); principal.focus({ preventScroll: true });
    },
    'dia-antes': function () { mudarDia(-1); },
    'dia-depois': function () { mudarDia(1); },
    'semana-antes': function () { mudarSemana(-1); },
    'semana-depois': function () { mudarSemana(1); },
    hoje: function () { irPara('hoje', P.hoje()); },
    ir: function (b) { irPara('hoje', b.getAttribute('data-valor')); },
    tela: function (b) { irPara(b.getAttribute('data-valor')); },
    'abrir-fase': function (b) { irPara('semana', b.getAttribute('data-valor')); },
    aba: function (b) { estado.aba = b.getAttribute('data-valor'); redesenharComFoco('#aba-' + estado.aba); },
    exercicio: function (b) { abrirExercicio(b.getAttribute('data-valor'), b.getAttribute('data-indice')); },
    trocar: function (b) {
      var todas = lerTrocas(), id = b.getAttribute('data-valor');
      var chave = estado.perfil + '|' + b.getAttribute('data-data') + '|' + id;
      if (todas[chave]) delete todas[chave]; else todas[chave] = 1;
      gravar('trocas', JSON.stringify(todas));
      redesenharComFoco('[data-acao="trocar"][data-valor="' + id + '"]');
    },
    ajuste: abrirAjuste,
    'fechar-ajuste': function () { ajuste.close(); },
    fechar: fecharPainel,
    pausar: function (b) {
      var pausado = animacao.pausar();
      b.setAttribute('aria-pressed', pausado); b.textContent = pausado ? 'Continuar' : 'Pausar';
    },
    lento: function (b) { b.setAttribute('aria-pressed', animacao.lento()); }
  };
  document.addEventListener('click', function (ev) {
    if (ev.target === painel) return fecharPainel();
    if (ev.target === ajuste) return ajuste.close();
    var b = ev.target.closest && ev.target.closest('[data-acao]');
    if (b && !b.disabled && acoes[b.getAttribute('data-acao')]) acoes[b.getAttribute('data-acao')](b);
  });
  $('navegacao').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-tela]');
    if (b) irPara(b.getAttribute('data-tela'), b.getAttribute('data-tela') === 'hoje' ? P.hoje() : null);
  });
  $('trocar-perfil').addEventListener('click', function () {
    estado.perfil = estado.perfil === 'joao' ? 'caroline' : 'joao';
    gravar('perfil', estado.perfil); desenhar();
  });
  $('trocar-tema').addEventListener('click', function () {
    var novo = raiz.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
    raiz.setAttribute('data-tema', novo); gravar('tema', novo); desenharTema();
  });
  if (window.matchMedia) {
    var mq = matchMedia('(prefers-color-scheme: light)');
    if (mq.addEventListener) mq.addEventListener('change', function () {
      if (!ler('tema')) { raiz.setAttribute('data-tema', mq.matches ? 'claro' : 'escuro'); desenharTema(); }
    });
  }
  ajuste.addEventListener('change', function (ev) {
    if (ev.target.name === 'nivel') { gravar('nivel.' + estado.perfil, ev.target.value || null); desenhar(); }
  });
  painel.addEventListener('cancel', function (ev) { ev.preventDefault(); fecharPainel(); });
  painel.addEventListener('close', function () { if (animacao) encerrarPainel(); });
  principal.addEventListener('change', function (ev) {
    if (ev.target.id === 'seletor' && P.valida(ev.target.value)) {
      estado.data = P.limitar(ev.target.value); registrar(false); redesenharComFoco('#seletor');
    }
  });
  principal.addEventListener('click', function (ev) {
    if (ev.target.id === 'seletor' && ev.target.showPicker) { try { ev.target.showPicker(); } catch (x) {} }
  });
  principal.addEventListener('keydown', function (ev) {
    if (ev.target.getAttribute('role') === 'tab' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      estado.aba = estado.aba === 'treino' ? 'dieta' : 'treino';
      redesenharComFoco('#aba-' + estado.aba);
    }
  });
  var toque = null;
  principal.addEventListener('touchstart', function (ev) {
    toque = ev.touches.length === 1 ? { x: ev.touches[0].clientX, y: ev.touches[0].clientY } : null;
  }, { passive: true });
  principal.addEventListener('touchend', function (ev) {
    if (!toque || !estado.perfil) return;
    var dx = ev.changedTouches[0].clientX - toque.x, dy = ev.changedTouches[0].clientY - toque.y;
    toque = null;
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * .6) return;
    if (estado.tela === 'hoje') mudarDia(dx < 0 ? 1 : -1);
    if (estado.tela === 'semana') mudarSemana(dx < 0 ? 1 : -1);
  }, { passive: true });
  window.addEventListener('popstate', function (ev) {
    if (painel.open) return encerrarPainel();
    if (ev.state && ev.state.painel) { history.back(); return; }
    if (ev.state && ev.state.tela) { estado.tela = ev.state.tela; estado.data = ev.state.data; desenhar(); }
  });
  // Se o site ficou aberto de um dia para o outro, "hoje" acompanha.
  document.addEventListener('visibilitychange', function () {
    var agora = P.hoje();
    if (document.hidden || agora === hojeVisto) return;
    if (estado.data === hojeVisto) estado.data = agora;
    hojeVisto = agora;
    if (!painel.open) desenhar();
  });

  registrar(false);
  desenharTema();
  desenhar();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();

// Regras do plano: datas, series, corrida, calorias e opcao A/B.
// Nao toca na tela. Datas circulam como texto "AAAA-MM-DD".
var PLANO = (function (dados) {
  'use strict';

  var MS_DIA = 86400000;
  var DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];
  var NOMES_DIA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var NOMES_TREINO = {
    inferiorA: 'Inferior A', inferiorB: 'Inferior B',
    superiorA: 'Superior A', superiorB: 'Superior B'
  };
  var SEMANAS_POR_FASE = 13;

  function dois(n) { return (n < 10 ? '0' : '') + n; }

  // Numero do dia de calendario. Date.UTC serve so de contador: nao ha fuso nem horario de verao.
  function numero(iso) {
    var p = iso.split('-');
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / MS_DIA);
  }
  function deNumero(n) {
    var d = new Date(n * MS_DIA);
    return d.getUTCFullYear() + '-' + dois(d.getUTCMonth() + 1) + '-' + dois(d.getUTCDate());
  }
  function somar(iso, dias) { return deNumero(numero(iso) + dias); }
  function hoje(agora) {
    var d = agora || new Date();
    return d.getFullYear() + '-' + dois(d.getMonth() + 1) + '-' + dois(d.getDate());
  }
  function valida(iso) {
    return /^\d{4}-\d{2}-\d{2}$/.test(iso || '') && deNumero(numero(iso)) === iso;
  }

  var fasesBase = dados.perfis.joao.fases;
  var INICIO = fasesBase[0].inicio;
  var FIM = fasesBase[fasesBase.length - 1].fim;
  var TOTAL = numero(FIM) - numero(INICIO) + 1;

  function diaDaSemana(iso) { return (((numero(iso) + 3) % 7) + 7) % 7; } // 0 = segunda
  function segundaDe(iso) { return somar(iso, -diaDaSemana(iso)); }
  function limitar(iso) { return iso < INICIO ? INICIO : iso > FIM ? FIM : iso; }

  function situacao(iso) {
    if (iso < INICIO) return { tipo: 'antes', dias: numero(INICIO) - numero(iso) };
    if (iso > FIM) return { tipo: 'depois', dias: numero(iso) - numero(FIM) };
    return { tipo: 'durante', dias: 0 };
  }

  function dataExtenso(iso) {
    var p = iso.split('-');
    return NOMES_DIA[diaDaSemana(iso)] + ', ' + (+p[2]) + (p[2] === '01' ? 'º' : '') + ' de ' + MESES[+p[1] - 1];
  }
  function dataCurta(iso, comAno) {
    var p = iso.split('-');
    return p[2] + '/' + p[1] + (comAno ? '/' + p[0] : '');
  }
  function milhar(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  function ajustarSeries(series, fase, semana) {
    if (semana === 8 || semana === 13) return Math.ceil(series / 2);
    if (fase === 1 && semana <= 2) return Math.min(series, 2);
    if (fase === 2 && semana <= 2) return Math.min(series, 3);
    return series;
  }
  function etiqueta(fase, semana) {
    if (semana === 8 || semana === 13) return 'Semana leve: não aumente a carga';
    if (fase === 1 && semana <= 2) return 'Adaptação: carga leve, 4 repetições de sobra';
    if (fase === 2 && semana <= 2) return 'Início da fase: no máximo 3 séries por exercício';
    return '';
  }

  function opcaoDoDia(iso) { return (numero(iso) - numero(INICIO)) % 2 === 0 ? 'A' : 'B'; }

  function montarTreino(fase, semana, indice) {
    var chave = DIAS[indice];
    var tipo = dados.semana[chave];
    if (chave === 'qua' || chave === 'sab') {
      var linha = fase.corrida.filter(function (c) {
        return semana >= c.semanas[0] && semana <= c.semanas[1];
      })[0];
      return {
        tipo: 'corrida', nome: chave === 'sab' ? 'Corrida longa' : 'Corrida',
        texto: chave === 'sab' ? linha.sabado : linha.quarta,
        aviso: 'Aqueça com 5 min de caminhada', movimento: 'corrida', etiqueta: '', exercicios: []
      };
    }
    if (chave === 'dom') {
      return {
        tipo: 'descanso', nome: 'Descanso ou caminhada', texto: tipo,
        aviso: '', movimento: 'caminhada', etiqueta: '', exercicios: []
      };
    }
    return {
      tipo: 'forca', chave: tipo, nome: NOMES_TREINO[tipo], texto: '', aviso: '',
      etiqueta: etiqueta(fase.numero, semana),
      exercicios: fase.treinos[tipo].map(function (e) {
        var info = dados.exercicios[e.id];
        return {
          id: e.id, nome: info.nome, musculos: info.musculos, dica: info.dica,
          series: ajustarSeries(e.series, fase.numero, semana), seriesCheias: e.series, reps: e.reps
        };
      })
    };
  }

  // opcoes: { nivel: nivel fixado ou null, trocas: { idRefeicao: true } }
  function montarDieta(perfil, fase, semana, iso, opcoes) {
    var dieta = perfil.dieta;
    var fixado = opcoes.nivel && dieta.niveis[opcoes.nivel] ? opcoes.nivel : null;
    var nivel = fixado || (semana === SEMANAS_POR_FASE ? fase.nivelDietaSemana13 : fase.nivelDieta);
    var trocas = opcoes.trocas || {};
    var padrao = opcaoDoDia(iso);
    return {
      nivel: nivel, fixado: !!fixado, kcal: dieta.niveis[nivel].kcal, opcao: padrao,
      refeicoes: dieta.refeicoes.map(function (r) {
        var op = trocas[r.id] ? (padrao === 'A' ? 'B' : 'A') : padrao;
        return {
          id: r.id, nome: r.nome, opcao: op, trocada: op !== padrao,
          itens: r[op].itens, kcal: r[op].kcal,
          extras: dieta.niveis[nivel].extras.filter(function (x) { return x.refeicao === r.id; })
            .map(function (x) { return x[op]; })
        };
      })
    };
  }

  function dia(idPerfil, iso, opcoes) {
    if (situacao(iso).tipo !== 'durante') return null;
    var perfil = dados.perfis[idPerfil];
    var fase = perfil.fases.filter(function (f) { return iso >= f.inicio && iso <= f.fim; })[0];
    var semana = Math.floor((numero(iso) - numero(fase.inicio)) / 7) + 1;
    return {
      data: iso, fase: fase.numero, foco: fase.foco, semana: semana, nota: fase.nota,
      treino: montarTreino(fase, semana, diaDaSemana(iso)),
      dieta: montarDieta(perfil, fase, semana, iso, opcoes || {})
    };
  }

  function semanaDe(iso) {
    var seg = segundaDe(iso), lista = [];
    for (var i = 0; i < 7; i++) lista.push(somar(seg, i));
    return lista;
  }

  return {
    INICIO: INICIO, FIM: FIM, TOTAL: TOTAL, NOMES_DIA: NOMES_DIA,
    hoje: hoje, valida: valida, somar: somar, numero: numero, limitar: limitar,
    segundaDe: segundaDe, semanaDe: semanaDe, situacao: situacao, dia: dia,
    dataExtenso: dataExtenso, dataCurta: dataCurta, milhar: milhar
  };
})(DADOS);

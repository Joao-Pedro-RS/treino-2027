// Dados do plano, copiados sem alteracoes. Unica fonte de verdade do site.
var DADOS = {
  "semana": {
    "seg": "inferiorA",
    "ter": "superiorA",
    "qua": "corrida",
    "qui": "inferiorB",
    "sex": "superiorB",
    "sab": "corrida longa",
    "dom": "Descanso ou caminhada leve de 30 min"
  },
  "perfis": {
    "joao": {
      "nome": "João Pedro",
      "fases": [
        {
          "numero": 1,
          "foco": "Adaptação e base",
          "inicio": "2027-01-04",
          "fim": "2027-04-04",
          "nivelDieta": "base",
          "nivelDietaSemana13": "manutencao",
          "nota": "Semanas 1 e 2: só 2 séries por exercício, com carga leve, parando com 4 repetições de sobra. Da 3 em diante, faça as séries da tabela, com 1 a 3 de sobra.",
          "treinos": {
            "inferiorA": [
              {"id": "agachamento", "series": 3, "reps": "6-10"},
              {"id": "leg-press", "series": 3, "reps": "10-12"},
              {"id": "mesa-flexora", "series": 3, "reps": "10-12"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "10-15"},
              {"id": "prancha", "series": 3, "reps": "30-45 s"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 3, "reps": "8-10"},
              {"id": "bulgaro", "series": 3, "reps": "8-10 por perna"},
              {"id": "cadeira-extensora", "series": 3, "reps": "10-15"},
              {"id": "mesa-flexora", "series": 2, "reps": "10-15"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "10-15"}
            ],
            "superiorA": [
              {"id": "supino-reto", "series": 3, "reps": "6-10"},
              {"id": "remada-baixa", "series": 3, "reps": "8-12"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "puxada-neutra", "series": 3, "reps": "8-12"},
              {"id": "rosca", "series": 2, "reps": "10-15"},
              {"id": "triceps", "series": 2, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "supino-inclinado-halteres", "series": 3, "reps": "8-12"},
              {"id": "puxada-frente", "series": 3, "reps": "8-12"},
              {"id": "remada-apoio", "series": 3, "reps": "8-12"},
              {"id": "elevacao-lateral", "series": 3, "reps": "12-15"},
              {"id": "rosca", "series": 2, "reps": "10-15"},
              {"id": "triceps", "series": 2, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 2], "quarta": "3x (6 min correndo + 2 min andando)", "sabado": "3x (6 min correndo + 2 min andando)"},
            {"semanas": [3, 4], "quarta": "3x (8 min correndo + 2 min andando)", "sabado": "4x (8 min correndo + 2 min andando)"},
            {"semanas": [5, 6], "quarta": "2x (12 min correndo + 2 min andando)", "sabado": "3x (12 min correndo + 2 min andando)"},
            {"semanas": [7, 8], "quarta": "20 min contínuos", "sabado": "25 min contínuos"},
            {"semanas": [9, 10], "quarta": "6x (1 min forte + 2 min leves)", "sabado": "30 min leves"},
            {"semanas": [11, 12], "quarta": "8x (1 min forte + 2 min leves)", "sabado": "35 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "25 min leves"}
          ]
        },
        {
          "numero": 2,
          "foco": "Volume",
          "inicio": "2027-04-05",
          "fim": "2027-07-04",
          "nivelDieta": "base",
          "nivelDietaSemana13": "manutencao",
          "nota": "Esforço: pare com 1 a 3 repetições de sobra. Nas 2 primeiras semanas, use 3 séries onde a tabela pede 4.",
          "treinos": {
            "inferiorA": [
              {"id": "agachamento", "series": 4, "reps": "6-10"},
              {"id": "leg-press", "series": 3, "reps": "10-12"},
              {"id": "cadeira-flexora", "series": 3, "reps": "10-12"},
              {"id": "panturrilha-em-pe", "series": 4, "reps": "10-15"},
              {"id": "abdominal-polia", "series": 3, "reps": "10-15"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 4, "reps": "8-10"},
              {"id": "passada", "series": 3, "reps": "10 por perna"},
              {"id": "cadeira-extensora", "series": 3, "reps": "12-15"},
              {"id": "mesa-flexora", "series": 3, "reps": "10-12"},
              {"id": "panturrilha-sentado", "series": 3, "reps": "12-15"}
            ],
            "superiorA": [
              {"id": "supino-reto", "series": 4, "reps": "6-10"},
              {"id": "remada-curvada", "series": 4, "reps": "8-10"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "puxada-neutra", "series": 3, "reps": "8-12"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "supino-inclinado-halteres", "series": 4, "reps": "8-12"},
              {"id": "puxada-frente", "series": 4, "reps": "8-12"},
              {"id": "remada-unilateral", "series": 3, "reps": "10-12"},
              {"id": "elevacao-lateral", "series": 4, "reps": "12-15"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "30 min leves", "sabado": "40 min leves"},
            {"semanas": [5, 7], "quarta": "6x (2 min fortes + 2 min leves)", "sabado": "45 min leves"},
            {"semanas": [8, 8], "quarta": "25 min leves", "sabado": "30 min leves"},
            {"semanas": [9, 12], "quarta": "5x (3 min fortes + 2 min leves)", "sabado": "50 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "Teste de 5 km"}
          ]
        },
        {
          "numero": 3,
          "foco": "Força",
          "inicio": "2027-07-05",
          "fim": "2027-10-03",
          "nivelDieta": "manutencao",
          "nivelDietaSemana13": "manutencao",
          "nota": "Esforço: descanse 3 min nos exercícios de 4 a 6 repetições e pare com 2 de sobra. Nunca force até falhar no agachamento, no terra ou no supino.",
          "treinos": {
            "inferiorA": [
              {"id": "agachamento", "series": 4, "reps": "4-6"},
              {"id": "leg-press", "series": 3, "reps": "6-8"},
              {"id": "cadeira-flexora", "series": 3, "reps": "8-10"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "8-12"},
              {"id": "prancha-carga", "series": 3, "reps": "30 s"}
            ],
            "inferiorB": [
              {"id": "terra", "series": 3, "reps": "4-6"},
              {"id": "bulgaro", "series": 3, "reps": "6-8 por perna"},
              {"id": "cadeira-extensora", "series": 2, "reps": "10-12"},
              {"id": "mesa-flexora", "series": 2, "reps": "10-12"},
              {"id": "panturrilha-sentado", "series": 3, "reps": "10-12"}
            ],
            "superiorA": [
              {"id": "supino-reto", "series": 4, "reps": "4-6"},
              {"id": "remada-curvada", "series": 4, "reps": "6-8"},
              {"id": "desenvolvimento-barra", "series": 3, "reps": "6-8"},
              {"id": "barra-fixa", "series": 3, "reps": "5-8"},
              {"id": "rosca", "series": 2, "reps": "8-12"},
              {"id": "triceps", "series": 2, "reps": "8-12"}
            ],
            "superiorB": [
              {"id": "supino-inclinado-barra", "series": 3, "reps": "6-8"},
              {"id": "puxada-frente", "series": 3, "reps": "6-8"},
              {"id": "remada-apoio", "series": 3, "reps": "8-10"},
              {"id": "elevacao-lateral", "series": 3, "reps": "12-15"},
              {"id": "rosca", "series": 2, "reps": "8-12"},
              {"id": "triceps", "series": 2, "reps": "8-12"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "2x (8 min firmes + 3 min leves)", "sabado": "50 min leves"},
            {"semanas": [5, 7], "quarta": "3x (8 min firmes + 3 min leves)", "sabado": "55 min leves"},
            {"semanas": [8, 8], "quarta": "25 min leves", "sabado": "35 min leves"},
            {"semanas": [9, 12], "quarta": "20 min firmes", "sabado": "60 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "Teste de 10 km"}
          ]
        },
        {
          "numero": 4,
          "foco": "Hipertrofia",
          "inicio": "2027-10-04",
          "fim": "2028-01-02",
          "nivelDieta": "ganho",
          "nivelDietaSemana13": "ganho",
          "nota": "Esforço: pare com 1 a 2 repetições de sobra. A corrida diminui para favorecer o ganho muscular.",
          "treinos": {
            "inferiorA": [
              {"id": "agachamento-frontal", "series": 4, "reps": "8-10"},
              {"id": "leg-press", "series": 4, "reps": "10-12"},
              {"id": "cadeira-flexora", "series": 3, "reps": "10-15"},
              {"id": "panturrilha-em-pe", "series": 4, "reps": "10-15"},
              {"id": "elevacao-pernas", "series": 3, "reps": "10-15"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 4, "reps": "8-10"},
              {"id": "bulgaro", "series": 3, "reps": "8-12 por perna"},
              {"id": "cadeira-extensora", "series": 3, "reps": "12-15"},
              {"id": "mesa-flexora", "series": 3, "reps": "10-15"},
              {"id": "panturrilha-sentado", "series": 3, "reps": "12-15"}
            ],
            "superiorA": [
              {"id": "supino-halteres", "series": 4, "reps": "8-12"},
              {"id": "barra-fixa", "series": 4, "reps": "6-10"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-baixa", "series": 3, "reps": "10-12"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "supino-inclinado-barra", "series": 4, "reps": "8-10"},
              {"id": "remada-apoio", "series": 4, "reps": "8-12"},
              {"id": "crucifixo-polia", "series": 3, "reps": "12-15"},
              {"id": "elevacao-lateral", "series": 4, "reps": "12-15"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "30 min leves", "sabado": "45 min leves"},
            {"semanas": [5, 7], "quarta": "6x (1 min forte + 2 min leves)", "sabado": "50 min leves"},
            {"semanas": [8, 8], "quarta": "25 min leves", "sabado": "30 min leves"},
            {"semanas": [9, 12], "quarta": "6x (2 min fortes + 2 min leves)", "sabado": "45 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "30 min leves"}
          ]
        }
      ],
      "dieta": {
        "niveis": {
          "base": {"kcal": 2300, "extras": []},
          "manutencao": {"kcal": 2650, "extras": [{"refeicao": "almoco", "A": "100 g de arroz", "B": "90 g de macarrão"}, {"refeicao": "lanche", "A": "1 banana e 30 g de aveia", "B": "1 banana e 30 g de aveia"}]},
          "ganho": {
            "kcal": 2850,
            "extras": [
              {"refeicao": "almoco", "A": "100 g de arroz", "B": "90 g de macarrão"},
              {"refeicao": "lanche", "A": "1 banana e 30 g de aveia", "B": "1 banana e 30 g de aveia"},
              {"refeicao": "jantar", "A": "200 g de batata", "B": "80 g de arroz"},
              {"refeicao": "lanche", "A": "mais 1 banana", "B": "mais 1 banana"}
            ]
          }
        },
        "refeicoes": [
          {
            "id": "cafe",
            "nome": "Café (pós-treino)",
            "A": {"itens": "3 ovos, 2 fatias de pão integral, 1 banana, 170 g de iogurte natural", "kcal": 530},
            "B": {"itens": "3 ovos, 70 g de goma de tapioca, 40 g de queijo minas, 150 g de mamão", "kcal": 555}
          },
          {
            "id": "almoco",
            "nome": "Almoço",
            "A": {"itens": "180 g de arroz, 130 g de feijão, 130 g de frango, salada e legumes, 1 colher de chá de azeite", "kcal": 625},
            "B": {"itens": "160 g de macarrão, 120 g de patinho moído, salada e legumes, 1 colher de chá de azeite", "kcal": 605}
          },
          {
            "id": "lanche",
            "nome": "Lanche",
            "A": {"itens": "30 g de whey, 300 ml de leite semidesnatado, 40 g de aveia, 1 maçã, 15 g de pasta de amendoim", "kcal": 580},
            "B": {"itens": "Sanduíche com 2 fatias de pão integral, 100 g de frango e 30 g de queijo minas, 1 banana, 200 ml de leite", "kcal": 555}
          },
          {
            "id": "jantar",
            "nome": "Jantar",
            "A": {"itens": "120 g de patinho, 300 g de batata, legumes, 1 colher de chá de azeite, 1 fruta", "kcal": 580},
            "B": {"itens": "180 g de tilápia, 150 g de arroz, legumes, 1 colher de chá de azeite, 1 fruta", "kcal": 585}
          }
        ],
        "trocas": ["130 g de frango: 120 g de carne magra, 160 g de tilápia ou 1 lata e meia de atum.", "180 g de arroz: 180 g de mandioca, 300 g de batata-doce ou 160 g de macarrão."],
        "dicas": [
          "Se treinar em jejum incomodar, coma a banana do café antes do treino.",
          "Beba 2,5 a 3 litros de água por dia e durma 7 a 9 horas.",
          "Creatina (3 a 5 g por dia) é opcional e pode somar cerca de 1 kg de água na balança."
        ]
      }
    },
    "caroline": {
      "nome": "Caroline",
      "fases": [
        {
          "numero": 1,
          "foco": "Adaptação e base",
          "inicio": "2027-01-04",
          "fim": "2027-04-04",
          "nivelDieta": "base",
          "nivelDietaSemana13": "manutencao",
          "nota": "Semanas 1 e 2: só 2 séries por exercício, com carga leve, parando com 4 repetições de sobra. Da 3 em diante, faça as séries da tabela, com 1 a 3 de sobra.",
          "treinos": {
            "inferiorA": [
              {"id": "elevacao-pelvica", "series": 3, "reps": "8-12"},
              {"id": "agachamento", "series": 3, "reps": "8-10"},
              {"id": "mesa-flexora", "series": 3, "reps": "10-12"},
              {"id": "abdutora", "series": 3, "reps": "12-15"},
              {"id": "prancha", "series": 3, "reps": "20-40 s"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 3, "reps": "8-10"},
              {"id": "leg-press", "series": 3, "reps": "10-12"},
              {"id": "bulgaro", "series": 2, "reps": "8-10 por perna"},
              {"id": "cadeira-extensora", "series": 2, "reps": "10-15"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "10-15"}
            ],
            "superiorA": [
              {"id": "supino-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-baixa", "series": 3, "reps": "8-12"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "puxada-neutra", "series": 3, "reps": "8-12"},
              {"id": "rosca", "series": 2, "reps": "10-15"},
              {"id": "triceps", "series": 2, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "puxada-frente", "series": 3, "reps": "8-12"},
              {"id": "supino-inclinado-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-apoio", "series": 3, "reps": "8-12"},
              {"id": "elevacao-lateral", "series": 3, "reps": "12-15"},
              {"id": "rosca", "series": 2, "reps": "10-15"},
              {"id": "triceps", "series": 2, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 2], "quarta": "6x (1 min correndo + 2 min andando)", "sabado": "7x (1 min correndo + 2 min andando)"},
            {"semanas": [3, 4], "quarta": "6x (2 min correndo + 2 min andando)", "sabado": "7x (2 min correndo + 2 min andando)"},
            {"semanas": [5, 6], "quarta": "5x (3 min correndo + 1 min andando)", "sabado": "6x (3 min correndo + 1 min andando)"},
            {"semanas": [7, 8], "quarta": "4x (5 min correndo + 1 min andando)", "sabado": "5x (5 min correndo + 1 min andando)"},
            {"semanas": [9, 10], "quarta": "2x (10 min correndo + 1 min andando)", "sabado": "3x (8 min correndo + 1 min andando)"},
            {"semanas": [11, 12], "quarta": "20 min contínuos", "sabado": "25 min contínuos"},
            {"semanas": [13, 13], "quarta": "15 min leves", "sabado": "20 min leves"}
          ]
        },
        {
          "numero": 2,
          "foco": "Volume",
          "inicio": "2027-04-05",
          "fim": "2027-07-04",
          "nivelDieta": "base",
          "nivelDietaSemana13": "manutencao",
          "nota": "Esforço: pare com 1 a 3 repetições de sobra. Nas 2 primeiras semanas, use 3 séries onde a tabela pede 4.",
          "treinos": {
            "inferiorA": [
              {"id": "elevacao-pelvica", "series": 4, "reps": "8-12"},
              {"id": "agachamento", "series": 4, "reps": "8-10"},
              {"id": "cadeira-flexora", "series": 3, "reps": "10-12"},
              {"id": "abdutora", "series": 3, "reps": "15-20"},
              {"id": "abdominal-polia", "series": 3, "reps": "10-15"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 4, "reps": "8-10"},
              {"id": "passada", "series": 3, "reps": "10 por perna"},
              {"id": "leg-press-alto", "series": 3, "reps": "10-12"},
              {"id": "gluteo-polia", "series": 3, "reps": "12-15 por perna"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "12-15"}
            ],
            "superiorA": [
              {"id": "supino-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-unilateral", "series": 3, "reps": "10-12"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "puxada-neutra", "series": 3, "reps": "8-12"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "puxada-frente", "series": 4, "reps": "8-12"},
              {"id": "flexao", "series": 3, "reps": "6-12"},
              {"id": "remada-baixa", "series": 3, "reps": "8-12"},
              {"id": "elevacao-lateral", "series": 4, "reps": "12-15"},
              {"id": "rosca", "series": 2, "reps": "10-15"},
              {"id": "triceps", "series": 2, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "20 min leves", "sabado": "30 min leves"},
            {"semanas": [5, 7], "quarta": "25 min leves", "sabado": "35 min leves"},
            {"semanas": [8, 8], "quarta": "20 min leves", "sabado": "25 min leves"},
            {"semanas": [9, 12], "quarta": "6x (1 min forte + 2 min leves)", "sabado": "40 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "Teste de 5 km"}
          ]
        },
        {
          "numero": 3,
          "foco": "Força",
          "inicio": "2027-07-05",
          "fim": "2027-10-03",
          "nivelDieta": "base",
          "nivelDietaSemana13": "manutencao",
          "nota": "Esforço: descanse 2 a 3 min nos exercícios de 5 a 8 repetições e pare com 2 de sobra. Carga alta ajuda a preservar músculo enquanto você emagrece.",
          "treinos": {
            "inferiorA": [
              {"id": "elevacao-pelvica", "series": 4, "reps": "5-8"},
              {"id": "agachamento", "series": 4, "reps": "5-8"},
              {"id": "cadeira-flexora", "series": 3, "reps": "8-10"},
              {"id": "abdutora", "series": 3, "reps": "12-15"},
              {"id": "prancha-carga", "series": 3, "reps": "30 s"}
            ],
            "inferiorB": [
              {"id": "terra", "series": 3, "reps": "5-6"},
              {"id": "bulgaro", "series": 3, "reps": "6-8 por perna"},
              {"id": "leg-press", "series": 3, "reps": "8-10"},
              {"id": "gluteo-polia", "series": 2, "reps": "12-15 por perna"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "10-12"}
            ],
            "superiorA": [
              {"id": "supino-reto", "series": 4, "reps": "5-8"},
              {"id": "remada-curvada", "series": 4, "reps": "6-8"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "6-8"},
              {"id": "graviton", "series": 3, "reps": "5-8"},
              {"id": "rosca", "series": 2, "reps": "8-12"},
              {"id": "triceps", "series": 2, "reps": "8-12"}
            ],
            "superiorB": [
              {"id": "puxada-frente", "series": 3, "reps": "6-8"},
              {"id": "supino-inclinado-halteres", "series": 3, "reps": "6-8"},
              {"id": "remada-apoio", "series": 3, "reps": "8-10"},
              {"id": "elevacao-lateral", "series": 3, "reps": "12-15"},
              {"id": "rosca", "series": 2, "reps": "8-12"},
              {"id": "triceps", "series": 2, "reps": "8-12"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "6x (2 min fortes + 2 min leves)", "sabado": "40 min leves"},
            {"semanas": [5, 7], "quarta": "5x (3 min fortes + 2 min leves)", "sabado": "45 min leves"},
            {"semanas": [8, 8], "quarta": "20 min leves", "sabado": "30 min leves"},
            {"semanas": [9, 12], "quarta": "2x (8 min firmes + 3 min leves)", "sabado": "50 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "Teste de 5 km"}
          ]
        },
        {
          "numero": 4,
          "foco": "Manutenção e definição",
          "inicio": "2027-10-04",
          "fim": "2028-01-02",
          "nivelDieta": "manutencao",
          "nivelDietaSemana13": "manutencao",
          "nota": "Esforço: pare com 1 a 2 repetições de sobra. Com mais comida, as cargas devem voltar a subir.",
          "treinos": {
            "inferiorA": [
              {"id": "elevacao-pelvica", "series": 4, "reps": "8-10"},
              {"id": "bulgaro", "series": 3, "reps": "8-12 por perna"},
              {"id": "mesa-flexora", "series": 3, "reps": "10-15"},
              {"id": "abdutora", "series": 4, "reps": "12-20"},
              {"id": "elevacao-pernas", "series": 3, "reps": "10-15"}
            ],
            "inferiorB": [
              {"id": "terra-romeno", "series": 4, "reps": "8-10"},
              {"id": "agachamento", "series": 3, "reps": "8-12"},
              {"id": "subida-banco", "series": 3, "reps": "10 por perna"},
              {"id": "gluteo-polia", "series": 3, "reps": "12-15 por perna"},
              {"id": "panturrilha-em-pe", "series": 3, "reps": "12-15"}
            ],
            "superiorA": [
              {"id": "supino-halteres", "series": 3, "reps": "8-12"},
              {"id": "graviton", "series": 3, "reps": "6-10"},
              {"id": "desenvolvimento-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-baixa", "series": 3, "reps": "10-12"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ],
            "superiorB": [
              {"id": "puxada-neutra", "series": 3, "reps": "8-12"},
              {"id": "supino-inclinado-halteres", "series": 3, "reps": "8-12"},
              {"id": "remada-unilateral", "series": 3, "reps": "10-12"},
              {"id": "elevacao-lateral", "series": 4, "reps": "12-15"},
              {"id": "rosca", "series": 3, "reps": "10-15"},
              {"id": "triceps", "series": 3, "reps": "10-15"}
            ]
          },
          "corrida": [
            {"semanas": [1, 4], "quarta": "30 min leves", "sabado": "45 min leves"},
            {"semanas": [5, 7], "quarta": "6x (2 min fortes + 2 min leves)", "sabado": "50 min leves"},
            {"semanas": [8, 8], "quarta": "25 min leves", "sabado": "30 min leves"},
            {"semanas": [9, 12], "quarta": "3x (8 min firmes + 3 min leves)", "sabado": "50 min leves"},
            {"semanas": [13, 13], "quarta": "20 min leves", "sabado": "30 min leves"}
          ]
        }
      ],
      "dieta": {
        "niveis": {
          "base": {"kcal": 1800, "extras": []},
          "manutencao": {"kcal": 2100, "extras": [{"refeicao": "almoco", "A": "80 g de arroz", "B": "70 g de macarrão"}, {"refeicao": "lanche", "A": "1 banana e 20 g de aveia", "B": "1 banana e 20 g de aveia"}]}
        },
        "refeicoes": [
          {
            "id": "cafe",
            "nome": "Café (pós-treino)",
            "A": {"itens": "2 ovos, 2 fatias de pão integral, 1 banana, 170 g de iogurte natural", "kcal": 455},
            "B": {"itens": "2 ovos, 50 g de goma de tapioca, 40 g de queijo minas, 150 g de mamão", "kcal": 430}
          },
          {
            "id": "almoco",
            "nome": "Almoço",
            "A": {"itens": "120 g de arroz, 100 g de feijão, 110 g de frango, salada e legumes, 1 colher de chá de azeite", "kcal": 495},
            "B": {"itens": "105 g de macarrão, 100 g de patinho moído, salada e legumes, 1 colher de chá de azeite", "kcal": 475}
          },
          {
            "id": "lanche",
            "nome": "Lanche",
            "A": {"itens": "25 g de whey, 200 ml de leite semidesnatado, 30 g de aveia, 1 maçã, 10 g de pasta de amendoim", "kcal": 445},
            "B": {"itens": "Sanduíche com 2 fatias de pão integral, 80 g de frango e 30 g de queijo minas, 1 banana", "kcal": 430}
          },
          {
            "id": "jantar",
            "nome": "Jantar",
            "A": {"itens": "100 g de patinho, 200 g de batata, salada e legumes, 1 colher de chá de azeite", "kcal": 410},
            "B": {"itens": "150 g de tilápia, 100 g de arroz, salada e legumes, 1 colher de chá de azeite", "kcal": 410}
          }
        ],
        "trocas": ["110 g de frango: 100 g de carne magra, 135 g de tilápia ou 1 lata e um quarto de atum.", "120 g de arroz: 120 g de mandioca, 200 g de batata-doce ou 105 g de macarrão."],
        "dicas": [
          "Se treinar em jejum incomodar, coma a banana do café antes do treino.",
          "Beba cerca de 2 a 2,5 litros de água por dia e durma 7 a 9 horas.",
          "Salada e legumes podem ser à vontade.",
          "Uma refeição livre por semana cabe no plano, sem compensar no dia seguinte."
        ]
      }
    }
  },
  "exercicios": {
    "agachamento": {
      "nome": "Agachamento ou hack",
      "musculos": "Quadríceps e glúteos",
      "movimento": "Lateral. Em pé, barra nas costas → quadril desce para trás até a coxa ficar paralela ao chão → sobe",
      "dica": "Joelhos na direção dos pés, calcanhares no chão"
    },
    "agachamento-frontal": {
      "nome": "Agachamento frontal ou hack",
      "musculos": "Quadríceps e core",
      "movimento": "Lateral. Barra na frente dos ombros, cotovelos altos → desce com tronco quase vertical → sobe",
      "dica": "Cotovelos altos durante todo o movimento"
    },
    "leg-press": {
      "nome": "Leg press",
      "musculos": "Quadríceps e glúteos",
      "movimento": "Lateral. Sentado reclinado, pés na plataforma, pernas estendidas → joelhos flexionam a 90° → empurra",
      "dica": "Não tire a lombar do encosto"
    },
    "leg-press-alto": {"nome": "Leg press com pés altos", "musculos": "Glúteos e posteriores", "movimento": "Igual ao leg press, com os pés na parte alta da plataforma", "dica": "Empurre com os calcanhares"},
    "mesa-flexora": {
      "nome": "Mesa flexora",
      "musculos": "Posteriores da coxa",
      "movimento": "Lateral. Deitado de bruços, pernas estendidas → calcanhares sobem em direção ao glúteo → volta",
      "dica": "Quadril colado no banco"
    },
    "cadeira-flexora": {"nome": "Cadeira flexora", "musculos": "Posteriores da coxa", "movimento": "Lateral. Sentado, pernas estendidas à frente → pés descem para baixo do assento → volta", "dica": "Volte devagar"},
    "cadeira-extensora": {"nome": "Cadeira extensora", "musculos": "Quadríceps", "movimento": "Lateral. Sentado, joelhos a 90° → pernas estendem à frente → volta", "dica": "Pause 1 segundo com a perna estendida"},
    "panturrilha-em-pe": {"nome": "Panturrilha em pé", "musculos": "Panturrilhas", "movimento": "Lateral. Ponta dos pés no degrau, calcanhares baixos → sobe na ponta dos pés → desce", "dica": "Use a amplitude completa"},
    "panturrilha-sentado": {"nome": "Panturrilha sentado", "musculos": "Panturrilhas", "movimento": "Lateral. Sentado, joelhos a 90° com carga sobre as coxas → calcanhares sobem → descem", "dica": "Pause no alto"},
    "prancha": {
      "nome": "Prancha",
      "musculos": "Core",
      "movimento": "Lateral. Posição fixa: antebraços e pontas dos pés no chão, corpo reto. Animar só a respiração e um cronômetro",
      "dica": "Não deixe o quadril cair"
    },
    "prancha-carga": {"nome": "Prancha com carga", "musculos": "Core", "movimento": "Igual à prancha, com uma anilha sobre as costas", "dica": "Contraia abdômen e glúteos"},
    "abdominal-polia": {
      "nome": "Abdominal na polia",
      "musculos": "Abdômen",
      "movimento": "Lateral. Ajoelhado, corda ao lado da cabeça → tronco enrola em direção às coxas → volta",
      "dica": "Enrole a coluna, sem puxar com os braços"
    },
    "elevacao-pernas": {"nome": "Elevação de pernas", "musculos": "Abdômen", "movimento": "Lateral. Pendurado ou apoiado, pernas para baixo → joelhos sobem até o quadril → descem", "dica": "Sem balançar o corpo"},
    "terra-romeno": {
      "nome": "Terra romeno",
      "musculos": "Posteriores e glúteos",
      "movimento": "Lateral. Em pé, barra junto às coxas → quadril vai para trás, barra desce rente à perna até o meio da canela → sobe",
      "dica": "Coluna neutra e joelhos quase fixos"
    },
    "terra": {
      "nome": "Levantamento terra",
      "musculos": "Posteriores, glúteos e costas",
      "movimento": "Lateral. Barra no chão, quadril baixo, coluna neutra → estende joelhos e quadril até ficar em pé → desce",
      "dica": "Barra sempre rente ao corpo"
    },
    "bulgaro": {"nome": "Búlgaro", "musculos": "Quadríceps e glúteos", "movimento": "Lateral. Pé de trás apoiado no banco, perna da frente estendida → joelho de trás desce → sobe", "dica": "Peso no pé da frente"},
    "passada": {
      "nome": "Passada",
      "musculos": "Quadríceps e glúteos",
      "movimento": "Lateral. Em pé → passo à frente e joelho de trás desce perto do chão → avança com a outra perna",
      "dica": "Tronco firme, passos longos"
    },
    "elevacao-pelvica": {
      "nome": "Elevação pélvica",
      "musculos": "Glúteos",
      "movimento": "Lateral. Costas apoiadas no banco, barra no quadril, quadril baixo → quadril sobe até alinhar com o tronco → desce",
      "dica": "Pause 1 segundo no alto"
    },
    "abdutora": {"nome": "Cadeira abdutora", "musculos": "Glúteo médio", "movimento": "Frontal. Sentado, joelhos juntos → joelhos se afastam → voltam", "dica": "Controle a volta"},
    "gluteo-polia": {"nome": "Glúteo na polia", "musculos": "Glúteos", "movimento": "Lateral. Em pé, caneleira presa à polia baixa → perna estende para trás → volta", "dica": "Sem arquear a lombar"},
    "subida-banco": {"nome": "Subida no banco", "musculos": "Quadríceps e glúteos", "movimento": "Lateral. Um pé sobre o banco → sobe até estender a perna → desce devagar", "dica": "Não dê impulso com o pé de baixo"},
    "supino-reto": {"nome": "Supino reto", "musculos": "Peito e tríceps", "movimento": "Lateral. Deitado no banco, barra com braços estendidos → desce até o peito → empurra", "dica": "Escápulas juntas, pés no chão"},
    "supino-halteres": {"nome": "Supino com halteres", "musculos": "Peito e tríceps", "movimento": "Igual ao supino reto, com halteres", "dica": "Halteres descem ao lado do peito"},
    "supino-inclinado-halteres": {
      "nome": "Supino inclinado com halteres",
      "musculos": "Peito superior e ombros",
      "movimento": "Lateral. Banco a 30°, halteres no alto → descem ao lado do peito → empurra",
      "dica": "Banco a cerca de 30°"
    },
    "supino-inclinado-barra": {
      "nome": "Supino inclinado com barra",
      "musculos": "Peito superior e ombros",
      "movimento": "Lateral. Banco a 30°, barra no alto → desce até a parte alta do peito → empurra",
      "dica": "Cotovelos levemente fechados"
    },
    "flexao": {
      "nome": "Flexão de braço (joelhos, se precisar)",
      "musculos": "Peito, tríceps e core",
      "movimento": "Lateral. Corpo reto, braços estendidos → peito desce perto do chão → empurra",
      "dica": "Corpo em linha reta"
    },
    "crucifixo-polia": {
      "nome": "Crucifixo na polia",
      "musculos": "Peito",
      "movimento": "Frontal. Braços abertos segurando os cabos → mãos se encontram à frente do peito → abrem",
      "dica": "Cotovelos levemente flexionados e fixos"
    },
    "desenvolvimento-halteres": {"nome": "Desenvolvimento com halteres", "musculos": "Ombros e tríceps", "movimento": "Frontal. Halteres na altura das orelhas → sobem acima da cabeça → descem", "dica": "Não arqueie a lombar"},
    "desenvolvimento-barra": {"nome": "Desenvolvimento com barra", "musculos": "Ombros e tríceps", "movimento": "Lateral. Barra na altura dos ombros → sobe acima da cabeça → desce", "dica": "Abdômen e glúteos contraídos"},
    "elevacao-lateral": {"nome": "Elevação lateral", "musculos": "Ombros", "movimento": "Frontal. Halteres ao lado do corpo → braços sobem até a altura dos ombros → descem", "dica": "Sem impulso do tronco"},
    "remada-baixa": {"nome": "Remada baixa", "musculos": "Costas e bíceps", "movimento": "Lateral. Sentado, braços estendidos no cabo → puxa até o abdômen → volta", "dica": "Leve os cotovelos para trás"},
    "remada-apoio": {
      "nome": "Remada com apoio no peito",
      "musculos": "Costas e bíceps",
      "movimento": "Lateral. Peito apoiado no banco inclinado, braços estendidos → cotovelos sobem para trás → descem",
      "dica": "Peito sempre no apoio"
    },
    "remada-curvada": {"nome": "Remada curvada", "musculos": "Costas e bíceps", "movimento": "Lateral. Tronco inclinado, barra com braços estendidos → puxa até o abdômen → desce", "dica": "Coluna neutra e tronco parado"},
    "remada-unilateral": {"nome": "Remada unilateral", "musculos": "Costas e bíceps", "movimento": "Lateral. Mão e joelho no banco, halter com braço estendido → puxa até a cintura → desce", "dica": "Não gire o tronco"},
    "puxada-neutra": {
      "nome": "Puxada neutra",
      "musculos": "Costas e bíceps",
      "movimento": "Frontal. Sentado, braços estendidos acima, palmas frente a frente → puxa até o alto do peito → volta",
      "dica": "Ombros longe das orelhas"
    },
    "puxada-frente": {"nome": "Puxada na frente", "musculos": "Costas e bíceps", "movimento": "Frontal. Sentado, pegada aberta na barra alta → puxa até o alto do peito → volta", "dica": "Peito aberto, sem balançar"},
    "barra-fixa": {"nome": "Barra fixa ou graviton", "musculos": "Costas e bíceps", "movimento": "Frontal. Pendurado com braços estendidos → queixo passa da barra → desce", "dica": "Desça até estender os braços"},
    "graviton": {"nome": "Barra fixa no graviton", "musculos": "Costas e bíceps", "movimento": "Igual à barra fixa, com os joelhos no apoio do aparelho", "dica": "Desça até estender os braços"},
    "rosca": {"nome": "Rosca direta", "musculos": "Bíceps", "movimento": "Lateral. Em pé, braços estendidos → cotovelos flexionam até o alto → desce", "dica": "Cotovelos parados ao lado do corpo"},
    "triceps": {"nome": "Tríceps na polia", "musculos": "Tríceps", "movimento": "Lateral. Em pé, cotovelos a 90° na polia alta → braços estendem para baixo → volta", "dica": "Cotovelos parados ao lado do corpo"},
    "corrida": {
      "nome": "Corrida",
      "musculos": "Cardio",
      "movimento": "Lateral. Ciclo de corrida contínuo, com chão em movimento",
      "dica": "Leve: dá para conversar. Firme: só frases curtas. Forte: só palavras soltas"
    },
    "caminhada": {"nome": "Caminhada", "musculos": "Cardio e recuperação", "movimento": "Lateral. Ciclo de caminhada contínuo", "dica": "Ritmo confortável"}
  }
};

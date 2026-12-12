import type { Cidade } from '../../lib/types';

/*
 * Criada em 08/12/2026 a pedido do Renato ("cria os próximos de Personal
 * Trainer em... escolhe 3 cidades boas, de maneira inteligente"). Entre os
 * municípios acima de 60 mil habitantes (Censo 2022) ainda sem página, é a
 * de sinal de busca mais forte: o Google completa "personal trainer canaa
 * dos carajas" e sugere várias academias com nome. Cidade de mineração com o
 * maior PIB per capita do Pará (FAPESPA, 2021).
 *
 * Fontes conferidas em 08/12/2026: IBGE/SIDRA (população 2022 e 2010; área e
 * densidade), IBGE localidades (região imediata de Parauapebas,
 * intermediária de Marabá); FAPESPA, Governo do Pará — Estatística
 * Municipal (lei de criação em 05/10/1994, instalação em 1997, limites,
 * distância de Belém, altitude, clima, IDHM 2010 de 0,673, PIB e PIB per
 * capita de 2021); Prefeitura (história do assentamento de 1982, nome,
 * minas de cobre, níquel e ferro, Parque Linear Zulmira Arrais da Silva,
 * Parque Linear Nilton Francisco de Souza, praça do Jardim Europa II,
 * Corrida da Mulher 2026, Complexo Poliesportivo Elson Ferreira Gomes,
 * Transcarajás). Academias por Wellhub + TotalPass na mesma rua; Skyfit só
 * pelo nome (o endereço diverge entre as plataformas); Smart Fit e Selfit
 * pelos sites oficiais (sem unidade; as mais próximas são de Marabá).
 * Fora: gentílico (IBGE "canaãnense" × Prefeitura "canaense"), "a maior mina
 * do mundo" (texto de 2017 da Prefeitura), normais do INMET (portal
 * bloqueado), bairros nobres/populares, Suprema, Atletica para Mulheres,
 * Sportfitness e Força e Forma (fonte única ou parceria encerrada), 3ª fase
 * do Parque Linear (em obra). Preço: mesma faixa de Parauapebas, vizinha
 * da mesma economia mineral.
 */
export const cidade: Cidade = {
  slug: 'canaa-dos-carajas-pa',
  nome: 'Canaã dos Carajás',
  uf: 'PA',
  estado: 'Pará',
  estadoSlug: 'para',
  regiao: 'Norte',
  tipo: 'cidade',

  populacao: 77079,
  populacaoAno: 2022,
  idhm: 0.673,
  idhmClasse: 'médio',

  resumoEconomico:
    'Canaã dos Carajás nasceu de um assentamento agrícola criado em 1982 e se separou de Parauapebas por lei estadual de 1994, segundo a Prefeitura e a FAPESPA. O nome junta a "terra prometida" dos evangélicos que povoaram o lugar e a Serra dos Carajás. A descoberta de cobre, níquel e ferro mudou a cidade: a mina do Sossego começou a operar em 2003. A população quase triplicou entre os Censos de 2010 e 2022, de 26.716 para 77.079 moradores, e o PIB per capita é o maior do Pará, segundo a FAPESPA (2021).',

  mercado:
    'Cidade nova e de renda alta puxada pela mineração, com academias espalhadas pelos bairros e uma rede de parques lineares recente. Não há Smart Fit nem Selfit no município: as unidades mais próximas das duas redes ficam em Marabá. Para quem trabalha em turno nas minas, o online e o atendimento em horários alternativos são o que encaixa o treino na escala.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Parque Linear Zulmira Arrais da Silva',
      descricao:
        'Inaugurado em dezembro de 2024 no bairro Jardim das Palmeiras, junto ao Lago dos Buritis: mais de 37 mil m² com lago, pistas de caminhada e ciclovias, segundo a Prefeitura.',
    },
    {
      nome: 'Parque Linear Nilton Francisco de Souza',
      descricao:
        'No bairro Ouro Preto, inaugurado em junho de 2025, com calçadas de três metros, ciclovias e quadras de areia com rede de vôlei, ao lado do Parque de Eventos.',
    },
    {
      nome: 'Praça do Jardim Europa II',
      descricao:
        'Inaugurada em outubro de 2026 no fim da Rua B20, com cerca de 11 mil m², pista de caminhada, ciclovia, academia ao ar livre, quadra poliesportiva e pista de skate.',
    },
  ],
  ciclovias:
    'As ciclovias da cidade ficam nos parques lineares do Jardim das Palmeiras e do Ouro Preto e na praça do Jardim Europa II, segundo a Prefeitura.',

  clima:
    'Clima equatorial úmido, com média anual em torno de 26 °C e cerca de 2.000 mm de chuva por ano, com três meses secos, segundo a FAPESPA. A altitude média é de 299 m.',
  climaTreino:
    'Calor e umidade o ano inteiro pedem treino cedo ou no fim da tarde e hidratação reforçada. Nos meses de chuva, tenha um plano coberto — academia ou treino em casa — para não perder a semana.',

  mobilidade:
    'A cidade fica a cerca de 765 km de Belém, pela estrada, segundo a FAPESPA, e faz divisa com Parauapebas, Curionópolis e Água Azul do Norte. A Transcarajás, de 120 km, liga Canaã e Parauapebas à BR-155, em Xinguara.',

  corridas: [
    {
      nome: 'Corrida da Mulher',
      descricao:
        'Prova de 5 km organizada pela Funcel, a fundação municipal de esporte. A 3ª edição foi em 8 de março de 2026, e as 800 vagas acabaram em menos de 40 minutos, segundo a Prefeitura.',
    },
  ],
  culturaEsportiva:
    'O esporte público tem a Corrida da Mulher, o Núcleo de Iniciação Esportiva para crianças e adolescentes de 6 a 17 anos e o Complexo Poliesportivo Elson Ferreira Gomes, com futsal, vôlei e handebol. Os parques lineares inaugurados desde 2024 tiraram a corrida das ruas: "antes, corríamos pelas ruas, o que era perigoso", disse um corredor à Prefeitura.',
  academias:
    'Pelo Wellhub e pelo TotalPass, na mesma rua, estão a Biofit Premium, na Rua Cumaru, no Centro; a Academia Atlhetica, na Avenida Antônio Benedito de Almeida; a Fisioforma, na Rua Flor de Minas; a Black Fitness, na Rua Cupiúba, no Nova Canaã; e a Lima Fitness, na Rodovia PA-160, na Vila Planalto. A Skyfit também tem unidade na cidade. Não há Smart Fit nem Selfit: as mais próximas ficam em Marabá.',

  academiasProximas: [
    { nome: 'Biofit Premium', detalhe: 'na Rua Cumaru, no Centro' },
    { nome: 'Academia Atlhetica', detalhe: 'na Avenida Antônio Benedito de Almeida' },
    { nome: 'Fisioforma', detalhe: 'na Rua Flor de Minas' },
    { nome: 'Black Fitness Academia', detalhe: 'na Rua Cupiúba, no Nova Canaã' },
    { nome: 'Lima Fitness', detalhe: 'na Rodovia PA-160, na Vila Planalto' },
    { nome: 'Skyfit Academia Canaã dos Carajás' },
  ],
  academiasVerificadasEm: '2026-12-08',

  destaquesFitness: [
    'Maior PIB per capita do Pará, segundo a FAPESPA (2021).',
    'Parques lineares com pista de caminhada e ciclovia, inaugurados desde 2024.',
    'Corrida da Mulher de 5 km com 800 vagas esgotadas em 40 minutos.',
    'População quase triplicou entre 2010 e 2022: cidade nova e em crescimento.',
  ],

  precos: {
    avulsaMin: 65,
    avulsaMax: 155,
    mensalMin: 330,
    mensalMax: 900,
    onlineMin: 160,
    onlineMax: 420,
  },

  conclusao:
    'Canaã dos Carajás cresceu rápido, com renda da mineração e parques novos para caminhar e pedalar. Escolher personal aqui começa pelo objetivo e pela escala de trabalho: academia do bairro, parque linear, casa ou online, no horário que o turno deixa livre.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Canaã dos Carajás?',
      resposta:
        'Não. Pelo localizador oficial da rede, não há unidade no município — nem em Parauapebas; as mais próximas ficam em Marabá. A Selfit também só tem Marabá na região. Em Canaã, a oferta é de academias locais e da Skyfit: pelo Wellhub e pelo TotalPass, Biofit Premium, Academia Atlhetica, Fisioforma, Black Fitness e Lima Fitness.',
    },
    {
      pergunta: 'Onde caminhar e correr em Canaã dos Carajás?',
      resposta:
        'Nos parques lineares: o Zulmira Arrais da Silva, no Jardim das Palmeiras, junto ao Lago dos Buritis, e o Nilton Francisco de Souza, no Ouro Preto, ambos com pista de caminhada e ciclovia, segundo a Prefeitura. A praça do Jardim Europa II tem pista de caminhada e academia ao ar livre.',
    },
    {
      pergunta: 'Dá para treinar com personal trabalhando em turno nas minas?',
      resposta:
        'Dá, mas o plano tem de seguir a escala, e não a semana comum. O jeito mais prático é fixar as sessões nos dias de folga e manter um treino curto de manutenção nos dias de trabalho, com o acompanhamento online ajustando a carga quando o turno muda.',
    },
    {
      pergunta: 'Há acompanhamento em Canaã dos Carajás para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Canaã dos Carajás, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou parque —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['parauapebas-pa', 'maraba-pa'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Canaã dos Carajás', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/1502152/v/93/p/2022' },
    { nome: 'IBGE — localidades: Canaã dos Carajás', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/1502152' },
    { nome: 'FAPESPA — Estatística Municipal de Canaã dos Carajás', url: 'https://www.fapespa.pa.gov.br/wp-content/uploads/2025/05/Canaa-dos-Carajas.pdf' },
    { nome: 'Prefeitura de Canaã dos Carajás — História', url: 'https://www.canaadoscarajas.pa.gov.br/novo/historia/' },
    { nome: 'Prefeitura de Canaã dos Carajás — Parque Linear Zulmira Arrais da Silva', url: 'https://www.canaadoscarajas.pa.gov.br/novo/prefeitura-inaugura-parque-linear-novo-espaco-de-lazer-canaense/' },
    { nome: 'Prefeitura de Canaã dos Carajás — Corrida da Mulher 2026', url: 'https://www.canaadoscarajas.pa.gov.br/novo/corrida-da-mulher-reune-800-participantes-e-celebra-o-protagonismo-feminino-em-canaa-dos-carajas/' },
  ],
  atualizadoEm: '2026-12-12',
};

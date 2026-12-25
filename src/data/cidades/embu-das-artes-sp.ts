import type { Cidade } from '../../lib/types';

export const cidade: Cidade = {
  slug: 'embu-das-artes-sp',
  nome: 'Embu das Artes',
  uf: 'SP',
  estado: 'São Paulo',
  estadoSlug: 'sao-paulo',
  regiao: 'Sudeste',
  gentilico: 'embuense',
  tipo: 'cidade',

  populacao: 250691,
  populacaoAno: 2022,
  idhm: 0.735,
  idhmClasse: 'alto',
  altitudeM: 775,

  resumoEconomico:
    'Estância turística da zona sudoeste da Região Metropolitana de São Paulo, Embu das Artes é nacionalmente conhecida pelo turismo de arte e artesanato em torno de seu centro histórico colonial. A tradicional Feira de Artes e Artesanato, realizada desde 1969 aos sábados, domingos e feriados, reúne centenas de expositores e atrai grande fluxo de visitantes, sustentando uma economia de comércio, gastronomia, ateliês, galerias e serviços ligados ao turismo cultural.',

  mercado:
    'O mercado fitness é principalmente de bairro, voltado a moradores e famílias, com academias de público amplo e estúdios menores. O perfil turístico e o forte movimento de fim de semana no centro histórico geram demanda complementar de bem-estar e atividade ao ar livre, e bairros residenciais mais tranquilos abrem espaço para o atendimento personalizado a domicílio.',

  bairrosNobres: ['Jardim Santa Emília', 'Jardim Vista Alegre', 'Centro', 'Jardim dos Pinheiros'],
  bairrosPopulares: ['Ressaca', 'Valo Verde', 'Pinheirinho', 'Jardim Independência'],

  parques: [
    {
      nome: 'Parque do Lago Francisco Rizzo',
      descricao:
        'Principal área verde da cidade, com lago, pista de caminhada e corrida, academia ao ar livre e espaços de lazer; é palco recorrente de corridas de rua e eventos esportivos do município.',
    },
    {
      nome: 'Centro Histórico e Largo dos Jesuítas',
      descricao:
        'Conjunto de ruas, largos e o Largo dos Jesuítas, com calçamento e arquitetura colonial; muito caminhável e procurado para caminhadas, sobretudo nos fins de semana de feira.',
    },
  ],
  ciclovias:
    'A malha cicloviária urbana ainda é pouco consolidada; o deslocamento por bicicleta concentra-se em vias locais e no entorno do Parque Francisco Rizzo.',

  clima:
    'O clima é tropical de altitude, ameno (cidade no planalto, a cerca de 775 m), com verões chuvosos e invernos secos e mais frios.',
  climaTreino:
    'O clima é favorável ao treino ao ar livre quase o ano todo, com atenção às manhãs frias de inverno e às pancadas de chuva no fim das tardes de verão.',

  mobilidade:
    'Embu das Artes fica a cerca de 28 a 30 km da capital e é servida pela Rodovia Régis Bittencourt (BR-116) e pelo Rodoanel Mário Covas (SP-021), com ligação rápida à zona oeste e sul de São Paulo. O transporte é majoritariamente por ônibus municipais e intermunicipais.',

  corridas: [
    {
      nome: 'Corrida de Aniversário de Embu das Artes',
      descricao:
        'Prova comemorativa do aniversário do município, com percurso de 5 km, tradicional no calendário esportivo local.',
    },
    {
      nome: 'Corrida Embu Folia',
      descricao:
        'Corrida de rua de 5 km realizada no período de Carnaval, com largada na região do Parque Francisco Rizzo.',
    },
  ],
  culturaEsportiva:
    'Há um calendário ativo de corridas de rua promovidas pela prefeitura e por equipes locais (provas de aniversário, Embu Folia e provas de fim de ano), além do uso intenso do Parque Francisco Rizzo para caminhada e atividade ao ar livre.',
  academias:
    'A oferta é predominantemente de academias de bairro e estúdios de menor porte voltados aos moradores, complementada pelo Parque Francisco Rizzo como principal espaço de treino outdoor da cidade.',
  academiasProximas: [
    { nome: 'Smart Fit', detalhe: 'unidades na Av. Rotary e na Av. João Paulo II' },
    { nome: 'Skyfit', detalhe: 'na Rua Augusto de Almeida Batista, nas Chácaras São Marcos' },
    {
      nome: 'Academia ao ar livre do Parque Francisco Rizzo',
      detalhe: 'gratuita, junto à pista de caminhada do parque',
    },
  ],
  academiasVerificadasEm: '2026-12-25',

  destaquesFitness: [
    'Parque do Lago Francisco Rizzo com pista de corrida, academia ao ar livre e eventos esportivos — principal polo de treino outdoor.',
    'Centro histórico colonial muito caminhável, com grande fluxo turístico nos fins de semana.',
    'Calendário consolidado de corridas de rua (aniversário da cidade, Embu Folia).',
    'Clima ameno de planalto, favorável à atividade ao ar livre quase o ano inteiro.',
  ],

  precos: {
    avulsaMin: 60,
    avulsaMax: 130,
    mensalMin: 300,
    mensalMax: 750,
    onlineMin: 150,
    onlineMax: 400,
  },

  conclusao:
    'Estância turística conhecida pela arte e pelo artesanato, Embu das Artes combina um centro histórico caminhável com o Parque Francisco Rizzo e um calendário ativo de corridas de rua. Para um personal trainer, a cidade oferece um mercado de bairro estável, demanda por treino ao ar livre e espaço para o atendimento personalizado em bairros residenciais tranquilos, a poucos minutos da capital.',

  /*
   * Prints de 30/09: autocompletar sem sugestões próprias; PAA com "qual o
   * valor de 1 hora de personal trainer?", "é vantajoso pagar um personal?",
   * "qual a diferença entre um personal trainer e um educador físico?" e "é
   * permitido cobrar taxa de personal trainer?". Resultados: Superprof e
   * Treinar.me. Registro completo em docs/intencoes-locais.md.
   */
  metaFoco: 'preco',
  faqsBusca: { precoMensal: true, taxaPersonal: 'academia' },

  faqsExtra: [
    {
      pergunta: 'Qual a diferença entre um personal trainer e um educador físico?',
      resposta:
        'Na prática, o personal trainer é um educador físico: a formação é a mesma. O que muda é o trabalho. Educador físico é a profissão, e ela aparece na academia — o professor que atende a sala inteira —, na escola e no clube; personal é quem, dentro dessa profissão, atende uma pessoa por vez, com plano próprio, acompanhamento de cada sessão e ajuste conforme a evolução. Por isso o preço é outro: a orientação na sala vem incluída na mensalidade da academia, e a do personal é paga à parte pela exclusividade.',
    },
    {
      pergunta: 'Onde costuma acontecer o treino com personal em Embu das Artes?',
      resposta:
        'Os três cenários mais comuns são o Parque do Lago Francisco Rizzo — com pista e academia ao ar livre gratuita, ideal para treino funcional com material portátil —, as academias de bairro e o atendimento em casa, forte nos bairros residenciais mais tranquilos, como Jardim Santa Emília e Jardim Vista Alegre. Aos fins de semana, quando o centro histórico lota com a feira, os moradores tendem a concentrar o treino nas manhãs ou nos bairros fora do circuito turístico.',
    },
    {
      pergunta: 'Qual perfil de treino é mais procurado na cidade?',
      resposta:
        'Predomina o público morador, com objetivos de saúde geral, emagrecimento e condicionamento — muitos aproveitando o calendário local de corridas de 5 km (aniversário da cidade, Embu Folia) como meta. O relevo de planalto e o clima ameno favorecem caminhada e corrida quase o ano todo, e o personal costuma usar o Parque Francisco Rizzo como base de treino ao ar livre.',
    },
    {
      pergunta: 'Quem tem dores ou limitações encontra acompanhamento em Embu das Artes?',
      resposta:
        'Encontra. O Montinho Personal, destacado pelo portal, tem formação complementar no treino de pessoas com dores e limitações musculoesqueléticas — e já conviveu com dores comuns da musculação na própria trajetória. A partir da base na região de Alphaville, na Grande São Paulo, o atendimento presencial em Embu das Artes pode ser combinado conforme agenda e local, e o acompanhamento online atende qualquer rotina. Treino adaptado não substitui tratamento: quadros clínicos pedem também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['taboao-da-serra-sp', 'cotia-sp', 'sao-paulo-sp'],

  capaArte: {
    src: '/capas-cidade/embu-das-artes-sp.webp',
    w: 1200,
    h: 1200,
    alt: 'Personal trainer em Embu das Artes (SP) em arte quadrada com a igreja do Largo dos Jesuítas, as bancas da feira de artes e artesanato e o treino em primeiro plano — Personal por Perto',
    legenda: 'Treino personalizado em Embu das Artes: movimento que transforma, com acompanhamento profissional na cidade da arte, a oeste da Grande São Paulo.',
  },
  fontes: [
    { nome: 'IBGE Cidades — Embu das Artes', url: 'https://cidades.ibge.gov.br/brasil/sp/embu-das-artes/panorama' },
    { nome: 'Prefeitura de Embu das Artes', url: 'https://cidadeembudasartes.sp.gov.br/' },
    { nome: 'Atlas Brasil — IDHM', url: 'https://www.atlasbrasil.org.br/' },
  ],
  fotoCorpo: {
    src: '/montinho/embu-das-artes-sp-foto.webp',
    alt: 'Montinho Personal de regata cinza em selfie no espelho, na área de halteres da academia — personal trainer destacado pelo portal para quem treina em Embu das Artes',
    legenda:
      'Treino em dia na área de halteres: a vivência prática que o Montinho Personal, destacado pelo portal, leva a quem treina em Embu das Artes.',
    w: 901,
    h: 1600,
  },
  atualizadoEm: '2026-12-25',
};

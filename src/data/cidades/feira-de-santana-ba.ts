import type { Cidade } from '../../lib/types';

export const cidade: Cidade = {
  slug: 'feira-de-santana-ba',
  nome: 'Feira de Santana',
  uf: 'BA',
  estado: 'Bahia',
  estadoSlug: 'bahia',
  regiao: 'Nordeste',
  gentilico: 'feirense',
  tipo: 'cidade',

  populacao: 616279,
  populacaoAno: 2022,
  idhm: 0.712,
  idhmClasse: 'alto',
  altitudeM: 234,

  resumoEconomico:
    'Segunda cidade mais populosa da Bahia, Feira de Santana é o maior entroncamento rodoviário do Norte/Nordeste, o que sustenta um forte setor de comércio, serviços e logística. Tem parque industrial relevante (o Centro Industrial do Subaé) e é um polo regional de saúde, educação e atacado para todo o interior baiano.',

  mercado:
    'A cidade tem a Smart Fit, com unidades em Capuchinhos e na Cidade Nova, e uma cultura crescente de corrida de rua, treino funcional e academias ao ar livre em praças e parques. Como polo regional, atende também a demanda de cidades vizinhas.',

  bairrosNobres: ['Santa Mônica', 'SIM', 'Muchila', 'Capuchinhos'],
  bairrosPopulares: ['Cidade Nova', 'Tomba', 'Sobradinho', 'George Américo'],

  parques: [
    {
      nome: 'Parque da Lagoa (Erivaldo Cerqueira)',
      descricao:
        'Com cerca de 24 mil m², tem pista de cooper, ciclovia, academia da saúde gratuita e áreas de ginástica, com vigilância da Guarda Municipal — espaço seguro e completo para treino.',
    },
    {
      nome: 'Parque da Lagoa Grande (Anel de Lagoas)',
      descricao:
        'Às margens da Avenida Eduardo Fróes da Motta, tem pista de caminhada e ciclovia de cerca de 2,3 km no entorno, com academias ao ar livre.',
    },
    {
      nome: 'Parque da Cidade',
      descricao:
        'Área verde tradicional com pista de caminhada e corrida e estrutura de lazer — espaço consagrado para a atividade física na cidade.',
    },
  ],
  ciclovias:
    'Há ciclovias e ciclofaixas em vias e parques, com destaque para o trecho de cerca de 2,3 km no Anel de Lagoas, integrando lazer e mobilidade.',

  clima:
    'O clima é de transição entre o semiárido e o tropical, quente o ano todo, com chuvas concentradas em alguns meses.',
  climaTreino:
    'O treino ao ar livre rende mais no início da manhã e no fim da tarde, com hidratação reforçada — os parques arborizados ajudam nos dias mais quentes.',

  mobilidade:
    'Como maior entroncamento rodoviário do Norte/Nordeste, Feira de Santana fica no cruzamento da BR-116, BR-101 e BR-324 (esta ligando a Salvador, a cerca de 110 km), com transporte por ônibus e Anel de Contorno.',

  corridas: [
    {
      nome: 'Meia Maratona de Feira de Santana',
      descricao:
        'Prova tradicional da cidade, com edições anuais que reúnem corredores de toda a região.',
    },
    {
      nome: 'Feira Night Run',
      descricao:
        'Corrida de rua noturna popular, parte de um calendário esportivo em crescimento.',
    },
  ],
  culturaEsportiva:
    'Feira de Santana tem forte tradição no futebol (com o Estádio Joia da Princesa) e uma cena ativa de corrida de rua e ciclismo, com uso intenso dos parques e das academias ao ar livre — um polo esportivo para o interior baiano.',
  academias:
    'A Smart Fit tem duas unidades abertas, conferidas no site da rede: na Rua Frei Aureliano Grottamari, em Capuchinhos, e na Avenida Fraga Maia, na Cidade Nova; as do SIM e da Mangabeira ainda não abriram. No setor público, a Prefeitura mantém a academia da saúde gratuita do Parque da Lagoa e 17 academias ao ar livre na zona urbana e na rural.',
  academiasProximas: [
    { nome: 'Smart Fit', detalhe: 'unidades em Capuchinhos (Rua Frei Aureliano Grottamari) e na Cidade Nova (Av. Fraga Maia)' },
    { nome: 'Academia da Saúde do Parque da Lagoa', detalhe: 'gratuita, na Avenida José Falcão; o parque fecha às segundas' },
  ],

  destaquesFitness: [
    'Polo regional do interior da Bahia, com Smart Fit em Capuchinhos e na Cidade Nova.',
    'Academia da saúde gratuita no Parque da Lagoa e 17 academias ao ar livre na cidade.',
    'Calendário consolidado de corridas de rua (Meia Maratona, Night Run).',
    'Clima quente que exige planejamento de horário e hidratação no treino ao ar livre.',
  ],

  precos: {
    avulsaMin: 60,
    avulsaMax: 140,
    mensalMin: 300,
    mensalMax: 820,
    onlineMin: 150,
    onlineMax: 390,
  },

  conclusao:
    'Maior entroncamento do Nordeste e polo regional de serviços, Feira de Santana tem boa estrutura pública e privada para treinar — dos parques com academia da saúde às redes de academia. Um personal trainer ajuda a aproveitar tudo isso com método, respeitando o clima quente e o seu objetivo.',

  faqsExtra: [
    {
      pergunta: 'Onde o personal costuma atender em Feira de Santana?',
      resposta:
        'O Parque da Lagoa — com pista de cooper, ciclovia, academia da saúde gratuita e vigilância da Guarda Municipal — é o espaço público mais completo, com o Anel de Lagoas somando 2,3 km de pista e o tradicional Parque da Cidade. Nas academias, a Smart Fit tem unidades em Capuchinhos e na Cidade Nova. O atendimento em casa cresce nos condomínios do SIM e do Santa Mônica.',
    },
    {
      pergunta: 'Moro em cidade vizinha a Feira de Santana — vale treinar lá?',
      resposta:
        'É o movimento natural da região: como maior polo do interior baiano, Feira concentra academias, estúdios e profissionais que atendem quem vem de cidades como São Gonçalo, Conceição da Feira e Santo Estêvão — muita gente resolve trabalho, estudo e treino na mesma ida. Para quem não quer depender do deslocamento, o caminho inverso também funciona: acompanhamento online com o plano adaptado à estrutura disponível na sua cidade, e a ida a Feira reservada ao que só o polo oferece.',
    },
    {
      pergunta: 'Há acompanhamento em Feira de Santana para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Feira de Santana, o formato é o acompanhamento online: treino adaptado à estrutura disponível (academia, casa ou parque), vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura — quadros clínicos pedem também médico ou fisioterapeuta.',
    },
  ],

  metaFoco: 'preco',
  faqsBusca: { precoMensal: true },

  vizinhas: ['serrinha-ba', 'jacobina-ba'],

  fontes: [
    { nome: 'IBGE Cidades — Feira de Santana', url: 'https://cidades.ibge.gov.br/brasil/ba/feira-de-santana/panorama' },
    { nome: 'Prefeitura de Feira de Santana', url: 'https://www.feiradesantana.ba.gov.br/' },
    { nome: 'Atlas Brasil — IDHM', url: 'https://www.atlasbrasil.org.br/' },
    { nome: 'IBGE — Regiões geográficas (2017): região intermediária de Feira de Santana', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/regioes-intermediarias/2910/municipios' },
  ],
  academiasVerificadasEm: '2026-10-29',
  atualizadoEm: '2026-12-03',
  capaArte: {
    src: '/capas-cidade/feira-de-santana-ba.webp',
    w: 1200,
    h: 675,
    alt:
      'Personal trainer em Feira de Santana (BA) em arte que une treino em dupla e referências reais da cidade — a catedral de torres gêmeas em meio às palmeiras e os prédios e vias do centro — Personal por Perto',
    legenda:
      'Treino personalizado em Feira de Santana: um plano feito para o seu corpo e a sua rotina, com acompanhamento profissional na cidade e região.',
  },
};

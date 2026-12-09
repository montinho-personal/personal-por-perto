import type { Cidade } from '../../lib/types';

/*
 * Criada em 09/12/2026 a pedido do Renato ("Quero seo local de cidade no
 * estilo personal trainer em..."; "Pode seguir com as 3 cidades"). Cidade de
 * 40 a 60 mil habitantes do Sudeste com sinal de busca local ("personal
 * trainer em mairinque sp" no autocompletar; Acqua, I9, Forma, Reforce,
 * Ellus, Lotus e CT em "academia mairinque") e Prefeitura acessível.
 *
 * Fontes conferidas em 09/12/2026: IBGE/SIDRA (população 2022, área e
 * densidade), IBGE localidades (região imediata e intermediária de Sorocaba),
 * IBGE Biblioteca (gentílico; distrito de 1908, município pela Lei 5.285 de
 * 18/02/1959, desmembrado de São Roque); Prefeitura ("A Cidade": fundação em
 * 27/10/1890 como Vila Mayrink, homenagem a Francisco de Paula Mayrink;
 * entroncamento da Sorocabana; estação de Victor Dubugras, primeira
 * arquitetura de concreto armado do Brasil; 70 km da capital pela Raposo
 * Tavares e Castello Branco; Trópico de Capricórnio; Rio Sorocaba e Represa
 * de Itupararanga; ponto mais alto de 993 m) e notícias (pista de caminhada
 * da Avenida Mitsuke, 2020; academia ao ar livre na Praça da Juventude, 2024;
 * ginásios Chiquinho Bertolini e Octaviano Corsi; Ritmos, atletismo e
 * Caminhada da Melhor Idade; Mayrink Run 2025 e 2026; Dona Catarina Run;
 * Pedala Mairinque; Movimenta Mairinque; reforma da estação, fechada ao
 * público em 12/2026). Academias por Wellhub + TotalPass com o mesmo
 * endereço; Smart Fit pelo sitemap oficial (sem unidade; as mais próximas
 * são de Itu, Sorocaba e Cotia).
 * Fora: altitude da sede (a Prefeitura dá 850 m e 900 m na mesma página),
 * clima (sem fonte oficial; INMET bloqueado no ambiente), ciclovia e trilhas
 * (sem registro oficial), Arena Lazer SP do Dona Catarina (em obra), bairro
 * de Acqua, Ellus e KVRA (as duas fontes divergem), I9 (número diferente),
 * Vital Fit (número só numa fonte), Reforce (rua diferente), Vida Plena (só
 * Wellhub), Granada, CASM e Inove (não achadas). A Represa de Itupararanga
 * não entra como lugar de banho: a Prefeitura publica alertas de afogamento.
 * Preço: entre Ibiúna e São Roque, vizinhas de porte e renda parecidos.
 */
export const cidade: Cidade = {
  slug: 'mairinque-sp',
  nome: 'Mairinque',
  uf: 'SP',
  estado: 'São Paulo',
  estadoSlug: 'sao-paulo',
  regiao: 'Sudeste',
  gentilico: 'mairinquense',
  tipo: 'cidade',

  populacao: 50027,
  populacaoAno: 2022,

  resumoEconomico:
    'Mairinque nasceu da ferrovia: fundada em 1890 como Vila Mayrink, em homenagem ao diretor da Estrada de Ferro Sorocabana, Francisco de Paula Mayrink, cresceu em volta do entroncamento da linha, segundo a Prefeitura. A estação, projetada pelo francês Victor Dubugras, é apontada como a primeira arquitetura de concreto armado do Brasil e está em reforma. Distrito de São Roque desde 1908, virou município em 1959, pelo IBGE, e tem 50.027 moradores pelo Censo 2022.',

  mercado:
    'Cidade da região de Sorocaba, a 70 km da capital, com academias de bairro, boxes de cross training e estúdios concentrados na Vila Sorocabana e no Centro. Não há Smart Fit no município: as unidades mais próximas ficam em Itu, Sorocaba e Cotia. O atendimento em casa, nas pistas públicas e o online completam o presencial.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Pista de caminhada da Avenida Mitsuke',
      descricao:
        'No canteiro central da avenida, no Jardim Cruzeiro, concluída pela Prefeitura em 2020 para caminhada e corrida.',
    },
    {
      nome: 'Praça da Juventude',
      descricao:
        'No Jardim Vitória, recebeu academia ao ar livre em 2024, com aparelhos instalados pela Prefeitura em duas etapas.',
    },
    {
      nome: 'Ginásio Municipal Chiquinho Bertolini',
      descricao:
        'Na Avenida 27 de Outubro, na Vila Sorocabana: sede das aulas gratuitas de Ritmos e de atletismo para crianças e adolescentes, e ponto de saída da Caminhada da Melhor Idade, segundo a Prefeitura.',
    },
    {
      nome: 'Horto Florestal',
      descricao:
        'Usado pela Prefeitura em caminhadas ecológicas e encontros de atividade física ao ar livre, como o Natureza em Movimento, de 2026.',
    },
  ],
  ciclovias:
    'A Prefeitura não registra ciclovia nem ciclofaixa. O pedal aparece em passeios apoiados por ela, como o Pedala Mairinque de 2025, com saída do Paço Municipal.',

  clima:
    'A Prefeitura não publica dados de clima. A cidade fica no planalto da região de Sorocaba, cortada ao norte pelo Trópico de Capricórnio, com relevo de serra: o ponto mais alto citado pela Prefeitura chega a 993 m, no caminho do bairro Moreiras.',
  climaTreino:
    'Com subidas de serra e estradas rurais, dá para variar o treino de corrida com morro. No verão, prefira o começo da manhã ou o fim da tarde e reforce a hidratação; no inverno, aqueça bem antes de acelerar.',

  mobilidade:
    'Mairinque fica a 70 km da capital, ligada pela Rodovia Raposo Tavares e servida também pela Castello Branco, segundo a Prefeitura. Faz parte da região imediata de Sorocaba, pelo IBGE, e tem divisa com Sorocaba, São Roque, Alumínio, Ibiúna e Itu.',

  corridas: [
    {
      nome: 'Mayrink Run',
      descricao:
        '5 km de corrida e 3 km de caminhada, com largada no estacionamento da Prefeitura; 1ª edição em 23/11/2025 e 2ª em 29/11/2026, com cerca de 400 participantes, segundo a Prefeitura.',
    },
    {
      nome: 'Dona Catarina Run',
      descricao:
        '4 km na Rodovia Mário Covas, em 15/02/2026, com apoio da Prefeitura.',
    },
  ],
  culturaEsportiva:
    'A Secretaria de Esporte e Lazer oferece aulas gratuitas de Ritmos nos ginásios Chiquinho Bertolini e Octaviano Corsi, atletismo de 8 a 17 anos de segunda a sexta e a Caminhada da Melhor Idade toda terça. Em 2025, o Movimenta Mairinque reuniu as academias da cidade num encontro no ginásio.',
  academias:
    'Pelo Wellhub e pelo TotalPass, com o mesmo endereço, estão a Forma Academia, na Avenida Francisco de Paula Mairinque, e o CrossFit Mairinque, na Rua Hugo Corazzari, ambos na Vila Sorocabana; o CT Sports Fitness MK, na Rua Dr. Gaspar Ricardo Júnior, e o Studio Ad10, na Rua Santos Dumont, no Centro; a Lotus Fit, na Avenida Milton Leite Cardoso, no Portal dos Pássaros; a Acqua Sports, na Rua Prodis; a Ellus Academia, na Rua João Antônio Ramos; e o KVRA Box. A Smart Fit não tem unidade no município.',

  academiasProximas: [
    { nome: 'Forma Academia', detalhe: 'na Avenida Francisco de Paula Mairinque, na Vila Sorocabana' },
    { nome: 'CrossFit Mairinque', detalhe: 'na Rua Hugo Corazzari, na Vila Sorocabana' },
    { nome: 'CT Sports Fitness MK', detalhe: 'na Rua Dr. Gaspar Ricardo Júnior, no Centro' },
    { nome: 'Studio Ad10', detalhe: 'na Rua Santos Dumont, no Centro' },
    { nome: 'Lotus Fit Academia', detalhe: 'na Avenida Milton Leite Cardoso, no Portal dos Pássaros' },
    { nome: 'Acqua Sports', detalhe: 'na Rua Prodis' },
    { nome: 'Ellus Academia', detalhe: 'na Rua João Antônio Ramos' },
    { nome: 'KVRA Box Mairinque' },
  ],
  academiasVerificadasEm: '2026-12-09',

  destaquesFitness: [
    'Pista de caminhada no canteiro da Avenida Mitsuke.',
    'Mayrink Run, corrida de rua da cidade, com duas edições.',
    'Aulas gratuitas de Ritmos e atletismo nos ginásios municipais.',
    'Cidade ferroviária, com a estação de Dubugras em reforma.',
  ],

  precos: {
    avulsaMin: 60,
    avulsaMax: 140,
    mensalMin: 300,
    mensalMax: 820,
    onlineMin: 140,
    onlineMax: 390,
  },

  conclusao:
    'Mairinque tem história de ferrovia, relevo de serra e uma rotina esportiva pública que cresceu nos últimos anos: pista na Avenida Mitsuke, academia ao ar livre, aulas nos ginásios e a Mayrink Run. Escolher personal aqui começa pelo objetivo e passa pelo formato: academia do bairro, box, casa, pista ou online.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Mairinque?',
      resposta:
        'Não. Pelo site oficial da rede, não há unidade em Mairinque, São Roque, Alumínio nem Ibiúna; as mais próximas ficam em Itu, Sorocaba e Cotia. Na cidade, o Wellhub e o TotalPass listam com o mesmo endereço academias como Forma, Lotus Fit, CT Sports Fitness MK, Ellus e Acqua Sports, além de boxes como o CrossFit Mairinque.',
    },
    {
      pergunta: 'Onde correr e caminhar em Mairinque?',
      resposta:
        'Na pista do canteiro central da Avenida Mitsuke, no Jardim Cruzeiro, concluída pela Prefeitura em 2020. Para quem gosta de prova, a Mayrink Run tem 5 km de corrida e 3 km de caminhada e chegou à 2ª edição em novembro de 2026; a Prefeitura também organiza a Caminhada da Melhor Idade toda terça, saindo do Ginásio Chiquinho Bertolini.',
    },
    {
      pergunta: 'Há acompanhamento em Mairinque para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Mairinque, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou a pista da Avenida Mitsuke —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['sao-roque-sp', 'sorocaba-sp', 'ibiuna-sp'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Mairinque', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/3528403/v/93/p/2022' },
    { nome: 'IBGE — localidades: Mairinque', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/3528403' },
    { nome: 'Prefeitura de Mairinque — A Cidade', url: 'https://www.mairinque.sp.gov.br/portal/servicos/1001/a-cidade/' },
    { nome: 'Prefeitura de Mairinque — Pista de caminhada da Avenida Mitsuke', url: 'https://www.mairinque.sp.gov.br/portal/noticias/0/3/1726/obras-da-pista-de-caminhada-da-avenida-mitsuke-sao-finalizadas' },
    { nome: 'Prefeitura de Mairinque — 2ª Mayrink Run', url: 'https://www.mairinque.sp.gov.br/portal/noticias/0/3/3902/' },
  ],
  atualizadoEm: '2026-12-09',
};

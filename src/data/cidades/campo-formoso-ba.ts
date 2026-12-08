import type { Cidade } from '../../lib/types';

/*
 * Criada em 08/12/2026 a pedido do Renato ("cria os próximos de Personal
 * Trainer em... escolhe 3 cidades boas, de maneira inteligente"). Entre os
 * municípios acima de 60 mil habitantes (Censo 2022) ainda sem página, entrou
 * pelos sinais de busca local (o Google sugere academias com nome em "academia
 * campo formoso") e pela Prefeitura acessível no ambiente. É o sinal mais
 * fraco das três de 08/12: "personal trainer campo formoso" não tem
 * autocompletar próprio — dito aqui para a leitura de 60 dias.
 *
 * Fontes conferidas em 08/12/2026: IBGE/SIDRA (população 2022, área,
 * densidade), IBGE localidades (região imediata de Senhor do Bonfim,
 * intermediária de Juazeiro; gentílico campo-formosense; vila em 1880 e
 * cidade em 1938); Prefeitura (história e emancipação, "cidade das
 * esmeraldas", feira do rato, Toca da Boa Vista, 406 km de Salvador e 26 km
 * de Senhor do Bonfim, municípios limítrofes, bioma Caatinga, Parque da
 * Cidade, Parque de Eventos, Praça Castro Alves, Estádio José Telesphoro,
 * Ginásio de Esportes, 1ª Corrida das Esmeraldas em 26/04/2026, Programa
 * Viver Bem, cicloturismo, Trilhão das Esmeraldas). Academias por Wellhub +
 * TotalPass na mesma rua (IVS Fitness; o número diverge, entra sem número);
 * Smart Fit pelo localizador oficial (sem unidade; a mais próxima é a de
 * Juazeiro, a cerca de 100 km).
 * Fora: população de 71.487 e área de 7.258 km² que a Prefeitura publica
 * (são estimativas antigas; vale o Censo 2022), mineração de cromo, rodovias
 * de acesso, IDHM (sem fonte aberta), normais do INMET (portal bloqueado no
 * ambiente), bairros nobres/populares, F5 Fitness, Top Fit e Academia da
 * Mulher (as páginas com esse nome são de outras cidades). Preço: mesma faixa
 * de Senhor do Bonfim, vizinha de porte igual.
 */
export const cidade: Cidade = {
  slug: 'campo-formoso-ba',
  nome: 'Campo Formoso',
  uf: 'BA',
  estado: 'Bahia',
  estadoSlug: 'bahia',
  regiao: 'Nordeste',
  gentilico: 'campo-formosense',
  tipo: 'cidade',

  populacao: 71377,
  populacaoAno: 2022,

  resumoEconomico:
    'Campo Formoso começou como aldeamento indígena, virou freguesia em 1682 e se emancipou de Senhor do Bonfim em 1880, segundo a Prefeitura; o IBGE registra a elevação a cidade em 1938. É conhecida como "cidade das esmeraldas" pelos garimpos do município, e a "feira do rato" reúne quem negocia as pedras da região. São 71.377 moradores num território de 7.162 km² no norte da Bahia, pelo Censo 2022 — menos de 10 habitantes por km².',

  mercado:
    'Cidade média do sertão norte baiano, com a vida concentrada na sede e um território enorme de distritos e povoados. Não há Smart Fit no município: a unidade mais próxima da rede fica em Juazeiro, a cerca de 100 km. A oferta é de academias locais, e o atendimento em casa e o online completam o presencial para quem mora longe do Centro.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Parque da Cidade',
      descricao:
        'Ponto de encontro da sede, usado pela Prefeitura como saída do cicloturismo de julho, que passa pela Praça da Matriz, pela Fonte da Antonica e pelo Monumento do Garimpeiro.',
    },
    {
      nome: 'Toca da Boa Vista',
      descricao:
        'No povoado de Pacuí, é a maior caverna conhecida do Brasil e da América do Sul, com 114 km de galerias mapeadas até 2020, segundo a Prefeitura. Não é lugar de treino, e sim de visita guiada.',
    },
  ],
  ciclovias:
    'A Prefeitura não registra ciclovia na sede. O pedal aparece em eventos, como o cicloturismo de julho pelos pontos históricos da cidade.',

  clima:
    'Campo Formoso fica no sertão norte da Bahia, em área de Caatinga, segundo a Prefeitura. As normais do INMET não abriram no ambiente, por isso a página não traz números de temperatura e chuva.',
  climaTreino:
    'No sertão, o sol do meio do dia pesa: o melhor horário para correr, pedalar e treinar ao ar livre é o começo da manhã ou o fim da tarde, com hidratação reforçada.',

  mobilidade:
    'A sede fica a 406 km de Salvador e a 26 km de Senhor do Bonfim, segundo a Prefeitura. O município faz divisa com Antônio Gonçalves, Jaguarari, Juazeiro, Mirangaba, Senhor do Bonfim, Sento Sé, Sobradinho e Umburanas.',

  corridas: [
    {
      nome: 'Corrida das Esmeraldas',
      descricao:
        'A 1ª edição foi em 26 de abril de 2026, com percursos de 3, 5 e 10 km, largada e chegada no Parque de Eventos e mais de 2 mil atletas do município e da região, segundo a Prefeitura. Confira se há edição nova antes de planejar.',
    },
  ],
  culturaEsportiva:
    'O calendário esportivo da Prefeitura tem a Corrida das Esmeraldas, o Campeonato Municipal de Futebol Amador no Estádio José Telesphoro, o campeonato de futsal no Ginásio de Esportes, os Jogos Escolares e o cicloturismo. O Programa Viver Bem, da Secretaria de Saúde, já levou caminhadas da Praça Adolfo Félix à Praça Castro Alves.',
  academias:
    'Pelo Wellhub e pelo TotalPass, na mesma rua, está a IVS Fitness, na Rua Afrânio Peixoto, no Centro. A Smart Fit não tem unidade no município; a mais próxima fica em Juazeiro.',

  academiasProximas: [{ nome: 'IVS Fitness', detalhe: 'na Rua Afrânio Peixoto, no Centro' }],
  academiasVerificadasEm: '2026-12-08',

  destaquesFitness: [
    'Corrida das Esmeraldas, de 3, 5 e 10 km, com mais de 2 mil atletas na 1ª edição.',
    'Programa Viver Bem, da Secretaria de Saúde, com caminhadas pelo Centro.',
    'Trilhão das Esmeraldas: mais de 250 participantes em cerca de 60 km pelas serras da região, em 2026.',
    'Estádio José Telesphoro e Ginásio de Esportes com campeonatos municipais.',
  ],

  precos: {
    avulsaMin: 45,
    avulsaMax: 110,
    mensalMin: 240,
    mensalMax: 680,
    onlineMin: 110,
    onlineMax: 340,
  },

  conclusao:
    'Campo Formoso tem esmeralda, caverna recordista e um calendário esportivo que já leva milhares de pessoas para a rua. Escolher personal aqui começa pelo objetivo — saúde, força ou a próxima Corrida das Esmeraldas — e passa pelo formato: academia do Centro, casa ou online.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Campo Formoso?',
      resposta:
        'Não. Pelo localizador oficial da rede, não há unidade no município; a mais próxima fica em Juazeiro, a cerca de 100 km. Em Campo Formoso, a oferta é de academias locais — pelo Wellhub e pelo TotalPass, a IVS Fitness, na Rua Afrânio Peixoto, no Centro.',
    },
    {
      pergunta: 'Tem corrida de rua em Campo Formoso?',
      resposta:
        'Tem. A 1ª Corrida das Esmeraldas foi em 26 de abril de 2026, com 3, 5 e 10 km e mais de 2 mil atletas, segundo a Prefeitura, com largada e chegada no Parque de Eventos.',
    },
    {
      pergunta: 'Há acompanhamento em Campo Formoso para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Campo Formoso, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou praça —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['senhor-do-bonfim-ba', 'juazeiro-ba'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Campo Formoso', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/2906006/v/93/p/2022' },
    { nome: 'IBGE — localidades: Campo Formoso', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/2906006' },
    { nome: 'Prefeitura de Campo Formoso — História', url: 'https://campoformoso.ba.gov.br/historia/' },
    { nome: 'Prefeitura de Campo Formoso — Como chegar', url: 'https://campoformoso.ba.gov.br/como-chegar/' },
    { nome: 'Prefeitura de Campo Formoso — Toca da Boa Vista', url: 'https://campoformoso.ba.gov.br/turismo/toca-da-boa-vista/' },
    { nome: 'Prefeitura de Campo Formoso — 1ª Corrida das Esmeraldas', url: 'https://campoformoso.ba.gov.br/2026/04/28/1a-corrida-das-esmeraldas-confirma-sucesso-com-mais-de-2-mil-participantes/' },
  ],
  atualizadoEm: '2026-12-08',
};

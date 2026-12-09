import type { Cidade } from '../../lib/types';

/*
 * Criada em 09/12/2026 a pedido do Renato ("Quero seo local de cidade no
 * estilo personal trainer em..."; "Pode seguir com as 3 cidades"). Cidade de
 * 40 a 60 mil habitantes do Sul com sinal de busca local ("personal
 * medianeira" no autocompletar) e Prefeitura acessível. O "As pessoas também
 * perguntam" da busca no celular, em Medianeira, pediu valor por hora e por
 * mês — por isso `metaFoco: 'preco'` e a FAQ de preço mensal.
 *
 * Fontes conferidas em 09/12/2026: IBGE/SIDRA (população 2022), IBGE
 * localidades (região imediata de Foz do Iguaçu, intermediária de Cascavel),
 * IBGE indicadores (gentílico); Prefeitura (histórico: colonização planejada
 * em 1949 pela Colonizadora Bento Gonçalves, missa de fundação em 24/10/1951,
 * município pela Lei 4.245 de 25/07/1960, instalado em 28/11/1961; nome de
 * Nossa Senhora Medianeira e "no meio" entre Foz e Cascavel; dados: 402 m de
 * altitude, BR-277 e PR-495; Secretaria de Esporte no Ginásio Antônio Lacerda
 * Braga; folder de turismo com o Parque 25 de Julho e o Morro da Salete;
 * Manual do Ciclista 2023, com cerca de 2 km de ciclovia e ciclofaixa;
 * Circuito de Corridas de Rua, com 376 atletas na Etapa de Aniversário de
 * 26/07/2026; Desafio Alex Malacarne de MTB, 11/2026; Rota da Fé, 36,3 km de
 * trilhas, 2021; relatório do plano de mobilidade de 2022, com Frimesa,
 * UTFPR e economia). Academias por Wellhub + TotalPass; Smart Fit pelo
 * localizador oficial (sem unidade; as mais próximas em Foz e Cascavel).
 * Fora: clima (sem fonte oficial; INMET bloqueado), distância em km até
 * Cascavel (sem fonte oficial), a de Foz (55 ou 60 km conforme o documento:
 * fica "cerca de 60 km"), Parque Ambiental da Pedreira (em obras), CEEM, Sesc
 * (sem endereço), número e bairro da Made In (só no TotalPass), Studio 7, PhD,
 * Combate, Move, Bulltech e Starfit (uma fonte só), 26fit, Superação,
 * Essence, Vitalizze, Cobra Arena e Bushido (não achadas). Sites da UTFPR,
 * Frimesa e Sesc bloqueados no ambiente. Preço: mesma faixa de Marechal
 * Cândido Rondon, do mesmo porte e região.
 */
export const cidade: Cidade = {
  slug: 'medianeira-pr',
  nome: 'Medianeira',
  uf: 'PR',
  estado: 'Paraná',
  estadoSlug: 'parana',
  regiao: 'Sul',
  gentilico: 'medianeirense',
  tipo: 'cidade',

  populacao: 54369,
  populacaoAno: 2022,

  resumoEconomico:
    'Medianeira foi planejada em 1949, em Bento Gonçalves (RS), por uma colonizadora gaúcha, e recebeu famílias de origem italiana e alemã a partir da missa de fundação, em 1951, segundo a Prefeitura. Virou município em 1960, desmembrada de Foz do Iguaçu, com um nome duplo: homenagem a Nossa Senhora Medianeira e referência à posição "no meio" entre Foz e Cascavel. A economia une soja, milho, leite e suínos à agroindústria — é sede da Frimesa —, e a cidade tem campus da UTFPR. São 54.369 moradores pelo Censo 2022.',

  mercado:
    'Polo do oeste do Paraná na BR-277, com academias de bairro, estúdios e um calendário de corrida e mountain bike puxado pela Prefeitura. Não há Smart Fit no município: as unidades mais próximas ficam em Foz do Iguaçu e Cascavel. O atendimento em casa, no parque e o online completam o presencial.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Parque 25 de Julho',
      descricao:
        'Num fundo de vale, no encontro dos rios Bolinha e Alegria: lagos, trilhas para caminhada, academia e playground, segundo o folder de turismo da Prefeitura. Foi largada de uma etapa noturna do circuito de corrida em 2023.',
    },
    {
      nome: 'Morro da Salete',
      descricao:
        'Mirante com escadaria de 234 degraus, com acesso também por estrada, de carro ou de bicicleta — bom para treino de subida.',
    },
    {
      nome: 'Praça Ângelo Darolt',
      descricao:
        'No "X" formado pelas avenidas centrais, foi largada da etapa da Independência do circuito de corrida em 2025.',
    },
  ],
  ciclovias:
    'Pelo Manual do Ciclista da Prefeitura (2023), a cidade tinha cerca de 2 km de estrutura: a ciclovia no canteiro da Avenida Brasil e a ciclofaixa da Avenida 24 de Outubro. Fora da cidade, a Rota da Fé soma 36,3 km de trilhas rurais, passando pelo Morro da Salete e pela Maralúcia, e o Desafio Alex Malacarne reúne o mountain bike da região.',

  clima:
    'A Prefeitura não publica dados de clima. A sede fica a 402 m de altitude, no oeste do Paraná, com ponto mais alto de 608 m no Espigão do Norte.',
  climaTreino:
    'No verão, prefira o começo da manhã ou o fim da tarde, como as largadas do circuito, às 7h, e reforce a hidratação. No inverno, as manhãs frias pedem aquecimento mais longo antes de acelerar.',

  mobilidade:
    'Medianeira fica na BR-277, entre Foz do Iguaçu, a cerca de 60 km, e Cascavel, e a cerca de 580 km de Curitiba, segundo a Prefeitura. Faz parte da região imediata de Foz do Iguaçu, pelo IBGE, e tem divisa com Missal, São Miguel do Iguaçu, Serranópolis do Iguaçu e Matelândia.',

  corridas: [
    {
      nome: 'Circuito de Corridas de Rua de Medianeira',
      descricao:
        'Etapas de 5 e 10 km ao longo do ano, organizadas pela Secretaria de Esporte; a Etapa de Aniversário de 26/07/2026 reuniu 376 atletas, segundo a Prefeitura.',
    },
    {
      nome: 'Desafio Alex Malacarne',
      descricao:
        'Mountain bike com XCM, XCO e cicloturismo, em 28 e 29/11/2026, com mais de 250 atletas, segundo a Prefeitura.',
    },
  ],
  culturaEsportiva:
    'A Secretaria Municipal de Esporte e Lazer funciona junto ao Ginásio Antônio Lacerda Braga, de onde larga a maior parte das etapas do Circuito de Corridas de Rua, com corrida kids gratuita. A cidade também tem projeto de vôlei de praia no Módulo Esportivo Teotônio Villela e a Rota da Fé, trilha de longo curso inaugurada em 2021.',
  academias:
    'Com o mesmo endereço no Wellhub e no TotalPass está a Femme Centro de Treinamento Feminino, na Rua Pará, no Centro. A Made In Academia aparece nas duas, na Rua Bahia. A Smart Fit não tem unidade no município.',

  academiasProximas: [
    { nome: 'Femme Centro de Treinamento Feminino', detalhe: 'na Rua Pará, no Centro' },
    { nome: 'Made In Academia', detalhe: 'na Rua Bahia' },
  ],
  academiasVerificadasEm: '2026-12-09',

  destaquesFitness: [
    'Circuito de Corridas de Rua com etapas de 5 e 10 km o ano todo.',
    'Parque 25 de Julho, com trilhas, lagos e academia.',
    'Escadaria de 234 degraus no Morro da Salete.',
    'Rota da Fé (36,3 km de trilhas) e mountain bike no Desafio Alex Malacarne.',
  ],

  precos: {
    avulsaMin: 55,
    avulsaMax: 120,
    mensalMin: 280,
    mensalMax: 720,
    onlineMin: 130,
    onlineMax: 350,
  },

  metaFoco: 'preco',
  faqsBusca: { precoMensal: true },

  conclusao:
    'Medianeira tem calendário de corrida o ano inteiro, parque com trilha no meio da cidade, uma escadaria de 234 degraus e trilhas rurais para o pedal. Escolher personal aqui começa pelo objetivo e passa pelo formato: academia, parque, casa ou online.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Medianeira?',
      resposta:
        'Não. Pelo localizador oficial da rede, as unidades mais próximas ficam em Foz do Iguaçu e em Cascavel. Na cidade, a Femme Centro de Treinamento Feminino, na Rua Pará, aparece com o mesmo endereço no Wellhub e no TotalPass, e a Made In Academia, na Rua Bahia, está nas duas plataformas.',
    },
    {
      pergunta: 'Onde correr e treinar ao ar livre em Medianeira?',
      resposta:
        'No Parque 25 de Julho, que tem trilhas para caminhada e academia, e na escadaria de 234 degraus do Morro da Salete, boa para treino de subida. Para quem quer prova, o Circuito de Corridas de Rua da Prefeitura tem etapas de 5 e 10 km ao longo do ano; a de aniversário, em julho de 2026, reuniu 376 atletas.',
    },
    {
      pergunta: 'Há acompanhamento em Medianeira para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Medianeira, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou o Parque 25 de Julho —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['foz-do-iguacu-pr', 'cascavel-pr', 'toledo-pr'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Medianeira', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/4115804/v/93/p/2022' },
    { nome: 'IBGE — localidades: Medianeira', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/4115804' },
    { nome: 'Prefeitura de Medianeira — Histórico', url: 'https://www.medianeira.pr.gov.br/?historico' },
    { nome: 'Prefeitura de Medianeira — Folder de turismo', url: 'https://www.medianeira.pr.gov.br/arquivos/desenvolvimento/turismo/Folder_Turismo_Medianeira.pdf' },
    { nome: 'Prefeitura de Medianeira — Etapa de Aniversário do Circuito de Corridas de Rua', url: 'https://www.medianeira.pr.gov.br/?noticia=11617' },
    { nome: 'Prefeitura de Medianeira — Manual do Ciclista', url: 'https://www.medianeira.pr.gov.br/arquivos/administracao/pmu/documentos/Manual%20do%20Ciclista.pdf' },
  ],
  atualizadoEm: '2026-12-09',
};

import type { Cidade } from '../../lib/types';

/*
 * Criada em 08/12/2026 a pedido do Renato ("cria os próximos de Personal
 * Trainer em... escolhe 3 cidades boas, de maneira inteligente"). Entre os
 * municípios acima de 60 mil habitantes (Censo 2022) ainda sem página, entrou
 * pelos sinais de busca local ("personal ibitinga" no autocompletar; Skyfit,
 * Panobianco e academias locais sugeridas em "academia ibitinga") e pela
 * Prefeitura acessível, com muito material de esporte.
 *
 * Fontes conferidas em 08/12/2026: IBGE/SIDRA (população 2022, área,
 * densidade), IBGE localidades (região imediata e intermediária de
 * Araraquara); Prefeitura (história: Capela da Água Quente por volta de
 * 1860, doação de 1870, distrito em 1885, emancipação em 4/7/1890, APA em
 * 1987, Estância Turística em 1992; gentílico ibitinguense; 350 km da
 * capital, Vale do Médio Tietê, 455 m de altitude, municípios limítrofes;
 * bordado desde os anos 1930, "Capital Nacional do Bordado", Feira do
 * Bordado desde 1974 e 50ª edição em 2026 com cerca de 180 mil visitantes;
 * Secretaria de Esporte e Lazer; Complexo Esportivo Municipal "Nicolão",
 * com pista de atletismo, academia ao ar livre e musculação; programas
 * esportivos municipais; academia adaptada na Praça da Vila Maria;
 * Pontal do Jacaré, no Rio Tietê). Academias por Wellhub + TotalPass com o
 * mesmo endereço; Smart Fit pelo localizador oficial (sem unidade; as mais
 * próximas são de Araraquara, Jaú e Bauru).
 * Fora: população de 60.353 que a Prefeitura publica (o Censo 2022 dá
 * 60.033), IDHM (sem fonte aberta), normais do INMET (portal bloqueado no
 * ambiente; o texto de clima é o da Prefeitura, sem números de chuva),
 * "represa" e "orla" (a Prefeitura fala em Rio Tietê, usina e Pontal do
 * Jacaré), corrida de rua municipal (só provas apoiadas, a última em 2019),
 * número do ginásio do Nicolão (261 × s/nº), Panobianco (só o Wellhub; o
 * TotalPass diz que a parceria acabou), Prime Forma Fit, Top Fit, Box
 * Evolution e RodCross (só Wellhub), Tribo e PhD (páginas de outras
 * cidades). Preço: mesma faixa de Jaú e Cruzeiro, de porte e região
 * parecidos.
 */
export const cidade: Cidade = {
  slug: 'ibitinga-sp',
  nome: 'Ibitinga',
  uf: 'SP',
  estado: 'São Paulo',
  estadoSlug: 'sao-paulo',
  regiao: 'Sudeste',
  gentilico: 'ibitinguense',
  tipo: 'cidade',

  populacao: 60033,
  populacaoAno: 2022,

  resumoEconomico:
    'Ibitinga nasceu por volta de 1860 como Capela da Água Quente, formada por famílias mineiras nos Campos de Araraquara, e se emancipou em 1890, segundo a Prefeitura. O bordado chegou nos anos 1930 e virou identidade: a cidade é conhecida como "Capital Nacional do Bordado", e a Feira do Bordado, criada em 1974, chegou à 50ª edição em 2026 com cerca de 180 mil visitantes. Estância Turística desde 1992, à margem do Rio Tietê, tem 60.033 moradores pelo Censo 2022.',

  mercado:
    'Cidade média do centro do estado, com academias de bairro, a Skyfit no Centro e um complexo esportivo municipal com pista de atletismo aberta à população. Não há Smart Fit no município: as unidades mais próximas da rede ficam em Araraquara, Jaú e Bauru. O atendimento em casa e o online completam o presencial.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Complexo Esportivo Municipal "Nicolão"',
      descricao:
        'Na Avenida Guido Isidoro Dall Acqua: pista de atletismo com iluminação de LED, aberta para caminhada e corrida, academia ao ar livre, quadras de areia e ginásio, segundo a Prefeitura. É onde se reúnem os programas esportivos municipais.',
    },
    {
      nome: 'Pontal do Jacaré',
      descricao:
        'Área de lazer à beira do Rio Tietê, com piso intertravado, parquinho, área coberta de 1.000 m² e atracadouro, segundo a Prefeitura.',
    },
    {
      nome: 'Praça da Vila Maria',
      descricao:
        'Tem academia com equipamentos de ginástica adaptada para pessoas com deficiência física, entregue pela Prefeitura em 2023, e pista de skate.',
    },
  ],
  ciclovias:
    'A Prefeitura não registra ciclovia urbana. O pedal aparece em eventos apoiados por ela, como o Pedal e Resenha, com saída do Nicolão e percursos de 12, 25 e 45 km, e no Ramal Centro Paulista do Caminho da Fé.',

  clima:
    'Clima quente, com inverno seco, segundo a Prefeitura, com temperaturas que vão de cerca de 5 °C a 32 °C ao longo do ano. A sede fica a cerca de 455 m de altitude, no Vale do Médio Tietê.',
  climaTreino:
    'O inverno seco é a melhor época para correr e pedalar, com manhãs frescas — aqueça bem antes de acelerar. No verão, prefira o começo da manhã ou o fim da tarde e reforce a hidratação.',

  mobilidade:
    'Ibitinga fica a cerca de 350 km da capital, segundo a Prefeitura, e faz divisa com Itápolis, Tabatinga, Nova Europa, Boa Esperança do Sul, Itajú, Iacanga e Borborema. A SP-331, Rodovia Deputado Victor Maida, liga a cidade a Nova Europa.',

  corridas: [],
  culturaEsportiva:
    'A Prefeitura mantém mais de 20 programas e projetos esportivos, como Vivendo a Melhor Idade, Atletas do Futuro (de 7 a 17 anos) e a academia ao ar livre do Nicolão, aberta a maiores de 16 anos. Em 2019, a Prefeitura registrava o grupo Amor Pela Corrida treinando de graça na pista do Nicolão.',
  academias:
    'Pelo Wellhub e pelo TotalPass, com o mesmo endereço, estão a Skyfit, na Rua Bom Jesus, e a L\'Equipe, na Rua Coronel Gereto, ambas no Centro; a London Fit, na Rua Oreste Russi, no Jardim Planalto; a Shalom Fit, na Avenida Engenheiro Ivanil Francischini, no Paineiras II; a Doro\'s Gym, na Avenida Jornalista Roque de Rosa, no Jardim Centenário; e a Academia Amorim, na Avenida Carolina Geretto Dall\'Acqua, no Izolina. A Smart Fit não tem unidade no município.',

  academiasProximas: [
    { nome: 'Skyfit Academia Ibitinga', detalhe: 'na Rua Bom Jesus, no Centro' },
    { nome: "Academia L'Equipe", detalhe: 'na Rua Coronel Gereto, no Centro' },
    { nome: 'Academia London Fit', detalhe: 'na Rua Oreste Russi, no Jardim Planalto' },
    { nome: 'Shalom Fit', detalhe: 'na Avenida Engenheiro Ivanil Francischini, no Paineiras II' },
    { nome: "Academia Doro's Gym", detalhe: 'na Avenida Jornalista Roque de Rosa, no Jardim Centenário' },
    { nome: 'Academia Amorim', detalhe: "na Avenida Carolina Geretto Dall'Acqua, no Izolina" },
  ],
  academiasVerificadasEm: '2026-12-08',

  destaquesFitness: [
    'Pista de atletismo pública e iluminada no Complexo Esportivo do Nicolão.',
    'Mais de 20 programas esportivos municipais, de crianças à terceira idade.',
    'Academia adaptada para pessoas com deficiência na Praça da Vila Maria.',
    'Estância Turística no Rio Tietê, com o Pontal do Jacaré.',
  ],

  precos: {
    avulsaMin: 55,
    avulsaMax: 125,
    mensalMin: 270,
    mensalMax: 740,
    onlineMin: 130,
    onlineMax: 370,
  },

  conclusao:
    'Ibitinga tem bordado, rio e uma estrutura pública de esporte rara para o seu porte: pista de atletismo aberta, academia ao ar livre e programas para todas as idades. Escolher personal aqui começa pelo objetivo e passa pelo formato: academia do bairro, Nicolão, casa ou online.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Ibitinga?',
      resposta:
        'Não. Pelo localizador oficial da rede, não há unidade no município; as mais próximas ficam em Araraquara, Jaú e Bauru. Em Ibitinga, a rede presente é a Skyfit, na Rua Bom Jesus, no Centro, ao lado de academias locais como L\'Equipe, London Fit, Shalom Fit, Doro\'s Gym e Amorim, pelo Wellhub e pelo TotalPass.',
    },
    {
      pergunta: 'Onde correr e caminhar em Ibitinga?',
      resposta:
        'Na pista de atletismo do Complexo Esportivo Municipal, o Nicolão, na Avenida Guido Isidoro Dall Acqua: a Prefeitura iluminou a pista com LED e a libera para caminhada e corrida, com academia ao ar livre ao lado. Em 2019, era lá que se reunia o grupo Amor Pela Corrida, com apoio da Prefeitura.',
    },
    {
      pergunta: 'Há acompanhamento em Ibitinga para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Ibitinga, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou a pista do Nicolão —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['araraquara-sp', 'matao-sp', 'taquaritinga-sp'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Ibitinga', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/3519600/v/93/p/2022' },
    { nome: 'IBGE — localidades: Ibitinga', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/3519600' },
    { nome: 'Prefeitura de Ibitinga — História', url: 'https://www.ibitinga.sp.gov.br/portal/servicos/1009/historia/' },
    { nome: 'Prefeitura de Ibitinga — Aspectos físicos', url: 'https://www.ibitinga.sp.gov.br/portal/servicos/1010/aspectos-fisicos/' },
    { nome: 'Prefeitura de Ibitinga — Feira do Bordado', url: 'https://www.ibitinga.sp.gov.br/portal/servicos/1087/feira-do-bordado-de-ibitinga/' },
    { nome: 'Prefeitura de Ibitinga — Reforma do Nicolão', url: 'https://www.ibitinga.sp.gov.br/portal/noticias/0/3/3048/nicolao-passa-por-reformas-no-ginasio-ganha-nova-academia-de-musculacao-e-implanta-outras-melhorias/' },
  ],
  atualizadoEm: '2026-12-08',
};

import type { Cidade } from '../../lib/types';

/*
 * Criada em 09/12/2026 a pedido do Renato ("Pode seguir com as 3 cidades").
 * Entrou no lugar de Armação dos Búzios, que já tinha página (buzios-rj), e
 * de Cabreúva, a primeira reserva, cuja Prefeitura responde 403 no ambiente.
 * Sinal de busca local: "personal campo novo do parecis" no autocompletar;
 * Impacto, Corpus, Avante, Treck Fit e Oficina do Corpo em "academia campo
 * novo do parecis"; a busca no celular, na cidade, trouxe visão de IA com os
 * três nomes do mapa e a pergunta "qual é o seu objetivo, a frequência e a
 * preferência por presencial ou consultoria?".
 *
 * Fontes conferidas em 09/12/2026: IBGE/SIDRA (população 2022; área colhida
 * de 2025 na tabela 5457), IBGE localidades (região imediata de Tangará da
 * Serra, intermediária de Cuiabá); Prefeitura (História: Rondon em 1907 e
 * Roosevelt em 1914, migrantes do Sul nos anos 1970, doação de 293 ha em
 * 1981, Lei 5.315 de 04/07/1988; Dados Gerais: desmembrado de Diamantino,
 * 384,5 km de Cuiabá por estrada, 570 m de altitude no Chapadão do Parecis,
 * limítrofes e rodovias; Localização: maior produtor nacional de milho pipoca;
 * notícias: ciclovia e pista da Rua Mutum, 06/2024, ciclovias das avenidas
 * Ceará e Maranhão, Corredor Esportivo Irmãos Martelli, Estádio Ary
 * Tomazelli, Cross Kids no Ginásio João Laurindo, Corrida Kids 2024 com 600
 * atletas, Corrida do Semeador 2025 com 300 participantes); site de turismo
 * da Prefeitura (seca de maio a setembro, Salto Utiariti com cerca de 98 m,
 * Salto Belo, Balneário Rio Verde). Academias por Wellhub + TotalPass com o
 * mesmo endereço; Smart Fit pelo localizador (sem unidade; a mais próxima,
 * em Lucas do Rio Verde).
 * Fora: origem do nome (a Prefeitura não explica), girassol (dado de 2015),
 * distância até Tangará (sem fonte oficial), parque ou lago urbano (não há
 * registro), clima em números (INMET bloqueado), Movitá (estúdio de pilates e
 * fisioterapia), Vo2 Crosstraining (só Wellhub), GK, Revanche e Boa Forma (não
 * achadas); Academia Impacto entra só pelo nome (as fontes dão ruas
 * diferentes). Preço: entre Sapezal e Tangará da Serra, vizinhas do mesmo
 * chapadão.
 */
export const cidade: Cidade = {
  slug: 'campo-novo-do-parecis-mt',
  nome: 'Campo Novo do Parecis',
  uf: 'MT',
  estado: 'Mato Grosso',
  estadoSlug: 'mato-grosso',
  regiao: 'Centro-Oeste',
  gentilico: 'camponovense',
  tipo: 'cidade',

  populacao: 45899,
  populacaoAno: 2022,

  resumoEconomico:
    'Rondon passou pela região em 1907, a caminho do Salto Utiariti, e voltou em 1914 com Theodore Roosevelt, mas a ocupação de verdade veio nos anos 1970, com famílias de migrantes do Sul, segundo a Prefeitura. A cidade se formou numa área doada em 1981 e virou município em 1988, desmembrada de Diamantino. No Chapadão do Parecis, vive do agro: em 2025, pelo IBGE, colheu 408 mil hectares de soja, 165 mil de milho e 150 mil de algodão. São 45.899 moradores pelo Censo 2022.',

  mercado:
    'Cidade do agro com academias concentradas no Centro, no Jardim Alvorada e no Olenka, boxes de cross training e studio de bike. Não há Smart Fit no município: a unidade mais próxima da rede fica em Lucas do Rio Verde. Para quem mora em fazenda ou trabalha em safra, o acompanhamento online e o treino em casa ganham peso.',

  bairrosNobres: [],
  bairrosPopulares: [],

  parques: [
    {
      nome: 'Ciclovia e pista de caminhada da Rua Mutum',
      descricao:
        'Com sinalização e iluminação concluídas pela Prefeitura em junho de 2024, é a principal pista urbana para caminhar, correr e pedalar.',
    },
    {
      nome: 'Corredor Esportivo Irmãos Martelli',
      descricao:
        'Na Avenida Mato Grosso, reúne quadras poliesportivas e parques infantis mantidos pela Secretaria de Esporte e Lazer.',
    },
    {
      nome: 'Balneário Rio Verde',
      descricao:
        'A 15 km do Centro, com quadras, caiaques e área de camping, segundo o site de turismo da Prefeitura.',
    },
  ],
  ciclovias:
    'Além da ciclovia da Rua Mutum, a Prefeitura abriu ciclovias e ciclofaixas nas avenidas Ceará e Maranhão em 2024. Fora da cidade, o turismo municipal organizou edições da Pedalada na Natureza em circuitos pelas aldeias.',

  clima:
    'O site de turismo da Prefeitura aponta a seca, entre maio e setembro, como a melhor época para atividades ao ar livre. A sede fica a cerca de 570 m de altitude, no Chapadão do Parecis.',
  climaTreino:
    'Na seca, o ar fica mais seco e o sol forte: treine cedo ou no fim da tarde e beba água antes de sentir sede. No período de chuvas, tenha um plano B em academia ou em casa para não perder a constância.',

  mobilidade:
    'Campo Novo do Parecis fica a 384,5 km de Cuiabá por estrada, servida pela BR-364 e pelas MT-235, MT-358 e MT-170, segundo a Prefeitura, e tem aeroporto municipal. Faz divisa com Tangará da Serra, Diamantino, Sapezal, Brasnorte, Nova Maringá e Nova Marilândia.',

  corridas: [
    {
      nome: 'Corrida do Semeador',
      descricao:
        'Prova da Secretaria de Esporte e Lazer, com cerca de 300 participantes em novembro de 2025, segundo a Prefeitura.',
    },
    {
      nome: 'Corrida Kids do Parecis',
      descricao:
        '2ª edição em junho de 2024, no Estádio Ary Tomazelli, com 600 atletas de até 17 anos, segundo a Prefeitura.',
    },
  ],
  culturaEsportiva:
    'A Secretaria de Esporte e Lazer mantém o Estádio Ary Tomazelli e os ginásios João Laurindo e Totó, oferece aulas gratuitas de Cross Kids para crianças de 7 a 14 anos e leva festivais esportivos aos bairros e distritos. A cidade vai sediar os Jogos Regionais Abertos e ficou com o título estadual do futsal feminino em 2025.',
  academias:
    'Pelo Wellhub e pelo TotalPass, com o mesmo endereço, estão a Corpus Academia, com unidades na Avenida Mato Grosso, no Centro, e na Avenida Amapá, no Olenka; o CT Avante, na Rua Cambará, a Treck Fit e a Oficina do Corpo, na Avenida Lions International, as três no Jardim Alvorada; o UP Cross Training, na Avenida Minas Gerais, no Olenka; e o Pedal House, também na Lions International. A Academia Impacto está nas duas plataformas, com endereços diferentes. A Smart Fit não tem unidade no município.',

  academiasProximas: [
    { nome: 'Corpus Academia (Centro)', detalhe: 'na Avenida Mato Grosso, no Centro' },
    { nome: 'Corpus Academia (Olenka)', detalhe: 'na Avenida Amapá, no Olenka' },
    { nome: 'CT Avante', detalhe: 'na Rua Cambará, no Jardim Alvorada' },
    { nome: 'Treck Fit', detalhe: 'na Avenida Lions International, no Jardim Alvorada' },
    { nome: 'Oficina do Corpo', detalhe: 'na Avenida Lions International, no Jardim Alvorada' },
    { nome: 'UP Cross Training', detalhe: 'na Avenida Minas Gerais, no Olenka' },
    { nome: 'Pedal House', detalhe: 'na Avenida Lions International, no Jardim Alvorada' },
    { nome: 'Academia Impacto' },
  ],
  academiasVerificadasEm: '2026-12-09',

  destaquesFitness: [
    'Ciclovia e pista de caminhada iluminada na Rua Mutum.',
    'Corrida do Semeador e Corrida Kids no calendário municipal.',
    'Salto Utiariti, cachoeira de cerca de 98 m, no roteiro de turismo.',
    'Seca de maio a setembro, a melhor época para treinar ao ar livre.',
  ],

  precos: {
    avulsaMin: 60,
    avulsaMax: 140,
    mensalMin: 300,
    mensalMax: 800,
    onlineMin: 140,
    onlineMax: 380,
  },

  conclusao:
    'Campo Novo do Parecis tem rotina de cidade do agro, ciclovias novas, calendário de corrida e cachoeiras para quem gosta de treinar ao ar livre. Escolher personal aqui começa pelo objetivo e pela frequência e passa pelo formato: academia, pista da Rua Mutum, casa ou online, que cabe na rotina de safra.',

  faqsExtra: [
    {
      pergunta: 'Tem Smart Fit em Campo Novo do Parecis?',
      resposta:
        'Não. Pelo localizador oficial da rede, a unidade mais próxima fica em Lucas do Rio Verde. Na cidade, o Wellhub e o TotalPass listam com o mesmo endereço a Corpus Academia (Centro e Olenka), o CT Avante, a Treck Fit, a Oficina do Corpo, o UP Cross Training e o Pedal House.',
    },
    {
      pergunta: 'Personal presencial ou consultoria online em Campo Novo do Parecis?',
      resposta:
        'Depende do objetivo, da frequência e da rotina. Presencial ajuda quem está começando ou precisa de correção de execução de perto, duas ou três vezes por semana. A consultoria online cabe melhor para quem tem horário irregular — comum em época de plantio e colheita — ou treina na fazenda: o treino chega no celular e se ajusta ao equipamento que você tem.',
    },
    {
      pergunta: 'Há acompanhamento em Campo Novo do Parecis para quem sente dores ou tem limitações?',
      resposta:
        'Há. O Montinho Personal, destacado pelo portal, tem cursos voltados ao treinamento de pessoas com dores e limitações musculoesqueléticas, além da vivência prática de mais de 20 anos de musculação. Para Campo Novo do Parecis, o formato é o acompanhamento online: treino adaptado à estrutura que você tem — academia, casa ou a pista da Rua Mutum —, vídeos de execução e ajustes contínuos. O trabalho é progressivo e sem promessa de cura: quadro clínico pede também médico ou fisioterapeuta.',
    },
  ],

  vizinhas: ['tangara-da-serra-mt', 'sapezal-mt', 'diamantino-mt'],

  fontes: [
    { nome: 'IBGE/SIDRA — Censo 2022, população de Campo Novo do Parecis', url: 'https://apisidra.ibge.gov.br/values/t/4709/n6/5102637/v/93/p/2022' },
    { nome: 'IBGE — localidades: Campo Novo do Parecis', url: 'https://servicodados.ibge.gov.br/api/v1/localidades/municipios/5102637' },
    { nome: 'IBGE/SIDRA — Produção agrícola 2025', url: 'https://apisidra.ibge.gov.br/values/t/5457/n6/5102637/v/216,8331/p/last%201/c782/allxt' },
    { nome: 'Prefeitura de Campo Novo do Parecis — História', url: 'https://www.camponovodoparecis.mt.gov.br/O-Municipio/Historia/' },
    { nome: 'Prefeitura de Campo Novo do Parecis — Dados Gerais', url: 'https://www.camponovodoparecis.mt.gov.br/O-Municipio/Dados-Gerais/' },
    { nome: 'Prefeitura de Campo Novo do Parecis — Ciclovia e pista da Rua Mutum', url: 'https://www.camponovodoparecis.mt.gov.br/Noticias/Sinalizacao-da-ciclovia-e-pista-de-caminhada-da-rua-mutum-e-finalizada-em-campo-novo-do-parecis-3051' },
    { nome: 'Prefeitura de Campo Novo do Parecis — Corrida do Semeador', url: 'https://www.camponovodoparecis.mt.gov.br/Noticias/Corrida-do-semeador-mobiliza-300-participantes-e-arrecada-700-kg-de-racao-para-entidades-3349' },
    { nome: 'Turismo de Campo Novo do Parecis — Sobre a cidade', url: 'https://turismo.camponovodoparecis.mt.gov.br/A-Cidade/Sobre-a-Cidade/' },
  ],
  atualizadoEm: '2026-12-09',
};

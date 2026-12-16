# Visão de IA do Google — quando o site é citado

Registro pedido no CLAUDE.md ("Estratégias de SEO com o SerpApi", item 2).
A rotina mensal (dia 16) repete as buscas principais e anota aqui; as
rotinas diárias anotam quando veem o site citado por acaso.

| data | busca (região) | o site é citado? | como |
|---|---|---|---|
| 20/11/2026 | "personal trainer conde pb" (João Pessoa, celular) | **sim, 1ª fonte** | `/personal-trainer/conde-pb/` ("Personal Trainer em Conde (PB): quanto custa e onde treinar"); a resposta abre com preço por aula e exemplo de 2 treinos por semana |
| 23/11/2026 | "mounjaro fraqueza" (São Paulo, celular) | **sim**, entre 12 fontes (7 são Instagram) | `/mounjaro-e-treino/fraqueza-para-treinar/`; a página não está nos 9 orgânicos. A resposta é lista de causas, o que ajuda e quando procurar o médico |
| 24/11/2026 | "mounjaro e musculação" (São Paulo, celular) | **sim**, última de 9 fontes | `/mounjaro-e-treino/mounjaro-e-musculacao/`; a página não está nos 8 orgânicos (Instagram domina). Resposta em listas: por que combinar e cuidados práticos |

## Buscas acompanhadas (rotina mensal, desde 16/12/2026)

| # | busca | região (celular) | página do site |
|---|---|---|---|
| 1 | quanto custa um personal trainer | São Paulo | `/guias/quanto-custa-personal-trainer/` |
| 2 | calculadora de pace | São Paulo | `/ferramentas/calculadora-de-pace/` |
| 3 | calculadora de percentual de gordura | São Paulo | `/ferramentas/calculadora-de-percentual-de-gordura/` |
| 4 | calculadora de proteína | São Paulo | `/ferramentas/calculadora-de-proteina/` |
| 5 | quantas calorias gasta uma caminhada | São Paulo | `/calorias/caminhada/` |
| 6 | mounjaro e musculação | São Paulo | `/mounjaro-e-treino/mounjaro-e-musculacao/` |
| 7 | personal trainer online funciona | São Paulo | `/guias/personal-online-funciona/` |
| 8 | personal trainer barueri | Barueri | `/personal-trainer/barueri-sp/` |
| 9 | personal trainer campinas | Campinas | `/personal-trainer/campinas-sp/` |
| 10 | personal trainer conde pb | João Pessoa (Conde não está na lista de locais) | `/personal-trainer/conde-pb/` |

Custo do mês: 14 pedidos no SerpApi (10 páginas e 4 visões de IA que vieram em duas etapas). O autocompletar não entra nesta rotina.

## Histórico

### 12/2026 (16/12)

| # | visão de IA | cita o site? | quem cita e como é a resposta | site nos orgânicos (celular) |
|---|---|---|---|---|
| 1 | sim (2 etapas) | não | Superprof (2 vezes), Smart Fit, MFIT, PersonalGO, Cronoshare, GetNinjas, Conecta Fitness, Instagram. A resposta é em **faixas de preço por formato**: hora-aula em SP de R$ 80 a 150, pacote 2 a 3 vezes por semana, online de R$ 90 a 350 e híbrido. Depois, lista "o que faz o valor subir ou cair" | fora dos primeiros |
| 2 | sim | não | Run Fun, Corrida Perfeita, Treinálise, YouTube, Ativo, Strava, temporun, Baixa Pace: blogs e apps de corrida | fora |
| 3 | sim | não | TreinoAI, Peterson Mendes, fabiotakai: só três fontes, todas calculadoras | fora |
| 4 | sim | não | Nestlé Nutre, Movie Fitness, Growth, Instagram, Obesimed, Avante Nestlé, Ocean Drop: marcas de suplemento e blogs | fora |
| 5 | sim | não | prometa.app.br, Omni Calculator, YouTube: calculadoras | fora |
| 6 | sim | **não** (em 24/11 citava) | TikTok, Clínica Bellit, Studio Medina, Instagram (3 vezes), CNN Brasil, Terra | fora |
| 7 | sim (2 etapas) | não | Wellhub, UOL, Instagram (2 vezes), Superprof, YouTube (3 vezes), Reddit. A resposta abre com "sim, funciona, se o profissional for habilitado" e separa dois formatos (consultoria por app e aula ao vivo por vídeo) | fora |
| 8 | sim (2 etapas) | não | uma fonte só, o site de um personal de Alphaville; a resposta é o perfil dele | fora |
| 9 | sim | não | Superprof, Treinar.me, Estúdio Actus, Instagram (3 vezes), sites de personais | fora |
| 10 | sim (2 etapas) | **sim, 1ª fonte** (como em 20/11) | a resposta abre com o preço da sessão avulsa (R$ 45 a 110), lista onde procurar e as academias locais e fecha com cuidados antes de fechar. Segue o formato da página de cidade | **3º** |

**Comparação com 11/2026:** é o primeiro mês com a lista fixa de buscas. Das três citações registradas em novembro, Conde continua (1ª fonte). "Mounjaro e musculação" perdeu a citação: agora a IA cita TikTok, Instagram, clínicas e portais. "Mounjaro fraqueza" não foi repetida.

O dado mais forte do mês é outro: **nas 9 buscas de guia, ferramenta e cidade grande, o site não aparece nos primeiros orgânicos do celular**. Só aparece na busca local pequena (Conde). A visão de IA cita quem já está no topo: marketplaces, calculadoras de nicho e redes sociais.

**Páginas a ajustar no formato da resposta citada:**

1. `/guias/quanto-custa-personal-trainer/`: abrir com as faixas **por formato** (hora-aula presencial, pacote de 2 a 3 vezes por semana, online, híbrido) numa tabela curta logo depois do lead, e logo em seguida "o que faz o valor subir ou cair". A página tem os números, mas espalhados pelo texto. Também responder "quanto custa 3x na semana", que aparece em 3 das 10 buscas.
2. `/guias/personal-online-funciona/`: primeira frase com o "sim, funciona, desde que…" e os dois formatos (consultoria por app e aula ao vivo) em lista logo no início. Sem citar registro profissional, pela regra do site.
3. `/mounjaro-e-treino/mounjaro-e-musculacao/`: perdeu a citação para vídeos e clínicas. Revisar quando chegar a vez na pauta, com resposta curta no topo ("pode treinar? sim, com…") e as PAA "O que o Mounjaro faz com os músculos?" e "Como não perder massa" linkando as páginas que já existem.
4. Calculadoras (pace, gordura, proteína, caminhada): a IA cita calculadoras e apps de nicho. Não há ajuste de formato óbvio; o problema é ranquear, não o formato.

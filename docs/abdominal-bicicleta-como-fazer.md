# Artigo: Abdominal bicicleta (`/musculacao/abdominal-bicicleta-como-fazer/`)

Item 14 da pauta (parte 1), 18.100 buscas/mês no Planejador (pauta do Montinho). Pedido
do Renato em 08/12/2026 ("pode criar os 3 próximos artigos"). Entrou no lugar do
videogame (item 12) e da prancha lateral (item 13): os dois já têm página no site do
Montinho (o do videogame é citado pela visão de IA de 08/12). Conferido: o site do
Montinho não tem abdominal bicicleta.

## Busca (SerpApi, 08/12/2026)

JSON em `docs/pesquisas/2026-12-08-abdominal-bicicleta-como-fazer/1.json`.
As buscas descartadas (videogame e prancha lateral) estão em
`docs/pesquisas/2026-12-08-descartadas-videogame-prancha-lateral/`.

**Formato:** Instagram, TotalPass, wikiHow, YouTube. Vídeo pesa; texto com passo a passo
claro tem espaço (os textos do topo são rasos).

**Visão de IA:** define (flexão + rotação + pedalar no ar), lista músculos (reto,
oblíquos, transverso, flexores do quadril), passo a passo em 5 itens, respiração e
cuidados (pescoço, lombar, gestante). Cita TotalPass, getfitcraft, Boa Forma, wikiHow,
YouTube, TikTok. O lead responde igual; o passo a passo tem 6 itens.

| sinal | onde entrou / por que ficou fora |
|---|---|
| AC "como fazer", "exercício", "em casa" | H2 "Como fazer, passo a passo" |
| AC "para que serve", "benefícios", "é bom"; PAA "Para que serve" | lead + FAQ |
| AC "trabalha quais músculos", "pega qual parte do abdômen"; OP "músculos" | H2 dos músculos (Crommert 2021) + FAQ |
| AC "controlado", "lento" | H2 "Devagar ou rápido?" |
| AC "em pé"; OP "para iniciantes" | H2 das versões + FAQ "em pé funciona?" |
| OP "emagrece" | H2 "perde barriga?" (Vispute 2011) + FAQ + bloco de percentual de gordura |
| OP "outro nome"; AC "no ar" | FAQ "outro nome" (bicycle crunch, bicicleta no ar) |
| PAA "O que trabalha mais o abdômen, bicicleta ou esteira?" | FAQ curta; o resto anotado em `docs/esteira-ou-bicicleta.md` |
| PAA "Como fazer abdominal na bike?", "Quantos minutos de bike por dia para perder barriga?" | ❌ sobre pedalar; anotado em `docs/esteira-ou-bicicleta.md` |
| AC "com peso"; OP "com peso", "máquina" | ❌ sem fonte; a progressão sem carga basta para o público |
| AC "gif", "solo" | ❌ formato de mídia, não texto |
| OP "abdominal infra", "abdominal remador" | ❌ viram pauta: itens 34 e 35 |
| Estudo da ACE de 2001 ("o melhor abdominal") | ❌ acefitness.org bloqueado no ambiente; não lido, não entra |

## Fontes (resumos no PubMed, 08/12/2026)

- Crommert 2021 — EMG com fio no músculo, curl-up com rotação: oblíquo interno mais
  ativo girando para o próprio lado, externo para o lado oposto; reto igual.
- Vispute 2011 — 24 sedentários, 7 exercícios abdominais 5×/semana por 6 semanas, dieta
  mantida: sem redução de gordura abdominal nem de cintura; resistência melhorou.

## Ferramenta no corpo

`percentual-de-gordura` no H2 "perde barriga?" — "se o objetivo é ver o abdômen, o
número que conta é o percentual de gordura". (`auditoria` já é o CTA do fim de
musculação.)
Sem capa (anotado em "Capas pendentes").

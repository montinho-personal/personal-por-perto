# Auditoria de usabilidade — persona "Juliana, iniciante, preocupada com preço"

**Site:** cópia local de Personal por Perto (http://127.0.0.1:4321, build estático)
**Data do teste:** 26/12/2026
**Aparelho emulado:** iPhone (390×844, `isMobile`, `hasTouch`, DPR 2, UA iPhone 13, pt-BR), Chromium via Playwright
**Rede:** só 127.0.0.1; YouTube, Instagram, WhatsApp e montinhopersonal.com.br foram bloqueados de propósito. Por isso os vídeos aparecem como caixa branca nos prints. Os links externos (wa.me, Instagram, site) foram lidos pelo `href`, sem abrir.
**Scripts:** `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/*.js`
**Prints:** `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/` (157 arquivos; os citados abaixo levam o caminho completo)

**Persona.** Juliana tem 34 anos, mora em São Paulo e é sedentária. Quer perder uns 10 kg e nunca teve personal. O preço é o que mais a preocupa, e ela usa iPhone. Chega pelo Google, com a busca "personal trainer são paulo preço", em `/personal-trainer/sao-paulo-sp/`, e tenta responder quatro perguntas:

1. Quanto custa?
2. Online funciona para mim?
3. Posso confiar na recomendação?
4. Com quem eu falo?

---

## Números-chave (medidos)

| Página | Altura (px) | Telas de celular | Palavras | `<details>` | Peso transferido |
|---|---|---|---|---|---|
| `/personal-trainer/sao-paulo-sp/` | 27.328 | **≈ 32** | 3.729 | 19 | 342 KB |
| `/guias/quanto-custa-personal-trainer/` | **123.897** | **≈ 147** | **10.684** | 17 | 501 KB (6.519 nós de DOM; tabela com 999 linhas) |
| `/ferramentas/presencial-ou-online/` | 15.531 | ≈ 18 | 2.555 | 5 | 172 KB |
| `/ferramentas/encontre-seu-personal-ideal/` | 11.377 | ≈ 13 | 1.751 | 5 | 167 KB |
| `/montinho-personal/` | 7.001 | ≈ 8 | 676 | 8 | 185 KB |
| `/como-avaliamos/` | 4.493 | ≈ 5 | 443 | 7 | 83 KB |
| `/` (home) | 17.712 | ≈ 21 | 1.515 | 13 | 286 KB |

- Nenhuma página tem rolagem lateral da página inteira (`scrollWidth = 390`).
- Todas carregaram localmente em menos de 350 ms.
- Nenhum erro de JavaScript apareceu. O único erro de console foi `net::ERR_FAILED`, causado pelo bloqueio de terceiros (iframe do YouTube).

### Página de São Paulo: onde está cada coisa que a Juliana procura

| O que ela procura | Onde aparece (px / % da página) | Rolagens de tela até lá |
|---|---|---|
| Preço (frase) | 294 px, no lead | **0** (1ª tela) |
| Preço (tabela) | 5.457 px (20%) | ≈ 6,5 |
| Preço online ("R$ 200 a partir de / mês") | ≈ 1.160 px (4%) | ≈ 1,4 |
| Um rosto real do profissional | 19.502 px (71%) | **≈ 23** |
| Botão de texto "Falar no WhatsApp" | 21.213 px (78%) | **≈ 25** |
| Botão flutuante de WhatsApp (círculo laranja, sem rótulo) | fixo desde o início | 0, mas **escondido atrás do banner de cookies** até ela aceitar ou recusar |

---

# (a) Jornada narrada

## 1. Chegada em `/personal-trainer/sao-paulo-sp/`

**Primeira tela, com o banner de cookies** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-tela1.png`)

O que ela vê:

- breadcrumb "Início › Cidades › São Paulo › São Paulo" (São Paulo repetido);
- eyebrow "GUIA DA CIDADE · SÃO PAULO";
- H1 "Personal Trainer em São Paulo (SP)";
- o lead: *"Contratar um personal trainer em São Paulo significa ter um treino desenhado para o seu objetivo, com acompanhamento de quem entende o ritmo da cidade — das academias e condomínios aos parques ao ar livre. Os valores variam de **R$ 80 a R$ 200** por aula avulsa, e o formato online costuma ser a opção mais acessível e flexível."*

O banner de cookies ocupa a parte de baixo da tela: 162 px de 844, ou **19% da tela**. Ele cobre o botão flutuante de WhatsApp (o botão fica em y = 780 e o banner começa em y = 682). O texto do banner é *"Usamos cookies essenciais para o funcionamento do site e, com a sua autorização, cookies analíticos…"*, com "Recusar" e "Aceitar" do mesmo tamanho. É um banner honesto e não manipula a escolha.

**O que ela entende em 5 segundos:**

- "É um guia sobre personal em SP."
- "Aula avulsa custa de R$ 80 a R$ 200." A pergunta da busca foi respondida.
- "Online é mais barato."

**O que fica sem resposta:** quem vai me atender? Isso aqui é um diretório de personais (o nome "Personal por Perto" promete isso) ou um texto? Não há nenhum botão no herói.

**Depois de aceitar os cookies** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-scroll-0.png`), aparecem três selos:

- "✔ Guia editorial independente"
- "✔ Dados locais reais e fontes oficiais"
- "✔ Atualizado em 22 de outubro de 2026"

O botão flutuante laranja com o ícone do WhatsApp aparece por cima da imagem de capa.

**Segunda tela** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-tela2.png` e `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-560.png`)

- **A capa** é uma arte com um casal de modelos: o homem veste camiseta "PERSONAL TRAINER", com a Ponte Estaiada ao fundo. Os textos dentro da imagem são ilegíveis no celular ("ATENDEMOS TODAS AS REGIÕES — Personal trainer perto de você, onde estiver em SP"). A Juliana tende a achar que aquele homem é o personal recomendado.
- **Números grandes:** "11.451.999 habitantes (Censo 2022)", "0,805 IDHM (muito alto)", "3+ espaços para treino citados" e **"R$ 200 a partir de / mês (online)"**. Esse último é o melhor dado da tela para ela. População e IDHM não servem para nada nessa decisão.
- O "3+ espaços" contradiz o mapa mais abaixo, que lista "10 espaços para treinar".

**Terceira tela** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-tela3.png`)

Começa "Panorama de São Paulo para quem treina": B3, Faria Lima, 388 km de metrô e um parágrafo de clima ("precipitação anual é de cerca de 1.658 mm"). A Juliana começa a pular.

**Rolagem até o preço** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-5400.png`)

A tabela "Quanto custa um personal trainer em São Paulo?" fica a cerca de 6,5 telas do topo e tem três linhas:

- avulsa: R$ 80–200;
- pacote 2–3x por semana: R$ 400–1.200;
- online: R$ 200–500.

A terceira coluna, "Melhor para", fica **cortada à direita**. A tabela tem 452 px de largura dentro de uma caixa de 356 px, com rolagem horizontal interna, e não há nenhum indicador de que dá para arrastar. No print aparecem só fragmentos ("Exp / ou / por").

Logo abaixo vêm dois cartões (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-6350.png`):

- "Calcular preço em São Paulo";
- "Ainda em dúvida entre presencial e online em São Paulo? **Responda 8 perguntas rápidas** … Fazer o teste de 1 minuto".

Mais abaixo, o mesmo teste é anunciado como "**Onze perguntas** indicam qual formato…" (y = 11.784). O teste real tem 11 perguntas.

Em seguida vem a frase *"Em São Paulo, o Montinho Personal, destacado pelo portal, atende no formato online, e o treino fica num aplicativo próprio"* e um vídeo vertical do YouTube que ocupa cerca de 600 px (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-6950.png`). No teste, o vídeo ficou em branco porque o YouTube foi bloqueado. No uso real ele carrega, mas **não há miniatura nem texto alternativo visível**. Em conexão ruim, é uma tela e meia em branco.

**A barra fixa aparece** perto do 25% da página (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-scroll-12000.png`), com o texto *"Sem saber quem chamar em São Paulo?"*, o botão "Fazer o teste" e um ×. O botão leva a `/ferramentas/encontre-seu-personal-ideal/` e não ao Montinho. O próprio HTML registra o motivo: `data-motivo="cidade dentro da área presencial: não faz sentido empurrar online"`. O × funciona e a barra não volta, nem depois de recarregar a página.

**Do meio para o fim da página:**

- Mapa fitness com 10 cartões e filtros, de 9.058 a 11.600 px: são cerca de 3 telas de academias e parques.
- O bloco "SEU PRÓXIMO PASSO — Presencial ou online: qual faz mais sentido para você?" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-11650.png`).
- Cartões por objetivo: "Emagrecimento … É a especialidade do acompanhamento online mais procurado por quem precisa de constância".
- Card do Instagram "Treina em São Paulo? Treine junto com o Montinho no Instagram" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-14420.png`).
- 13 FAQs fechadas.
- Bloco "PERSONAL POR PERTO RECOMENDA — Para quem procura acompanhamento online, o destaque é o Montinho Personal" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-18000.png` e `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-18800.png`).
- "Conclusão".
- O cartão do autor, "**Quem recomenda** — Montinho Personal", com a **primeira foto real dele** a 71% da página (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-19450.png`).
- "Fontes e transparência".
- O sumário "NESTE GUIA", que **só aparece a 76% da página**, depois do conteúdo que ele resume.
- O cartão "TREINO SOB MEDIDA — Quer um plano feito para você? Fale direto com o Montinho Personal… [Falar no WhatsApp]", a 78% da página (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-20950.png`).
- Widgets de "Guias importantes", "Cidades populares" e "Categorias" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-21400.png`).
- 11 bairros, 4 cidades vizinhas e o rodapé.

**FAQs que ela abriu** (toque real nos `<summary>`):

- *"Personal trainer online funciona para quem mora em São Paulo?"* → "Sim. … funciona bem para quem … **prefere treinar por conta própria com orientação profissional**." (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-faq-online.png`)
- *"Como encontrar personal trainer mais barato em São Paulo?"* → "Acompanhamento online, de R$ 200 a R$ 500 por mês, **para quem já sabe executar os exercícios**." A Juliana não sabe executar. Aqui ela entende que o online **não é para ela**.
- *"Existe personal em São Paulo para quem sente dores…?"* → "O Montinho Personal … **Com base na região de Alphaville**, … o atendimento presencial na capital pode ser combinado conforme agenda e local."

**Resultado:** ela sai da página sabendo o preço de mercado, mas sem saber quanto o Montinho cobra, sem saber se online serve para iniciante (a página sugere que não) e com uma pista contraditória sobre presencial: o texto principal diz "atende no formato online", mas uma FAQ escondida diz "presencial na capital pode ser combinado".

## 2. Guia de preço (`/guias/quanto-custa-personal-trainer/`)

Chegou pelo link "faixas de preço atualizadas" (y = 6.245 na página de São Paulo).

- **Primeira tela** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/preco-tela1.png`): o H1 é "Quanto custa um personal trainer?". A capa mostra um **modelo de academia diferente do Montinho real**, com a logo "MONTINHO PERSONAL TRAINER" e a etiqueta "INVESTIMENTO EM VOCÊ". Ela vai achar que aquele é o Montinho. Quando vir o avatar verdadeiro, 118.000 px depois, a "foto" não bate.
- **O lead é nacional:** "Na cidade brasileira típica … R$ 50 a R$ 120 … pacote R$ 260 e R$ 700 … online R$ 120 e R$ 360". Ela veio de São Paulo, onde os números são outros (80–200, 400–1.200, 200–500), e fica com dois conjuntos de preço na cabeça.
- A seção "Quanto custa por frequência" é útil: "3× por semana ≈ 13 sessões, R$ 20 – R$ 54 por sessão".
- **"Comparativo de preços por cidade"** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/preco-6300.png`): uma tabela de **985 cidades em ordem alfabética, sem busca nem filtro**, que vai de 6.299 a 114.559 px. São cerca de 128 telas de "Abaetetuba (PA)", "Abreu e Lima (PE)"… São Paulo está a 98.637 px (80% da página). A coluna **"Online", que é a que ela quer, fica cortada** (a tabela tem 432 px numa caixa de 356 px). Tudo o que vem depois da tabela (como economizar, FAQ, Montinho, calculadora) fica **inalcançável na prática**.
- **Tempo do teste:** o cartão "FERRAMENTA GRATUITA" diz "O teste responde isso em **três minutos**". A página de São Paulo dizia "1 minuto" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/preco-5900.png`).
- Um detalhe que pesa contra: "os extremos vão de R$ 35 a aula no interior a **R$ 250 em Alphaville**". A legenda do vídeo do fim diz "o Montinho Personal … presencial na região de Alphaville". A Juliana conclui: "ele é da região mais cara do Brasil".

## 3. Ferramenta "Presencial ou online" (`/ferramentas/presencial-ou-online/`)

- Promete "⏱ Cerca de 1 minuto · ✓ Sem cadastro · ✓ Resultado explicado". São **11 perguntas** e 13 toques.
- A pergunta 10 é de múltipla escolha ("Escolha até 3"), mas usa círculos de rádio. O botão "Continuar (1/3)" fica abaixo da dobra (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/polA-q10.png`).
- Ela completou o teste três vezes.

**Rodada A — Juliana "real", entrando pelo link sem cidade**

Respostas:

- "Nunca treinei de verdade"
- "Não saberia por onde começar"
- "Tenho bastante dúvida"
- "Frequentemente"
- "Não tenho certeza"
- "Emagrecer"
- "Às vezes seria difícil"
- "10 a 20 min"
- "Bastante"
- "Saber exatamente o que fazer"
- "É um fator decisivo"

Resultado (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/polA-resultado-1.png`):

- **"MELHOR ENCAIXE PARA VOCÊ — Personal presencial. Boa alternativa: Modelo híbrido."**
- *"Você disse que você não saberia por onde começar sozinho, você nunca treinou de verdade e você sente necessidade frequente…"* O "você" se repete três vezes e soa robótico.
- O bloco "Cuidado para o preço não decidir sozinho" é excelente e responde exatamente o medo dela.
- O bloco do Montinho é **"Sobre o Montinho, com transparência — O melhor encaixe para você é o acompanhamento presencial, e o Montinho Personal não atende presencialmente a sua região."** A ferramenta **não perguntou a cidade dela**: afirma uma coisa que não sabe. E ela mora em São Paulo, onde a página da cidade diz que o presencial "pode ser combinado".
- O texto promete "o próximo passo abaixo ajuda você a escolher bem um profissional aí perto". O que vem abaixo é a calculadora de preço e mais uma ferramenta. **Não existe nenhuma lista de profissionais.**

**Rodada A com `#c=sao-paulo-sp`** (o link real do bloco "SEU PRÓXIMO PASSO" da página de São Paulo):

- Mesmo resultado, "Personal presencial".
- O "Próximo passo" agora é *"vale ver o cenário de treino da sua região … [**Ver onde treinar em São Paulo**]"*. Esse botão **leva de volta à mesma página de 32 telas** de onde ela veio. É um laço.
- Depois vem um cartão escuro: *"**Quer conhecer o atendimento do Montinho?** O atendimento presencial do Montinho Personal, profissional ligado a este projeto, pode alcançar a sua região dependendo do ponto exato e do horário — vale confirmar antes de contar com isso. [Ver como funciona] Abre o WhatsApp com um resumo do seu resultado."* (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/polSP-bloco-montinho.png`)
- Esse cartão fica a ≈ 3.250 px do topo do resultado, cerca de 4 telas.
- Mensagem pré-preenchida: *"Oi, Montinho! Fiz o teste "presencial ou online" no Personal por Perto. / O resultado indicou que, pelo meu momento, supervisão presencial faz mais sentido — ainda preciso de supervisão para treinar com segurança. / Vi que o presencial talvez alcance a minha região e queria entender como funciona."* É uma boa mensagem.
- O botão diz "Ver como funciona", mas abre o WhatsApp. O rótulo não avisa; só a microcópia embaixo.

**Rodada B — Juliana "online-friendly"**

Respostas:

- "Estou começando"
- "Mais ou menos"
- "Em alguns"
- "Às vezes"
- "Provavelmente funcionaria"
- "Emagrecer"
- "Seria bastante difícil"
- "Nenhum"
- "Bastante"
- "Cobrança de constância"
- "É um fator decisivo"

Resultado:

- "Acompanhamento online" e *"O seu maior gargalo é flexibilidade. **Você já tem condições de treinar**…"*.
- Cartão *"Seu perfil combina com o acompanhamento online do Montinho — **Você já tem autonomia para treinar**…"*.
- Ela respondeu "Estou começando" e "Mais ou menos" e se sente **mal lida**.
- Mensagem do botão "Conhecer a consultoria online": *"…O resultado indicou acompanhamento online porque minha rotina muda muito…"*.

## 4. "Encontre seu personal ideal" (`/ferramentas/encontre-seu-personal-ideal/`, destino da barra fixa)

São 9 perguntas, e a última é "Onde você mora?". Com `#c=sao-paulo-sp`, o campo já vem preenchido com "São Paulo — SP".

Respostas:

- "Emagrecer"
- "Nunca treinei de verdade"
- "3 dias"
- "45 a 60 minutos"
- "Academia"
- "Não sei o que fazer no treino"
- "Não"
- "Que monte exatamente o que devo fazer"

**Resultado:**

- "Primeiros passos"
- "Formato recomendado: **Personal presencial**"
- "**Autonomia hoje 5**, Supervisão recomendada 95" (escala de 0 a 100)
- "ensinar execução com paciência, sem presumir que você já conhece os aparelhos"
- Ótimo conteúdo: "Seus próximos 3 passos", "Leve estas perguntas para a conversa com qualquer personal" e "Sinais de atenção".

O cartão do Montinho aparece a ≈ 4.900 px do topo do resultado, cerca de 6 telas (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/idealSP-bloco-montinho.png`):

> "**Compatibilidade: alta** — O Montinho combina com o seu perfil? Seu perfil combina bastante com a metodologia do Montinho: você precisa principalmente de planejamento, ajustes e acompanhamento constante, **e consegue executar seus treinos sozinho**."

Isso **contradiz a própria tela**, que acabou de dizer "Autonomia hoje 5" e "Personal presencial". Para a Juliana, a frase soa como "o teste foi feito para me vender".

A mensagem do WhatsApp ("Enviar meu resultado para o Montinho") é muito boa: objetivo, cidade, experiência, dias, tempo, local e dificuldade, e termina com *"O resultado indicou personal presencial e apontou boa compatibilidade com o seu trabalho."*

A barra fixa troca para "Próxima etapa: formato — [Ver próxima etapa]" e o "SEU PRÓXIMO PASSO" manda para "Presencial ou online?", que é o teste que ela já fez. São **ferramentas apontando umas para as outras**.

**Variação real de uso.** Ela tocou no campo pré-preenchido e digitou "São Paulo". O campo **não limpa nem seleciona o texto ao receber o foco**: virou "São Paulo — SPSão Paulo", com a opção "Não encontrei essa cidade — seguir sem informar" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/idealJ-cidade-sugestao.png`). Com o campo assim, o resultado disse *"Compatibilidade parcial … essa parte o Montinho não consegue cobrir na sua região, porque o atendimento presencial dele é limitado à **Grande São Paulo**"*. É absurdo para quem mora na capital. Quando ela entra sem `#c` e digita do zero, a sugestão "São Paulo — SP" aparece corretamente.

## 5. Calculadora (`/ferramentas/calculadora-preco-personal/#c=sao-paulo-sp`)

- O campo de cidade já vem preenchido.
- **Presencial 2×** → "Por mês R$ 400 a R$ 1.200 · Por sessão avulsa R$ 80 a R$ 200".
- **Online** → "R$ 200 a R$ 500".
- Aqui está a **divulgação mais clara do site inteiro**: *"O Montinho Personal é o profissional ligado a este portal — a indicação não é resultado editorial neutro. Esta estimativa é referência de mercado, não orçamento dele."*
- A mesma página admite: "Estimativa construída pela redação a partir do perfil da cidade …, **não de uma coleta de preços praticados**". Na página de São Paulo, o selo dizia "Dados locais reais".
- O botão de WhatsApp é "Conhecer o atendimento presencial do Montinho" / "Conhecer o acompanhamento do Montinho", com a mensagem *"Usei a calculadora de preço… Moro em São Paulo/SP e estou pensando em treinar 2× por semana…"*.
- O próximo passo sugerido é **mais uma ferramenta**: "Diagnóstico da Constância — Descobrir meu principal gargalo →".

## 6. `/montinho-personal/`

Prints: `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/mp-0.png` e `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/mp-700.png`.

- Eyebrow "RECOMENDAÇÃO EDITORIAL", H1 "Montinho Personal" e o botão "Conhecer o trabalho do Montinho Personal" (externo, `target=_blank`). **Não há botão de WhatsApp no corpo da página**, só o flutuante.
- Antes e depois: um adolescente com sobrepeso ao lado de um fisiculturista sem camisa, com o boné virado e uma selfie no espelho. Prova forte para homem jovem. Para a Juliana (mulher de 34 anos, meta de -10 kg), passa "não é o meu mundo" ou "vai pegar pesado".
- **Nenhum depoimento de aluno ou aluna.** Nenhum preço, nem "a partir de". Nenhum "como funciona" (passo 1, 2, 3). Nada sobre quem responde no WhatsApp, prazo de resposta, se existe avaliação inicial, se há período de teste ou cancelamento.
- "Para quem faz mais sentido" inclui "**Iniciantes que querem começar com segurança e orientação real**". A ferramenta do mesmo site diz que online pede autonomia. Ela não sabe em quem acreditar.
- A FAQ "O acompanhamento do Montinho é online?" responde "Sim. O foco é o acompanhamento online…". Não menciona o presencial em Alphaville e na capital que outras páginas citam.

## 7. `/como-avaliamos/`

- Critérios genéricos (habilitação, especialização, método, acompanhamento, prova de resultado, transparência) e *"Recomendação editorial não é propaganda — é uma opinião fundamentada"*.
- A FAQ "**O Personal por Perto cobra para recomendar profissionais?**" responde: *"As recomendações editoriais seguem critérios próprios … Eventuais parcerias comerciais são sinalizadas…"*. É uma **não-resposta**: não diz "sim" nem "não" e não diz que o portal é ligado ao Montinho.
- A página não mostra **como o Montinho foi avaliado** contra esses critérios: registro, depoimentos, casos.

## 8. Home e menu

- **Home, primeira tela** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/home-tela1-cookie.png`): "PORTAL EDITORIAL INDEPENDENTE", H1 "Encontre um personal trainer. Escolha com segurança." e o lead "reúne **busca local de profissionais** em centenas de cidades". Os botões são "**Falar no WhatsApp**" (preto, o primeiro), "Descobrir meu próximo passo" e "Ver cidades". O WhatsApp aparece antes de o site dizer com quem ela vai falar.
- A seguir: "Um guia, não um classificado — Em vez de listas pagas…" e "Somos um guia editorial independente. **Não vendemos pacotes de treino**…".
- **O melhor CTA do site está na home**, a 74% da página: *"Montinho Personal · Personal Trainer · especialista em emagrecimento — Quer um treino realmente feito para o seu objetivo? … Fala comigo no WhatsApp e a gente conversa, sem compromisso … **Resposta direta comigo, não com atendente automático** … Atendimento direto com o Montinho · resposta no seu tempo, sem compromisso."* É o único lugar que diz **quem responde**. Esse texto não existe na página de cidade, onde ela chegou.
- **Menu** (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/menu-aberto.png`): busca, "Encontrar Personal" (vai para o diretório de cidades), "Ferramentas", "Musculação", "Emagrecimento", "Mounjaro e Treino", "Guias", "Sobre" e, em laranja, "**Acompanhamento online**", que vai direto para o site externo do Montinho sem dizer que é ele. **Não há item "Preços".** Os alvos de toque têm 46 px, o que está bom. O menu é um dropdown sem fundo escurecido e a página continua rolando por baixo.
- **Busca no menu:**
  - "emagrecer iniciante" → nenhuma sugestão.
  - "preço" → sugere "Calculadora de Preço do Personal" e "Calculadora de whey". Com Enter, vai para `/personal-trainer/?q=preço` e mostra "**6 cidades encontradas**": Chapecó, Cornélio Procópio, Formosa do Rio Preto, Ouro Preto… É casamento difuso com "Preto" e "Procópio" (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/menu-busca-resultado.png`).

---

# (b) Pontos de atrito

| # | Página / local | Evidência | Severidade |
|---|---|---|---|
| 1 | Página de SP inteira | 27.328 px (≈ 32 telas). Primeiro rosto do profissional a 71%; primeiro botão de texto de WhatsApp a 78% (≈ 25 rolagens). | **Alta** |
| 2 | Guia de preço, "Comparativo de preços por cidade" | Tabela com 985 linhas, sem busca nem âncora para "São Paulo (SP)" (a 98.637 px). Página com 123.897 px e 10.684 palavras; FAQ, CTAs e o Montinho ficam depois de cerca de 128 telas de tabela. | **Alta** |
| 3 | Transparência contraditória (home, SP, sobre, como-avaliamos × ferramentas e calculadora) | "✔ Guia editorial independente", "PORTAL EDITORIAL INDEPENDENTE", "Não vendemos pacotes de treino" e "Recomendação editorial não é propaganda" **contra** "O Personal por Perto é um projeto de conteúdo ligado ao Montinho Personal" (presencial-ou-online) e "O Montinho Personal é o profissional ligado a este portal — a indicação não é resultado editorial neutro" (calculadora). A FAQ "cobra para recomendar?" foge da pergunta. | **Alta** (confiança) |
| 4 | Página de SP, cartão do autor | "**Quem recomenda** — Montinho Personal": o recomendado assina a recomendação de si mesmo. "Entre as opções analisadas … o portal destaca o Montinho" sem mostrar quais foram as outras opções. | **Alta** |
| 5 | "Encontre seu personal ideal", cartão do Montinho | "Autonomia hoje 5" e "Personal presencial" **e**, na mesma tela, "Compatibilidade: alta … consegue executar seus treinos sozinho". | **Alta** |
| 6 | "Presencial ou online", sem `#c` | "o Montinho Personal não atende presencialmente a sua região". A ferramenta nunca perguntou a cidade. | **Alta** |
| 7 | Mensagem central sobre online × iniciante | SP FAQ: "online … para quem já sabe executar os exercícios"; ferramentas: "online supõe que você consiga executar o treino sozinho"; `/montinho-personal/`: "Iniciantes que querem começar com segurança". Nenhuma explica **como** o Montinho cuida de iniciante a distância (vídeo? chamada? app com demonstração?). | **Alta** |
| 8 | Preço do Montinho | Não aparece em nenhuma página visitada, nem "a partir de", nem forma de pagamento. Ela tem faixa de mercado e nada do único profissional recomendado. | **Alta** |
| 9 | Presencial em SP: informação divergente | SP, texto principal: "atende no formato online". SP, FAQ de dores: "presencial na capital pode ser combinado". Ferramenta: "pode alcançar a sua região… vale confirmar". Ideal com cidade ruim: "limitado à Grande São Paulo". `/montinho-personal/`: só online. | **Média-alta** |
| 10 | Laços entre ferramentas | Presencial-ou-online → "Ver onde treinar em São Paulo" (volta à mesma página) / calculadora → "Diagnóstico da Constância" / ideal → "Presencial ou online?" (já feito). O "Meu Mapa do Treino" tem 7 etapas: a ferramenta vira o destino em vez de uma ponte para a conversa. | **Média** |
| 11 | Promessa "busca local de profissionais" / "Encontrar Personal" / "Personal por Perto" | Não existe lista de personais para contatar; o resultado presencial diz "ajuda você a escolher bem um profissional aí perto" e não entrega nenhum. | **Média-alta** |
| 12 | Números inconsistentes | "Responda 8 perguntas" × "Onze perguntas" (o real é 11); "teste de 1 minuto" × "três minutos"; "3+ espaços para treino citados" × "10 espaços"; "Dados locais reais" × "não de uma coleta de preços praticados". | **Média** |
| 13 | Dois conjuntos de preço | O guia nacional abre com R$ 50–120 / 260–700 / 120–360; SP usa R$ 80–200 / 400–1.200 / 200–500. O lead nacional não remete ao link da cidade. | **Média** |
| 14 | Tabelas cortadas no celular | SP: coluna "Melhor para" cortada (452 px em 356 px). Guia: coluna "Online" cortada (432 px em 356 px). Nenhuma sombra ou dica de arrastar. | **Média** |
| 15 | Banner de cookies | 19% da tela; cobre o WhatsApp flutuante na chegada. | **Baixa-média** |
| 16 | Botão flutuante de WhatsApp | Laranja (não o verde que se reconhece como WhatsApp), sem rótulo, 50×50; sobrepõe texto e botões, como o "Falar no WhatsApp" a 21.213 px (`/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/iniciante/shots/sp-wpp-cta-vs-sticky.png`) e o texto do cartão do autor. A mensagem é genérica ("Vim pelo Personal por Perto e quero saber como funciona a sua consultoria"), sem o contexto da página. | **Média** |
| 17 | Rótulos de CTA que escondem o destino | "Ver como funciona" e "Conhecer a consultoria online" abrem o WhatsApp; "Acompanhamento online" (menu) e "Conhecer o trabalho do Montinho Personal" abrem um site externo em outra aba, sem aviso. | **Média** |
| 18 | Mistura de destinos entre CTAs do Montinho | Na página de SP: site externo (3×), `/montinho-personal/` (5×), Instagram (4×), WhatsApp (2×). São cerca de 16 pontos de contato e ela não sabe qual é "o" caminho. | **Média** |
| 19 | Capas com modelos | O SP tem um casal de modelos de "PERSONAL TRAINER"; o guia de preço tem um modelo com a logo "MONTINHO". Ambos diferem do Montinho real (avatar e antes/depois). Ela se sente enganada quando percebe. | **Média** |
| 20 | Prova social de público feminino ou iniciante | Única prova: o antes/depois do próprio Montinho (selfie de fisiculturista). Nenhum depoimento, nem de aluna. O Instagram promete "antes e depois reais" mas isso fica fora do site. | **Média-alta** |
| 21 | Muro de texto irrelevante para a decisão | Panorama com B3, Faria Lima, CPTM, IDHM, clima (1.658 mm), São Silvestre e ciclovias de 731 km antes do preço; mapa com 10 cartões (≈ 3 telas). | **Média** |
| 22 | Blocos repetidos | O preço de SP aparece 7 vezes; o bio do Montinho ("mais de 20 anos… especializado em emagrecimento…") 3 vezes na mesma página; CTAs de Instagram 3 vezes. Na ferramenta, "O formato não determina a qualidade" aparece 2 vezes seguidas no resultado. | **Baixa-média** |
| 23 | Sumário "NESTE GUIA" no fim (76%) | Inútil no celular, porque deveria vir logo depois do herói. | **Baixa-média** |
| 24 | Vídeo do app | Iframe de 340×604 sem miniatura; enquanto carrega (ou sem rede) é uma tela e meia em branco. | **Baixa-média** |
| 25 | Campo de cidade no "Personal ideal" | Ao receber o foco não seleciona o texto pré-preenchido; digitar por cima gera "São Paulo — SPSão Paulo" e, daí, a mensagem errada "limitado à Grande São Paulo". | **Média** |
| 26 | Busca do menu | "preço" + Enter → lista de cidades com "Preto"; "emagrecer iniciante" → nada. | **Média** |
| 27 | Pergunta 10 do teste presencial/online | Múltipla escolha com ícone de rádio; "Continuar (1/3)" abaixo da dobra. | **Baixa** |
| 28 | Microtexto do resultado | "Você disse que você não saberia… você nunca treinou… e você sente…" | **Baixa** |
| 29 | Alvos de toque pequenos | 82 links ou botões com menos de 32 px de altura na página de SP. São links de texto em parágrafo e widgets (16–27 px), como "Como avaliamos", as fontes e os widgets laterais. O breadcrumb "São Paulo › São Paulo" tem 22 px. | **Baixa** |
| 30 | Jargão | "IDHM", "periodização de cargas", "NSCA", "ACSM", "anamnese", "BOFU" (só no HTML), "Full Body", "gargalo". | **Baixa** |
| 31 | Barra fixa × CTA do Montinho | Na página de SP, a barra ("Sem saber quem chamar em São Paulo? / Fazer o teste") e o WhatsApp flutuante disputam o mesmo canto. A barra empurra para mais um teste em vez de oferecer a conversa. | **Média** |

---

# (c) Momentos em que ela quis (ou não) falar com o Montinho

| # | Momento | Pensou em clicar? | Por quê |
|---|---|---|---|
| 1 | Chegada em SP, primeira tela | Não | Não há CTA visível. O WhatsApp flutuante está escondido pelo banner de cookies e ainda não existe "um Montinho" na cabeça dela. |
| 2 | Após aceitar os cookies, vê o círculo laranja | Não | Não sabe que é WhatsApp (a cor não é verde e não há rótulo) nem com quem falaria. "Vou cair num vendedor." |
| 3 | Lê "R$ 200 a partir de / mês (online)" | Curiosidade | "R$ 200 cabe no meu bolso"; mas de quem é esse preço? Não há botão ali. |
| 4 | Lê "o Montinho Personal … atende no formato online … aplicativo próprio" (≈ 25%) | Um pouco | O app parece prático, mas o vídeo não tem miniatura e nada diz preço ou se serve para iniciante. Sem botão ao lado. |
| 5 | FAQ "mais barato": online "para quem já sabe executar os exercícios" | **Desistiu do online** | Ela não sabe executar; a página a tirou do público do Montinho. |
| 6 | Bloco "PERSONAL POR PERTO RECOMENDA" (67–69%) | Quase | Os bullets "Foco claro em emagrecimento" atraem; mas o botão diz "Conhecer o trabalho" (site externo) e o texto fala "sem depender de estar em São Paulo" — ela está em São Paulo. |
| 7 | Cartão do autor "Quem recomenda: Montinho Personal" + "Ex-obeso: −40 kg" | **Interesse alto + desconfiança** | A história de −40 kg conecta com ela. Mas "Quem recomenda" é o próprio recomendado: "então é propaganda?". Os botões são "Seguir @montinho_personal" e "Conhecer o acompanhamento", não "falar". |
| 8 | "Quer um plano feito para você? … [Falar no WhatsApp]" (78%) | **Sim, quase clicou** | Primeiro convite explícito. Parou porque não sabe o preço nem o que acontece depois ("vão me pedir foto? vão me mandar pacote?") e porque o texto diz "acompanhamento online", que a FAQ disse não ser para iniciante. |
| 9 | Resultado do presencial-ou-online (sem cidade): "o Montinho … não atende presencialmente a sua região" | **Não** | O site disse que ele não serve para ela. |
| 10 | Mesmo resultado, vindo da página de SP: "pode alcançar a sua região… vale confirmar" | **Sim** | A mensagem pré-preenchida é boa e diz exatamente a situação dela; "Você lê antes de enviar" reduz o medo. O rótulo "Ver como funciona" engana um pouco. |
| 11 | "Encontre seu personal ideal": "Compatibilidade: alta … consegue executar seus treinos sozinho" | **Recuou** | "Eu acabei de dizer que nunca treinei; o teste puxa para ele de qualquer jeito." A mensagem automática é ótima, mas a frase quebrou a confiança. |
| 12 | Calculadora: "O Montinho Personal é o profissional ligado a este portal — a indicação não é resultado editorial neutro" | Ambíguo | A honestidade agrada, mas o "independente" do começo parece mentira em retrospecto. |
| 13 | `/montinho-personal/` | Não | Sem preço, sem passo a passo, sem depoimento de mulher iniciante, sem WhatsApp no corpo. O antes/depois de fisiculturista a intimida. |
| 14 | Home: "Resposta direta comigo, não com atendente automático … sem compromisso" | **Sim** | É o texto que responde à vergonha e ao medo de vendedor. Mas fica na home, a 74%, e ela chegou pela página de cidade. |

**Objeções que nenhum ponto de contato respondeu:**

- "Quanto o Montinho cobra?"
- "Online serve para quem nunca treinou? Como ele corrige minha execução?"
- "Tenho vergonha do meu corpo / de gravar vídeo."
- "O que acontece depois que eu mandar mensagem? É ele mesmo? Em quanto tempo responde? Tem avaliação inicial? Posso testar ou cancelar?"
- "Tem alguma aluna parecida comigo?"
- "Ele atende presencial na capital ou não?"

---

# (d) Sugestões de melhoria (cada uma ligada a evidência)

1. **Bloco de decisão no topo da página de cidade** (resolve atritos 1 e 21). Logo abaixo do lead, um cartão "Para quem está começando em São Paulo" com:
   - as três faixas de preço;
   - uma linha "Online com o Montinho: a partir de R$ X/mês" (se ele permitir publicar);
   - a foto real dele;
   - um botão "Falar com o Montinho no WhatsApp" com a microcópia da home ("Resposta direta comigo, não com atendente automático · sem compromisso").

   Hoje o rosto aparece a 71% e o botão a 78%.
2. **Unificar a transparência** (atritos 3 e 4). Trocar "Guia editorial independente" e "Não vendemos pacotes de treino" por uma frase única, a mesma em todas as páginas: "O Personal por Perto é ligado ao Montinho Personal, o único profissional que recomendamos — os preços e guias valem para qualquer personal." Trocar "Quem recomenda" por "Sobre o profissional recomendado". Responder "sim/não" à FAQ "cobra para recomendar?". A frase da calculadora já é o modelo.
3. **Coerência do cartão do Montinho com o resultado** (atrito 5). No "Encontre seu personal ideal", quando "Autonomia ≤ 30" ou o formato for "presencial", o cartão não pode dizer "consegue executar seus treinos sozinho". O texto deve vir do formato calculado, por exemplo: "Você precisa de alguém ensinando a execução. O Montinho faz isso a distância com X, ou presencial em Y — confirme no WhatsApp".
4. **Não afirmar região sem saber a região** (atrito 6). Sem `#c` e sem pergunta de cidade, trocar "não atende presencialmente a sua região" por "Se você está na Grande São Paulo, o presencial pode ser possível; fora dela, o online é o caminho". Melhor ainda: perguntar a cidade, como o outro teste faz.
5. **Responder "online serve para iniciante?"** (atritos 5, 7 e 20). Criar uma seção curta, que pode ser reutilizada em SP, em `/montinho-personal/` e no resultado dos testes: "Nunca treinei. Online funciona pra mim?", explicando como o Montinho conduz quem começa (vídeos de demonstração no app, correção por vídeo, primeira semana adaptada, presencial combinável em SP). Hoje três páginas dizem que não e uma diz que sim.
6. **Expectativas do clique no WhatsApp** (atrito 8 e objeções). Ao lado de todo botão de WhatsApp: "Quem responde: o próprio Montinho · Em quanto tempo: até X h · O que acontece: ele pergunta seu objetivo e rotina e manda a proposta · Sem compromisso". O texto já existe na home; levar para cidade, ferramentas e `/montinho-personal/`.
7. **Prova para o público dela** (atritos 19 e 20). Duas ou três histórias curtas de alunas iniciantes (com consentimento): idade, ponto de partida e o que mudou em quantos meses, sem promessa. Na página do Montinho, pôr ao lado do antes/depois dele uma foto atual "normal", de rosto. Substituir as capas com modelos ou deixar claro que é ilustração.
8. **Guia de preço utilizável no celular** (atrito 2). Trocar a tabela de 985 linhas por um campo "Digite sua cidade" (a calculadora já faz isso) e mostrar as 10 maiores cidades; o resto em página própria ou dentro de um `<details>`. Fazer a tabela ter rolagem lateral visível ou virar cartões no celular (atrito 14).
9. **CTA nos resultados das ferramentas antes do "próximo teste"** (atrito 10). No resultado, trocar "SEU PRÓXIMO PASSO: Diagnóstico da Constância / Presencial ou online?" pelo contato (WhatsApp com resumo) e por "procurar um presencial perto de você: checklist". Tirar o laço "Ver onde treinar em São Paulo" da página de origem.
10. **Um destino principal para o Montinho** (atritos 17 e 18). Definir WhatsApp como a ação primária e a página `/montinho-personal/` como secundária. Rótulos explícitos: "Falar com o Montinho no WhatsApp", "Ver o site do Montinho (abre outra aba)". No menu, "Acompanhamento online com o Montinho ↗".
11. **`/montinho-personal/` como página de decisão** (atrito 13 da tabela da seção c). Acrescentar preço ou faixa, um "como funciona em 3 passos", a seção "para iniciante", depoimentos, a FAQ de presencial em SP e um botão de WhatsApp no corpo.
12. **WhatsApp flutuante** (atritos 15 e 16). Usar o verde reconhecível ou um rótulo "Fale com o Montinho"; subir acima do banner de cookies ou esconder o banner enquanto ela rola; evitar a sobreposição com os botões (afastar ou esconder quando um CTA de WhatsApp está na tela); enviar uma mensagem com o contexto da página ("Vim pelo guia de São Paulo…", como o botão do cartão já faz).
13. **Corrigir os números contraditórios** (atrito 12): "8 perguntas" e "Onze perguntas" para o número real; "1 minuto" e "três minutos"; "3+ espaços" e "10 espaços"; "Dados locais reais" para "Estimativas de mercado".
14. **Encolher a página de cidade** (atritos 1, 21, 22 e 23). Colocar o panorama econômico, o clima e o mapa dentro de `<details>` ou abaixo do bloco de decisão; mover "NESTE GUIA" para depois do herói; uma só repetição do preço e do bio.
15. **Campo de cidade** (atrito 25): selecionar o texto ao receber o foco e mostrar um "×" para limpar.
16. **Busca do menu** (atrito 26): resultados de conteúdo (guias e ferramentas) antes de cidades; não casar "preço" com "Preto".
17. **Barra fixa** (atrito 31): para tráfego de "preço" numa cidade com presencial possível, testar "Quanto custa com o Montinho? Fale no WhatsApp" contra "Fazer o teste". O `data-track` já permite comparar.
18. **Microtexto e acessibilidade** (atritos 27–30): ícone de checkbox na pergunta múltipla; "Continuar" fixo no rodapé do cartão; remover os "você" repetidos; miniatura no vídeo; aumentar a área de toque dos links de widget para 44 px.

---

## Limitações do teste

- Terceiros bloqueados: os vídeos do YouTube aparecem como caixas brancas, e o WhatsApp, o Instagram e o site do Montinho foram avaliados só pelo `href` e pelo texto.
- Cópia local de build estático: o tempo de carga (menos de 350 ms) não representa a rede móvel real.
- Não foram verificados os eventos de GA4 nem o comportamento com o consentimento recusado.

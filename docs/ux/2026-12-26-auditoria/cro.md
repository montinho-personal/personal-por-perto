# Auditoria de CRO: do leitor do Personal por Perto à conversa com o Montinho

Data: 26/12/2026 · Build local servido em `http://127.0.0.1:4321` · Playwright Chromium, celular 390×844 (toque) e desktop 1280×900, rede de terceiros bloqueada.
Pergunta do dono: **"o que despertaria meu desejo para clicar nesse botão e ir até o Montinho?"**

---

## 0. Resumo em 10 linhas

1. **O maior vazamento não é de copy, é técnico.** Enquanto a pessoa não decide no aviso de cookies, o aviso **cobre o botão flutuante de WhatsApp** e **impede a sticky bar de abrir**. Nas 7 páginas testadas sem decisão de cookies, a sticky bar nunca abriu (0 de 51 posições de rolagem) e o botão flutuante ficou embaixo do aviso. Com a decisão tomada, a barra abre aos 26–28% da página, em 13–14 s. Quem ignora o aviso, e no celular é muita gente, não vê nenhum dos dois CTAs fixos, e também não aparece no GA4. Os ~19 cliques de WhatsApp por mês vêm só de quem aceitou cookies.
2. **Há muitos convites e nenhum desejo construído.** Uma cidade no celular tem **20 links do Montinho** (2 WhatsApp, 4 Instagram, 2 site, 7 para `/montinho-personal/`, 5 para "Como avaliamos"), espalhados em 6 blocos diferentes. Nenhum deles diz **o que a pessoa recebe, como funciona, quanto custa nem quem já conseguiu**.
3. **O botão principal do bloco "recomenda" leva ao site externo, não ao WhatsApp.** O destino que o dono mais quer (WhatsApp) aparece como primário só na caixa `WhatsAppCta`, que em artigo fica a 71–79% da página no celular e na cidade fica na sidebar, a 78–87%.
4. **A relação portal × Montinho é descrita de 5 jeitos que se contradizem**: "Portal editorial independente" (hero e rodapé), "Entre as opções analisadas… o portal destaca" (bloco recomenda), "recomendação editorial, não um anúncio" (LP), "o profissional ligado a este portal — não é um resultado editorial neutro" (CTA comercial), "o profissional que assina o conteúdo do portal" (calculadoras) e "**Quem recomenda**: Montinho Personal" (caixa do autor). O leitor atento desconfia, e é esse leitor que contrata.
5. **A melhor prova social do site está trancada em Alphaville.** A Vitrine de transformações (antes/depois e depoimentos reais de alunos, vindos do feed do Montinho) só aparece em 13 páginas da região presencial. A `/montinho-personal/` e as páginas de emagrecimento e Mounjaro, onde ela mais venderia, só mostram o antes/depois do próprio Montinho.
6. **A `/montinho-personal/` não é uma landing page.** Ela não tem WhatsApp no corpo (o único é o flutuante), não diz como funciona, não tem preço nem faixa, não tem depoimento de aluno nem resposta a objeções, e o título é "por que o portal recomenda" em vez de "o que você ganha".
7. **O ativo mais subestimado são as ferramentas.** Calculadoras e diagnósticos já mandam o resultado pronto para o WhatsApp ("Vim pela calculadora de proteína… A referência deu 110 a 155 g por dia…"). Esse é o melhor formato de CTA do site (específico, útil, sem cara de anúncio) e deveria virar o padrão.
8. **O guia de preço, a página de maior intenção comercial, esconde o Montinho a 93–98% de uma página com 123.897 px no celular** (11.635 palavras e 1.017 links de cidade). Ninguém chega lá.
9. **Quick wins de maior retorno:** (a) aviso de cookies que não cobre o WhatsApp e não trava a sticky; (b) bloco "recomenda" com WhatsApp como primário e mensagem contextual; (c) uma frase de transparência única e honesta; (d) a `/montinho-personal/` com "como funciona + para quem + depoimentos + WhatsApp no topo"; (e) um bloco de preço do Montinho logo depois da primeira tabela do guia de preço.
10. **Medição:** o `clique_elemento` já registra região, papel, destino e rolagem. Falta dar um `data-track` estável a cada bloco do Montinho para comparar um bloco com outro, e criar um funil "ferramenta concluída → WhatsApp".

---

## 1. Método

- Script `medir.js`: em 13 páginas × 2 telas, inventaria todo link para `wa.me`, `instagram.com`, `montinhopersonal.com.br`, `/montinho-personal/` e `/como-avaliamos/`, com bloco de origem, posição (% da altura da página), área visível e mensagem pré-preenchida. Saída: `medicao.json`.
- Script `rolar.js`: rolagem lenta e humana em 7 páginas (passos de 2%, ~0,9 s por passo), **com e sem decisão de cookies**, registrando quando a sticky bar e o slide-in abrem e o que dizem. Saída: `rolagem.json` e prints `rolar-*-sticky.png` / `rolar-*-slidein.png`.
- Script `blocos.js`: print e texto de cada bloco de conversão e texto integral da `/montinho-personal/` e de `/como-avaliamos/`.
- Leitura do código (sem editar): `CtaMontinho`, `ContextualCta`, `WhatsAppCta`, `WhatsAppFloat`, `StickyBar`, `SlideIn`, `AutorMontinho`, `InstagramFollow`, `Transformacao`, `VitrineTransformacoes`, `FerramentaCta`, `Header`, `Sidebar`, `Base.astro` (aviso de cookies e eventos), `lib/{recomendacao,stickyBar,slideIn,links,whatsappMensagem,personalMatch,auditoriaTreino}.ts`, `data/{montinho,ctaCampanhas,vitrineTransformacoes}.ts`, `scripts/rastreio.client.ts`.
- Limite: tentei percorrer automaticamente as ferramentas de diagnóstico até o resultado (`ferramenta.js`) e o seletor genérico não chegou lá. O conteúdo do envio para o WhatsApp foi lido no código (`lib/personalMatch.ts:874`, `lib/auditoriaTreino.ts:696`).

Todos os arquivos estão em `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/cro/`.

---

## 2. Inventário dos pontos de contato

### 2.1 Componentes e o que dizem

| # | Componente | Onde aparece | Destino | Copy atual (literal) | Peso visual |
|---|---|---|---|---|---|
| 1 | `WhatsAppFloat` | todas as páginas (fixo, canto inferior direito) | WA | Desktop: "Fale comigo"; celular: só o ícone. Mensagem: *"Oi, Montinho! Vim pelo Personal por Perto e quero saber como funciona a sua consultoria."* (igual em todas as páginas) | 2.538 px² no celular (pequeno), laranja |
| 2 | Header `nav-cta` | todas; desktop no topo, celular **dentro do menu** | SITE (`utm_content=header`) | "Acompanhamento online" | botão laranja no desktop, escondido no celular |
| 3 | Hero da home | `/` | WA | "Falar no WhatsApp" ao lado de "Descobrir meu próximo passo" e "Ver cidades", sob o rótulo "PORTAL EDITORIAL INDEPENDENTE" | alto (3% da página) |
| 4 | `CtaMontinho` ("Personal por Perto recomenda") | cidades, bairros, artigos (inclusive "legado", sem `path`) | **SITE** (primário) + LP interna (secundário) | eyebrow "PERSONAL POR PERTO RECOMENDA" → ponte ("Para quem prefere acompanhamento individual sem depender de estar em São Paulo.") → H2 "Para quem procura acompanhamento online, o destaque é o Montinho Personal" → 4 checks → botão "Conhecer o trabalho do Montinho Personal" + "Entenda a recomendação" | **o maior bloco**: 898–1.040 px de altura no celular, ~1,2 tela, sem foto |
| 5 | `ContextualCta` (início/meio/fim) | quase todas | em geral **ferramenta**; nível "comercial" → WA | ex. comercial (Moinhos): "SEM DEPENDER DA SUA CIDADE / Você não precisa morar perto para ter acompanhamento / Entender como funciona o online / Abre no WhatsApp. Sem compromisso." + aviso "O Montinho Personal é o profissional ligado a este portal — a recomendação não é um resultado editorial neutro." | médio (424–592 px) |
| 6 | `WhatsAppCta` (caixa WA) | calorias, calculadoras, home e sidebar de cidade | WA | ex. corrida: "Quer emagrecer com método — e manter o resultado? … Me chama no WhatsApp…" · bullets · "Falar no WhatsApp" · "Atendimento direto com o Montinho · resposta no seu tempo, sem compromisso." | alto: escuro, foto, 610–660 px |
| 7 | Handoff da ferramenta | calculadoras (`/calorias/*`, proteína, emagrecimento, preço, 1RM…) e diagnósticos (match, score, presencial ou online) | WA com o **resultado** na mensagem | "Falar com o Montinho sobre acompanhamento online": *"Oi, Montinho! Vim pela calculadora de proteína do Personal por Perto. A referência deu 110 a 155 g por dia…"*; match: "Enviar meu resultado para o Montinho" com objetivo, cidade, experiência, dias, tempo, local e dificuldade | médio, 11–14% da página (logo após o resultado) |
| 8 | `AutorMontinho` | cidades, artigos, calculadoras, `/sobre/` | IG + LP | eyebrow "**Quem recomenda**" · "Montinho Personal" · chips "+20 anos de experiência", "Ex-obeso: −40 kg", "Acompanhamento online no Brasil todo" · "Seguir @montinho_personal" · "Conhecer o acompanhamento" | 730 px |
| 9 | `InstagramFollow` card e compacto | cidades (2 vezes), artigos, home, LP | IG | "Quer emagrecer com método? O melhor conteúdo é diário" · "Seguir @montinho_personal" | 413–461 px + 150 px |
| 10 | `Transformacao` (antes/depois do Montinho) | home (58%), LP (10%) | IG | "De ex-obeso a especialista: mais de 40 kg de diferença" · "Ver a jornada no Instagram" | 809 px, imagem 1:1 |
| 11 | `VitrineTransformacoes` | **só** 13 páginas de Alphaville e região | SITE | "RESULTADOS DE ALUNOS DO PERSONAL MONTINHO / Resultados reais. Transformações de verdade." · "Quero começar minha transformação" | 4.897 px (enorme) |
| 12 | Sidebar | cidades e artigos (desktop: ao lado do texto; celular: no fim) | WA + LP | "Falar no WhatsApp", "Entenda a recomendação", "Acompanhamento online (recomendação)" | — |
| 13 | Rodapé | todas | LP, IG, Como avaliamos | "Acompanhamento online", "Montinho Personal", "Instagram @montinho_personal" | baixo |
| 14 | `StickyBar` | quase todas, menos humor, institucional e `/montinho-personal/` | **sempre ferramenta**, nunca Montinho | ex.: "Sem saber quem chamar em São Paulo? → Fazer o teste"; Mounjaro: "Emagrecendo rápido e com medo de perder massa? → Analisar meu treino" | barra fixa |
| 15 | `SlideIn` | só o bloco piloto de `/musculacao/` (tópicos rotina/hipertrofia) | ferramenta | "Seu treino faz sentido para o seu objetivo? → Analisar meu treino" (abre aos 74%, 35 s) | card |
| 16 | `/montinho-personal/` | página própria | SITE (2×), IG (2×) | ver §5 | — |
| 17 | `/como-avaliamos/` | linkada de 3 a 5 vezes por página | — | critérios: "Habilitação… Prova de resultado: histórico, depoimentos e casos consistentes…" e "Quando houver qualquer relação comercial, ela será sinalizada de forma clara." | — |

### 2.2 Contagem e posição por página (celular, links visíveis)

| página | WA | IG | SITE | LP | Como aval. | total | 1º WhatsApp no corpo (% da página) | 1º toque do Montinho no corpo |
|---|---|---|---|---|---|---|---|---|
| `/` | 3 | 3 | 2 | 3 | 5 | 16 | **3%** (hero) | 3% |
| `/personal-trainer/sao-paulo-sp/` | 2 | 4 | 2 | 7 | 5 | 20 | 78% (sidebar) | 49% |
| `/personal-trainer/itajuba-mg/` | 2 | 4 | 2 | 7 | 5 | 20 | 82% (sidebar) | 54% |
| `/personal-trainer-moinhos-de-vento/` | 2 | 3 | 2 | 5 | 5 | 17 | 51% (CTA comercial) | 51% |
| `/musculacao/creatina-o-que-e-como-tomar/` | 1* | 3 | 2 | 5 | 4 | 15 | — | 61% (IG) |
| `/emagrecimento/` (hub) | 1* | 1 | 1 | 2 | 2 | 7 | — | **nenhum no corpo** |
| `/mounjaro-e-treino/mounjaro-e-musculacao/` | 1* | 3 | 2 | 5 | 4 | 15 | — | 61% (IG) |
| `/guias/quanto-custa-personal-trainer/` | 1* | 3 | 2 | 7 | 4 | 17 | — | **93%** |
| `/ferramentas/calculadora-de-proteina/` | 3 | 2 | 1 | 5 | 3 | 14 | **11%** (handoff) | 11% |
| `/calorias/corrida/` | 3 | 2 | 1 | 5 | 3 | 14 | **13%** (handoff) | 13% |
| `/montinho-personal/` | 1* | 3 | 3 | 2 | 4 | 13 | — | 7% (SITE) |
| `/personal-trainer/alphaville-sp/` | 2 | 4 | 4 | 7 | 5 | 22 | 87% | 44% (vitrine) |

\* só o botão flutuante.
No desktop a sidebar acompanha o texto, então o WhatsApp da cidade aparece aos 12–15%. **No celular, onde está a maior parte do público, o mesmo WhatsApp cai para 78–87%.** Altura das páginas no celular: cidade SP 27.328 px, Itajubá 23.818 px, creatina 13.943 px, Mounjaro 14.634 px, guia de preço **123.897 px**.

### 2.3 Sticky bar e slide-in: aparecem de verdade? (`rolagem.json`)

| página | sem decisão de cookies | com decisão de cookies |
|---|---|---|
| SP (cidade) | sticky **nunca abre**; WhatsApp flutuante **coberto pelo aviso** | abre aos 28% / 14 s: "Sem saber quem chamar em São Paulo?" → "Fazer o teste" (`/ferramentas/encontre-seu-personal-ideal/`) |
| creatina | idem | 26% / 13 s: "Veja se o treino sustenta o que você ajustou" → "Analisar meu treino" |
| Mounjaro e musculação | idem | 26% / 13 s: "Emagrecendo rápido e com medo de perder massa?" → "Analisar meu treino" |
| calorias/corrida | idem | 26% / 13 s: "Que tipo de personal combina com você?" → "Fazer o teste" |
| abc-ou-full-body | idem; o slide-in também não abre | sticky 26%: "Quantos dias você realmente consegue treinar?"; **slide-in aos 74% / 35 s**: "Seu treino faz sentido para o seu objetivo?" |
| emagrecimento (hub) | idem | 26%: "Perdido sobre o que resolver primeiro?" → "Montar meu caminho" (`/ferramentas/`) |

Causa no código: `scripts/stickyBar.client.ts` adiciona o bloqueio `'cookies'` enquanto `#cookie-aviso` está visível, e o aviso (`Base.astro`, `position: fixed; bottom: 0; z-index: 100`) fica por cima do `.wpp-float` (`z-index: 90`). Prints: `mobile_personal-trainer_sao-paulo-sp-dobra.png` mostra o aviso ocupando ~20% da tela; `rolar-consent_personal-trainer_sao-paulo-sp_-sticky.png` mostra a barra aberta.

Por desenho, a sticky e o slide-in **nunca apontam para o Montinho**: levam a ferramentas (`lib/recomendacao.ts`: "CTA contextual · sticky bar · slide-in → FERRAMENTA; bloco editorial → PROFISSIONAL"). A decisão é boa, desde que a ferramenta entregue o handoff para o WhatsApp com força, e nas calculadoras e no match ela entrega.

---

## 3. Diagnóstico da arquitetura de persuasão

Escala: ✅ bom · ⚠️ fraco · ❌ ausente ou contraproducente.

| alavanca | situação | evidência |
|---|---|---|
| **Quem é** | ✅ claro | "Personal trainer com mais de 20 anos de experiência… Ex-obeso: emagreceu mais de 40 kg" se repete em 4 componentes. A história pessoal é forte e verdadeira. |
| **O que oferece** | ❌ vago | Nenhum bloco diz o que vem no acompanhamento (treino em app? PDF? frequência de ajustes? contato por WhatsApp? avaliação inicial? vídeo de execução?). "Acompanhamento online estruturado" é rótulo, não oferta. |
| **Para quem** | ⚠️ genérico | "Quem busca emagrecimento com método…" serve para todo mundo. Faltam recortes de verdade: mulher 35+ que voltou a engordar depois da gestação, quem usa Mounjaro e tem medo de perder músculo, quem treina em casa sem tempo. |
| **Preço e âncora** | ❌ ausente | O portal fala de preço em todo lugar ("R$ 80 a R$ 200 por aula avulsa" no topo de SP) e nada sobre o Montinho. Quem lê "online costuma ser a opção mais acessível" quer saber **quanto**, e a pergunta fica sem resposta. |
| **Reversão de risco** | ⚠️ só "sem compromisso" | Não há "primeira conversa gratuita", "avaliação sem custo", "cancela quando quiser" nem "se não fizer sentido eu te indico outro caminho". |
| **Prova social** | ❌ em quase todo o site | Só o antes/depois do próprio Montinho. Os depoimentos de alunos (Vitrine) existem, mas só em Alphaville. Não há número de alunos atendidos nem prints de conversa. A própria `/como-avaliamos/` exige "Prova de resultado: histórico, depoimentos e casos consistentes", e o portal não mostra isso para o profissional que recomenda. |
| **Urgência ou escassez** | ❌ ausente, o que é aceitável | Só usar se for real (ver Q12). |
| **Mensagem do WhatsApp** | ✅ nas ferramentas / ⚠️ no resto | O handoff das ferramentas é exemplar. O flutuante usa **a mesma frase em todas as 1.268 páginas**, e o `WhatsAppCta` usa frase por tema, mas não por página. O `ContextualCta` já usa `montarMensagemWhatsapp` com o título do artigo. |
| **Coerência entre página e CTA** | ⚠️ | Creatina → "Para quem procura acompanhamento online, o destaque é o Montinho" (o bloco "legado", sem `path`, ignora o motor que justamente suprime em tofu: `data-rec="legado"` em creatina, Mounjaro, guia de preço e home). Em cidade a ponte funciona bem. |
| **Excesso de escolha** | ❌ | 20 links e 5 destinos diferentes por cidade. Para a mesma pessoa, "Conhecer o trabalho" (site), "Entenda a recomendação" (LP), "Conhecer o acompanhamento" (LP), "Seguir" (IG), "Falar no WhatsApp" (WA) e "Acompanhamento online" (header → site) brigam entre si. A escolha mais fácil é não clicar em nada. |
| **Cegueira a banner** | ⚠️ | Os blocos repetem o mesmo layout em todo o site, com rótulos de anúncio ("RECOMENDA", "Instagram ·") e ficam no fim da página. O bloco "recomenda" tem 1,2 tela sem foto. A caixa escura do WhatsApp tem foto e é a que mais parece uma pessoa. |
| **Confiança portal × profissional** | ❌ contraditória | Ver §0.4. "Entre as opções analisadas" sugere uma comparação que o leitor não vê. "Recomendação editorial, não um anúncio" e "não é um resultado editorial neutro" se contradizem. A caixa do autor diz "Quem recomenda: Montinho" ao lado de "o portal recomenda o Montinho", o que soa como autorrecomendação. |
| **Voz** | ⚠️ misturada | Terceira pessoa ("o portal destaca"), primeira pessoa ("fala comigo", "Fale comigo") e voz institucional ("Personal por Perto recomenda"), às vezes na mesma tela. |

**Leitura de fundo.** O site foi construído, com cuidado, para **não parecer** venda: o motor de recomendação se cala em tofu e a sticky leva só a ferramenta. Esse cuidado é certo para SEO e confiança, mas o resultado é um site em que o Montinho aparece muitas vezes **sem nunca ser vendido**: aparece o nome, nunca a oferta. Desejo nasce de três coisas que hoje faltam: **"isso é para alguém como eu"** (recorte e depoimento parecido), **"sei o que vou receber e quanto custa"** (oferta e preço) e **"o primeiro passo é pequeno e seguro"** (reversão de risco e mensagem pronta).

---

## 4. Notas de conformidade com as regras editoriais

- `WhatsAppCta`, tema `dores`: o título "Treinar com dor ou medo de se machucar? **Vamos resolver isso**" promete solução e não tem ressalva de médico ou fisioterapeuta. Viola o espírito da regra "dores sempre com ressalva" e beira a promessa de cura. Copy proposta na Q9.
- `InstagramFollow`, tema `emagrecimento`: "Treinos para **acelerar resultados** sem passar fome" é aceitável, mas é afirmação sem fonte. Sugestão: "Treinos para emagrecer sem passar fome".
- Nenhum bloco menciona CREF/CONFEF ✅. As páginas de humor ficam sem sticky e sem recomendação ✅. Confirmar que o flutuante de WhatsApp também some em `/humor-fitness/`: ele está em `Base.astro`, então aparece em todas as páginas. A regra fala em "CTA de consultoria no corpo", então o flutuante provavelmente está dentro da regra, mas vale a decisão do Renato.

---

## 5. `/montinho-personal/` lida como landing page

Texto integral capturado (ordem no celular, 7.001 px):

1. Hero escuro: "RECOMENDAÇÃO EDITORIAL / Montinho Personal / Personal trainer especialista em emagrecimento e acompanhamento online / Personal trainer com mais de 20 anos…" + botão **"Conhecer o trabalho do Montinho Personal" → site externo** (7%).
2. Transformação (10%): antes/depois do Montinho + "Ver a jornada no Instagram". **No celular o botão flutuante do WhatsApp fica em cima do título deste bloco** (`lp-mobile-full-mini.png`).
3. "Uma história que vira método" com 6 checks.
4. "Por que o portal destaca esse trabalho" com 4 cards.
5. "Para quem faz mais sentido" com 4 checks.
6. Caixa "Transparência: … não um anúncio".
7. FAQ com 3 perguntas (quem é, é online?, para quem).
8. `ContextualCta`: **não renderiza nada nesta página**.
9. Card do Instagram.
10. CTA final "Pronto para começar com acompanhamento de perto?" → site externo (70%).

**Problemas, em ordem de peso:**

1. **Não há WhatsApp no corpo.** A página para onde 7 links por cidade levam ("Entenda a recomendação", "Conhecer o acompanhamento") manda a pessoa **para mais um site**. São três saltos (portal → LP → site do Montinho → WhatsApp) para quem já demonstrou interesse.
2. **O título responde a pergunta errada.** "Por que o portal recomenda" é a pergunta do Google e do compliance. A do leitor é "como seria comigo?".
3. **Não diz como funciona.** Faltam os passos, o que é entregue, a frequência de contato e o app ou formato do treino.
4. **Não tem preço nem faixa**, e não diz "online custa menos que presencial porque…".
5. **Não tem aluno.** Só o próprio Montinho aparece. A Vitrine está pronta no código e fora desta página por decisão de escopo (15/11/2026).
6. **Não responde objeções**: "nunca treinei", "tenho vergonha", "treino em casa sem equipamento", "uso Mounjaro", "já tentei e desisti", "e se eu não gostar?".
7. **O FAQ é sobre o Montinho e não sobre o aluno.** Falta "Quanto custa?", "Preciso de academia?", "Como é a primeira conversa?", "Em quanto tempo vejo resultado?" (este último com resposta honesta e sem promessa).
8. A hierarquia de CTAs tem 4 destinos (site 2×, IG 2×) e nenhum WhatsApp.

---

## 6. Plano de CRO priorizado

Legenda de impacto (estimativa, não medição): 🔥 alto (pode multiplicar os cliques por 1,5× ou mais), ◐ médio (+15 a 50%), ○ baixo ou de suporte. "Esforço" é para o código atual.

### 6.1 Quick wins (1 a 2 semanas)

#### Q1. Desbloquear o WhatsApp e a sticky enquanto o aviso de cookies está aberto 🔥 · esforço baixo
- **Onde:** `Base.astro` (`.cookie-aviso`), `WhatsAppFloat`, `stickyBar.client.ts`.
- **O quê:** (a) no celular, transformar o aviso em uma faixa compacta de uma linha ("Usamos cookies para medir o uso do site. [Aceitar] [Recusar] · Saiba mais") com altura de cerca de 64 px; (b) publicar a altura do aviso numa variável (`--cookie-h`) e subir o `.wpp-float` por ela, como já se faz com `--sticky-h`; (c) trocar o bloqueio `'cookies'` da sticky por "abre só depois que o aviso fechar **ou** depois de 30 s com o aviso empilhado acima da barra", ou simplesmente empilhar os dois.
- **Por quê:** hoje quem ignora o aviso não vê o WhatsApp flutuante nem a sticky. É um defeito, e pela regra do projeto ("corrige defeito → de uma vez") pode sair já.
- **Medir:** a taxa de consentimento sobe se o aviso ficar mais leve? (`sticky_view` por sessão). Atenção: cliques de quem não consente continuam invisíveis no GA4. Para medir esse grupo, contar no próprio WhatsApp do Montinho as mensagens que começam com "Vim pelo Personal por Perto" (ver Q10).

#### Q2. WhatsApp como botão principal do bloco "Personal por Perto recomenda" 🔥 · esforço baixo
- **Onde:** `CtaMontinho.astro` (hoje o primário é `montinhoUrlCidade` → site).
- **Nova hierarquia:** primário WhatsApp, secundário "Ver como funciona" (LP interna), e o site sai do bloco.
- **Copy proposta (cidade):**
  - eyebrow: `Personal por Perto recomenda`
  - título: `Não achou o personal certo em {Cidade}? O Montinho atende você online.`
  - lead: `Treino montado para a sua rotina, ajustes toda semana e conversa direta com ele pelo WhatsApp — de qualquer cidade do Brasil.`
  - 3 checks de **benefício** (no lugar dos motivos institucionais): `Plano feito para o seu objetivo, sua casa ou sua academia` · `Ajustes contínuos conforme você evolui` · `Quem atende é o próprio Montinho, que perdeu mais de 40 kg`
  - botão primário: `Conversar com o Montinho no WhatsApp`
  - microcopy: `A primeira conversa é sem compromisso. Você conta seu objetivo e ele diz se o acompanhamento faz sentido para você.`
  - secundário: `Ver como funciona`
  - mensagem: `Oi, Montinho! Vim pelo guia de personal trainer em {Cidade}/{UF} no Personal por Perto. Queria entender como funciona o seu acompanhamento online para o meu caso.` (já existe em `whatsappMensagem.ts`, `abertura()` + `INTERESSE['local-comercial']`).
- **Também:** reduzir o bloco de ~1.000 px para ~550 px no celular, com foto do Montinho de 56 px ao lado do título (hoje o bloco não tem rosto).
- **Medir:** `clique_elemento` com `element_id = "recomendacao:whatsapp"` (adicionar `data-track`) comparado com o histórico de `clique_montinho` (`utm_content=cidade-*`). Teste A/B pelo `data-rec-variant-ab` que já existe (hash do path): metade das cidades com o primário WhatsApp, metade com o site, por 4 semanas.

#### Q3. Uma frase de transparência só, honesta, em todo o site ◐ (confiança e conversão) · esforço baixo
- **Onde:** `CtaMontinho`, `ContextualCta` (`ccta-disclosure`), handoff das calculadoras, `AutorMontinho`, LP, hero da home, `Footer`, `site.ts`.
- **Decisão do Renato antes de mexer:** qual é a relação real? O código já admite as duas versões ("o profissional ligado a este portal", "o profissional que assina o conteúdo do portal"). **Sem isso decidido, não publicar nenhuma copy.**
- **Copy proposta, se o Montinho for o responsável pelo portal:**
  `Transparência: o Personal por Perto é mantido pela equipe do Montinho Personal. O diretório de cidades e as ferramentas são gratuitos e servem para qualquer personal; quando indicamos o Montinho, é porque o formato online dele faz sentido para o seu caso — e dizemos isso às claras.`
- **Trocar também:**
  - "Portal editorial independente" no hero → `Guia gratuito para escolher personal trainer`
  - "Guia editorial independente" (chips da cidade) → `Guia gratuito, com fontes oficiais`
  - "Entre as opções analisadas para quem treina em {Cidade}…" → sai
  - `AutorMontinho` eyebrow "Quem recomenda" → `Quem escreve e revisa este guia` (se for verdade) ou `Quem é o Montinho`
- **Por quê:** a publicidade velada é risco de CDC/CONAR, e a contradição derruba a credibilidade do bloco. A transparência explícita costuma **aumentar** a conversão de quem já leu até ali, porque o vínculo passa a ser autoria e não anúncio.
- **Medir:** a taxa de clique do bloco "recomenda" antes e depois, com a mesma janela de tráfego. Não é A/B: é mudança de política, vale para todos.

#### Q4. Bloco de preço do Montinho no guia de preço, logo depois da primeira tabela 🔥 · esforço baixo, conteúdo do Renato
- **Onde:** `/guias/quanto-custa-personal-trainer/`, depois da primeira tabela de faixas (hoje o Montinho só aparece a 93–98% de 123.897 px).
- **Copy (com o número real do Montinho; sem número, o bloco não entra):**
  - título: `E quanto custa o acompanhamento online do Montinho?`
  - texto: `A partir de R$ {X} por mês, com treino individual, ajustes {frequência} e contato direto pelo WhatsApp. Para comparar: {N} aulas presenciais por semana na faixa desta tabela custam entre R$ {a} e R$ {b} por mês.`
  - botão: `Perguntar valores e formatos no WhatsApp`
  - mensagem: `Oi, Montinho! Vim pelo guia "Quanto custa um personal trainer" no Personal por Perto. Queria saber os valores e o que está incluído no seu acompanhamento online.`
- **Por quê:** é a busca com maior intenção do site (as consultas de preço **dobraram de impressões** no relatório de 30/10) e o leitor está com a âncora de preço na cabeça. É conteúdo novo em uma página, então entra pela rotina normal com `atualizadoEm` (regra de data do CLAUDE.md).
- **Medir:** `clique_elemento` com `element_id="preco:montinho"` e `scroll_pct`. Comparar a taxa de clique por visualização do bloco com o do bloco "recomenda" a 98%.

#### Q5. A mensagem do flutuante herda o contexto da página ◐ · esforço baixo
- **Onde:** `WhatsAppFloat.astro`, que hoje tem frase fixa.
- **Proposta:** usar `montarMensagemWhatsapp({ topico, assunto, cidadeNome })`, que já existe, para montar a frase no build. Exemplos:
  - Mounjaro: `Oi, Montinho! Vim pelo artigo "Quem usa Mounjaro pode fazer musculação?" no Personal por Perto. Estou em processo de emagrecimento e queria entender como estruturar o treino para preservar massa muscular.`
  - Itajubá: `Oi, Montinho! Cheguei pelo guia de personal trainer em Itajubá no Personal por Perto. Queria entender como funciona o seu acompanhamento.`
- **Rótulo no desktop:** "Fale comigo" → `Tirar dúvida com o Montinho`, porque o "comigo" sem rosto confunde a voz do portal.
- **Por quê:** a primeira resposta do Montinho fica melhor, e a mensagem vira dado de origem no WhatsApp (ver Q10).
- **Medir:** o `link_url` do `clique_whatsapp` já carrega o texto, então dá para agrupar por tópico.

#### Q6. Menos destinos: no máximo dois por página, com o WhatsApp em primeiro ◐ · esforço médio
- **Regra proposta:** em cada página, no máximo **um** bloco de conversão para o Montinho no corpo (recomendação **ou** caixa WA **ou** CTA comercial), **um** de Instagram e o flutuante. Tirar o `InstagramFollow` duplicado (card e compacto) das cidades. Na caixa do autor, trocar "Seguir" + "Conhecer o acompanhamento" por **um** link discreto (`Ver como é o acompanhamento →`).
- **Contagem esperada em cidade:** 20 → cerca de 8 links do Montinho (com "Como avaliamos" de 5 para 1).
- **Por quê:** excesso de escolha e cegueira a banner. Com repetição demais o nome vira ruído.
- **Medir:** cliques totais de WA + site por sessão engajada, 4 semanas antes e depois, nas cidades (é infraestrutura de layout; não sobe `atualizadoEm`).

#### Q7. No celular, levar o WhatsApp da sidebar para dentro do texto da cidade 🔥 · esforço baixo
- Hoje, no celular, o WhatsApp da cidade fica a 78–87% da página, porque a sidebar desce para o fim. No desktop ele fica a 12–15%.
- **Proposta:** na cidade, logo depois da seção de preços (onde a pessoa acabou de ler "R$ 80 a R$ 200 por aula"), uma linha **compacta** (não caixa):
  `Prefere online? O Montinho atende {em Itajubá} a distância, com treino individual e ajustes pelo WhatsApp. [Conversar no WhatsApp]`
- **Medir:** `clique_elemento` com `region` e `scroll_pct`. Comparar celular × desktop antes e depois.

#### Q8. Trocar o primário dos blocos de "Conhecer o trabalho" por verbos de resultado ○ · esforço baixo
| atual | proposta |
|---|---|
| Conhecer o trabalho do Montinho Personal | `Conversar com o Montinho no WhatsApp` |
| Entenda a recomendação | `Ver como funciona o acompanhamento` |
| Falar no WhatsApp | `Mandar meu objetivo para o Montinho` |
| Entender como funciona o online | `Perguntar como seria no meu caso` |
| Acompanhamento online (header) | `Treinar com o Montinho` |

#### Q9. Corrigir o tema "dores" do `WhatsAppCta` (conformidade) ○ · esforço baixo
- título: `Treinar com dor ou com medo de se machucar?`
- texto: `Antes de qualquer treino, quem avalia dor é o médico ou o fisioterapeuta. Com a liberação deles, o Montinho monta um treino adaptado às suas limitações, com progressão gradual. Fale com ele no WhatsApp para entender como funciona.`
- bullets: `Treino adaptado ao que o seu médico ou fisioterapeuta liberou` · `Execução segura e progressão gradual` · `Ajustes conforme você evolui`
- mensagem: `Oi, Montinho! Tenho algumas limitações e já tenho (ou vou buscar) liberação médica. Queria entender como você adapta o treino.`

#### Q10. Etiquetas de medição em cada ponto de contato ○ (habilita todo o resto) · esforço baixo
- Adicionar `data-track` estável a cada bloco: `montinho:flutuante`, `montinho:recomendacao`, `montinho:caixa-wa`, `montinho:cta-comercial`, `montinho:autor`, `montinho:transformacao`, `montinho:ig-card`, `montinho:ig-compacto`, `montinho:handoff-<ferramenta>`, `montinho:lp-topo`, `montinho:lp-final`, `montinho:preco`.
- O `rastreio.client.ts` já usa `data-track` como `element_id`. Com isso, o relatório "cliques no WhatsApp por `element_id`" responde de onde vem cada conversa.
- **No WhatsApp do Montinho:** registrar por 30 dias a primeira frase de cada conversa que começa com "Vim pelo…" ou "Cheguei pelo…". Isso mede também quem recusou cookies e calibra o fator de 36%.

### 6.2 Médio prazo (3 a 8 semanas)

#### M1. Reescrever a `/montinho-personal/` como landing de verdade 🔥 · esforço médio
Estrutura proposta (celular), com copy:

1. **Hero** (escuro, foto do Montinho de verdade, não só avatar):
   - eyebrow: `Acompanhamento online · para todo o Brasil`
   - H1: `Emagreça com um treino feito para a sua rotina — e com alguém que já passou por isso`
   - sub: `O Montinho perdeu mais de 40 kg, treina há mais de 20 anos e hoje acompanha alunos online: plano individual, ajustes contínuos e conversa direta com ele pelo WhatsApp.`
   - botão primário: `Conversar com o Montinho no WhatsApp`
   - microcopy: `Sem compromisso. Você conta seu objetivo e ele responde se o acompanhamento faz sentido para você.`
   - link secundário: `Ver como funciona ↓`
   - mensagem: `Oi, Montinho! Li sobre o seu acompanhamento no Personal por Perto e queria entender como seria no meu caso. Meu objetivo é: `
2. **Como funciona** (3 passos numerados):
   1. `Conversa inicial no WhatsApp — você conta objetivo, rotina, onde treina e limitações.`
   2. `Plano individual — treino montado para casa ou academia, nos dias que você tem.`
   3. `Acompanhamento — ajustes {frequência} e dúvidas respondidas direto com o Montinho.`
   *(conteúdo real do Montinho; não inventar entregáveis)*
3. **Quanto custa** (se o Renato autorizar): `A partir de R$ {X}/mês. Sem fidelidade de {N} meses` (se for verdade).
4. **Resultados de alunos**: a Vitrine (`VitrineTransformacoes`) **com o mesmo aviso de hoje** ("cada número é o resultado de uma pessoa, não uma meta"). Exige liberar o escopo de 15/11/2026 para esta página, decisão do Renato.
5. **É para você se…** e **não é para você se…**. O "não é" aumenta a confiança:
   - `Não é para você se busca resultado em 30 dias, dieta prescrita (isso é com nutricionista) ou treino para competição.`
6. **Objeções em FAQ** (com `faqSchema`): `Quanto custa?` · `Preciso de academia?` · `Nunca treinei, consigo?` · `Uso Mounjaro/Ozempic, posso?` (resposta: `Sim, com acompanhamento do seu médico; o foco do treino é preservar massa muscular.`) · `Como é a primeira conversa?` · `E se eu não me adaptar?`
7. **A história** (a seção atual, mais curta).
8. **Transparência** (frase única da Q3).
9. **CTA final:** `Pronto para começar? Mande seu objetivo para o Montinho` → WhatsApp. O site e o Instagram ficam como links de texto abaixo.

- **Medir:** taxa de clique no WhatsApp por sessão na LP (hoje só o flutuante). Funil: cliques em "Entenda a recomendação" ou "Ver como funciona" → LP → WhatsApp. SEO: manter o H2 "Por que o portal destaca esse trabalho" mais abaixo, para o título atual não perder a busca de marca.

#### M2. "Mandar meu resultado para o Montinho" como padrão em todas as ferramentas 🔥 · esforço médio
- Já funciona nas calculadoras e no match, score e presencial-ou-online. **Falta** em `meu-treino-faz-sentido`, `treino-para-minha-rotina` e `diagnostico-da-constancia`, que são exatamente os destinos da sticky e do slide-in. O motor central decide se mostra; garantir que, quando o veredito aponta lacuna de planejamento, o handoff apareça.
- **Copy padrão do botão:** `Mandar meu resultado para o Montinho` · microcopy: `Ele responde pessoalmente o que faria diferente no seu caso. Sem compromisso.`
- **Mensagem (auditoria, já existe no código):** `Oi, Montinho! Fiz o "Meu treino faz sentido?"… O principal ponto que a análise levantou: {x}. Queria entender se você consegue analisar meu treino de forma individual.`
- **Por quê:** é o CTA com maior coerência entre página e convite, porque a pessoa acabou de receber um diagnóstico e o próximo passo natural é "e agora?".
- **Medir:** funil GA4 `tool_result_view` → `clique_elemento` (WA, `element_id=montinho:handoff-*`). Meta inicial: 3 a 5% dos resultados viram clique (estimativa).

#### M3. Isca de valor via WhatsApp: "Plano de 4 semanas para começar" ◐ · esforço médio, exige tempo do Montinho
- **Onde:** artigos de emagrecimento e iniciantes, como alternativa ao bloco "recomenda" (A/B).
- **Copy:**
  - título: `Quer um plano de 4 semanas para começar, de graça?`
  - texto: `O Montinho manda pelo WhatsApp um roteiro de 4 semanas de treino para iniciantes (casa ou academia). Você responde 3 perguntas e recebe o que combina com a sua rotina.`
  - botão: `Quero o plano de 4 semanas`
  - mensagem: `Oi, Montinho! Vim pelo Personal por Perto e quero o plano de 4 semanas para começar. Treino em: [casa/academia]. Dias por semana: [ ]. Objetivo: [ ].`
- **Cuidado:** só lançar se o Montinho tiver o material pronto e capacidade de responder em até 24 h. Um lead que fica sem resposta é pior que lead nenhum. Alternativa sem carga: um PDF no site do Montinho, com o WhatsApp no fim.
- **Medir:** cliques no bloco × cliques no bloco "recomenda" no mesmo grupo de páginas (A/B por hash). No WhatsApp, quantas conversas iniciadas pela isca viram aluno.

#### M4. Prova social leve espalhada (sem a Vitrine inteira) ◐ · esforço médio
- Um **mini-depoimento** de 1 linha, vindo do feed da Vitrine (mesma fonte, nada escrito à mão), dentro do bloco "recomenda" e da caixa WA:
  `"{depoimento curto}" — {nome}, {idade}, {resultado}` + `Ver mais resultados de alunos →` (LP)
- Respeita a regra da Vitrine (todo texto sobre alunos vem do feed) e não diz que o aluno é da cidade. Escopo: decisão do Renato, que limitou a Vitrine a Alphaville.
- **Medir:** A/B por hash do path, bloco com e sem depoimento.

#### M5. Página de Mounjaro com oferta específica ◐ · esforço baixo/médio
- Hoje os artigos de Mounjaro têm o bloco "legado" genérico a 80%. A intenção é forte e o medo é específico (perder massa).
- **Bloco no fim do artigo, no lugar do genérico:**
  - título: `Usando Mounjaro e com medo de perder músculo?`
  - texto: `O remédio é com o seu médico. O treino de força que preserva a massa muscular é o que o Montinho monta e acompanha online — com cargas ajustadas às fases de mais cansaço.`
  - botão: `Conversar com o Montinho sobre treino no Mounjaro`
  - microcopy: `Orientação de treino. Questões de medicação e dose são sempre com o seu médico.`
  - mensagem (já existe): `…estou em processo de emagrecimento e queria entender como estruturar o treino para preservar massa muscular.`

### 6.3 Longo prazo (2 a 6 meses)

#### L1. Sistema de depoimentos com consentimento e fonte única ◐
- Ampliar o feed `api/vitrine` com depoimentos **só de texto** (sem foto), marcados por objetivo (emagrecimento, Mounjaro, iniciante, hipertrofia) e modalidade (online/presencial), com consentimento registrado no site do Montinho.
- O portal escolhe o depoimento pelo tópico da página: o leitor de Mounjaro vê o aluno de Mounjaro e o de iniciantes vê o iniciante. Nunca texto escrito à mão no portal.

#### L2. Experimentos A/B com a infraestrutura que já existe ○ (método)
- O site é estático. As variantes por **hash do path** (como `data-rec-variant-ab`) testam página contra página. As variantes **por sessão** (como faz a sticky, sorteada no cliente antes de aparecer) testam pessoa contra pessoa. Usar por sessão quando o bloco nasce escondido e por path quando o bloco é estático e visível (evita CLS e conteúdo trocando).
- **Fila de testes sugerida** (um por vez, 4 semanas cada, pela regra de atribuição do projeto):
  1. Bloco "recomenda": primário WhatsApp × site (Q2).
  2. Bloco "recomenda": com depoimento × sem (M4).
  3. Caixa WA em artigo de emagrecimento: isca de 4 semanas × "Falar no WhatsApp" (M3).
  4. Flutuante: ícone só × ícone + "Dúvida? Fale com o Montinho" no celular.
- **Métrica principal:** cliques no WhatsApp por 1.000 visualizações da página (`clique_elemento`, `destination_group=whatsapp`, agrupando por `element_id` e variante). **Secundária:** conversas iniciadas que viram aluno (planilha do Montinho, por mensagem de origem). **De guarda:** CTR orgânico e posição no Search Console das páginas do teste, para confirmar que a copy comercial não piorou o SEO.
- **Volume honesto:** com cerca de 50 cliques reais por mês, um A/B leva semanas para detectar diferenças de 50% ou mais. Testar só mudanças grandes e não fatiar em 4 variantes.

#### L3. Funil "ferramenta → WhatsApp" como espinha da estratégia ◐
- A sticky e o slide-in já levam a ferramentas, e as ferramentas devolvem resultado com handoff para o WhatsApp. Fortalecer essa espinha em vez de pôr mais blocos do Montinho nas páginas:
  - nome e foto do Montinho no cartão de resultado ("O Montinho lê cada resultado enviado");
  - pré-visualizar a mensagem antes do clique ("Vai chegar assim para ele: …"), o que reduz a ansiedade de mandar mensagem a um estranho;
  - quem volta ao site (`localStorage` do mapa de jornada) e já tem resultado vê no flutuante: `Mandar meu resultado de {ferramenta} para o Montinho`.

#### L4. Guia de preço: separar a lista de 1.017 cidades ○ (SEO e UX)
- A página tem 123.897 px no celular. A lista de cidades deveria virar busca ou acordeão por estado, ou ir para uma página própria. Assim o conteúdo de preço e o CTA do Montinho ficam acessíveis. É mudança grande em página de alto valor SEO: fazer com cuidado e medir no Search Console.

---

## 7. O que NÃO fazer

- Não pôr o Montinho na sticky bar nem no slide-in. O desenho atual (convite = ferramenta, ferramenta = handoff) é o que protege a confiança, e o problema é só que ele está escondido pelo aviso de cookies.
- Não usar urgência falsa ("últimas vagas", contagem regressiva). Só usar `O Montinho abre {N} vagas de acompanhamento por mês` se for verdade e se o número mudar de verdade.
- Não prometer prazo nem número ("perca 10 kg em 3 meses"). Os números de aluno vêm do feed, com o aviso "resultado de uma pessoa".
- Não pôr CTA do Montinho em `/humor-fitness/` nem mencionar CREF/CONFEF em nenhuma copy nova.
- Não mexer em `atualizadoEm` nas mudanças de componente (Q1, Q2, Q5–Q8, Q10). São globais e não são revisão de conteúdo. Q4, M1 e M5 alteram o texto de páginas específicas e sobem a data só dessas páginas.
- Não fazer tudo de uma vez. Pela regra de atribuição do projeto: Q1 (defeito) sai já. Depois Q2 + Q10 juntos (Q10 é só medição). Depois Q3. Depois Q4. Uma mudança visível por vez, cerca de 2 semanas cada, para conseguir ler o efeito.

---

## 8. Ordem sugerida e o que medir em cada etapa

| semana | entrega | leitura esperada |
|---|---|---|
| 1 | Q1 (cookies) + Q10 (data-track) | `sticky_view` por sessão sobe; passa a haver linha de base por bloco |
| 2–3 | Q2 (WhatsApp primário no "recomenda", A/B por hash) + Q9 | cliques WA por 1.000 views, braço A × braço B |
| 4–5 | Q3 (transparência única), depois da decisão do Renato | taxa de clique do bloco antes × depois |
| 5–6 | Q4 (preço no guia) + Q7 (linha WA na cidade, celular) | cliques por `element_id` e `scroll_pct` |
| 6–10 | M1 (LP) + M2 (handoff em todas as ferramentas) | LP → WA; `tool_result_view` → WA |
| depois | M3/M4/M5, L1–L4 | fila de A/B do §6.3 |

---

## 9. Evidências (arquivos)

Todos em `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/cro/`:

- `medicao.json`: inventário completo por página e tela (links, blocos, posições, mensagens).
- `rolagem.json`: sticky e slide-in com e sem decisão de cookies.
- Dobras: `mobile_*-dobra.png`, `desktop_*-dobra.png` (ex.: `mobile_personal-trainer_sao-paulo-sp-dobra.png` mostra o aviso de cookies cobrindo o rodapé da tela).
- Página inteira: `mobile_personal-trainer_sao-paulo-sp-full.png`, `mobile_musculacao_creatina-o-que-e-como-tomar-full.png`, `mobile_montinho-personal-full.png`, `lp-mobile-full.png`, `lp-mobile-full-mini.png`.
- Sticky e slide-in abertos: `rolar-consent_*-sticky.png`, `rolar-consent_musculacao_abc-ou-full-body_-slidein.png`.
- Blocos: `bloco-recomenda-sp.png`, `bloco-autor-sp.png`, `bloco-ccta-sp.png`, `bloco-ccta-comercial-moinhos.png`, `bloco-wcta-corrida.png`, `bloco-handoff-corrida.png`, `bloco-handoff-proteina.png`, `bloco-hero-home.png`, `bloco-final-lp.png`, `bloco-ccta-mounjaro.png`.
- Scripts: `medir.js`, `rolar.js`, `blocos.js`, `ferramenta.js`.

Observação sobre os prints de elemento: em alguns (ex.: `bloco-recomenda-sp.png`) o header fixo do site aparece por cima do bloco. É efeito do print de elemento rolado e não é defeito da página.

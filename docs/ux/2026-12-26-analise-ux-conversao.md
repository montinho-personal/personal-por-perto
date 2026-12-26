# Análise de experiência e conversão — 26/12/2026

Pedido do Renato: análise profissional do site inteiro, usando tudo como
usuário, para listar cada melhoria de experiência e responder "o que
despertaria meu desejo de clicar e ir até o Montinho?".

**Como foi feito.** Três avaliações independentes no navegador (Chromium,
celular 390×844 com toque e desktop 1280×900), sobre o build local:

| avaliação | o que fez | relatório completo |
|---|---|---|
| Iniciante vinda do Google ("Juliana", 34, SP, quer perder 10 kg, nunca teve personal) | jornada real: cidade → guia de preço → 2 testes (4 rodadas) → calculadora de preço → /montinho-personal/ → /como-avaliamos/ → home e menu; 157 prints | `2026-12-26-auditoria/iniciante.md` |
| Usuário avançado de calculadoras | 16 ferramentas + hub, desktop e celular, entradas reais e de borda | `2026-12-26-auditoria/ferramentas.md` |
| Especialista em conversão (CRO) | inventário de todos os pontos de contato com o Montinho em 13 páginas, posição na rolagem, barra fixa e slide-in com e sem decisão de cookies, leitura do código dos CTAs | `2026-12-26-auditoria/cro.md` |

Ponto de partida dos números: em outubro o GA4 viu ~19 pessoas de fora
clicando no WhatsApp e ~18 indo ao site do Montinho, num mês (o GA4 enxerga
~36% das visitas). Estimativa: ~50 cliques reais/mês.

---

## 1. O diagnóstico em uma frase

**O site tem muitos botões do Montinho e nenhuma oferta.** Uma página de
cidade no celular tem ~20 links para o Montinho, espalhados em 5 destinos
(WhatsApp, Instagram, site externo, /montinho-personal/, /como-avaliamos/),
e nenhum responde às quatro perguntas que fazem alguém clicar: **o que eu
recebo, como funciona, quanto custa, quem já conseguiu**. Some a isso três
vazamentos técnicos e uma contradição de confiança.

## 2. O que já foi corrigido hoje (defeitos)

| defeito | onde | status |
|---|---|---|
| Botão "Falar com o Montinho" da calculadora de whey ia para `https://wa.me/` sem número nem mensagem, em qualquer resultado | `/ferramentas/calculadora-de-whey/` | ✅ corrigido e no ar (commit 5a4a2d1); agora leva as doses calculadas na mensagem |
| Caixa de WhatsApp do tema "dores" prometia "Vamos resolver isso" sem ressalva de médico/fisioterapeuta (regra do CLAUDE.md) | `WhatsAppCta.astro` (hoje não aparece em nenhuma página, mas ficaria errada no dia em que aparecesse) | ✅ texto corrigido, com a ressalva |

## 3. Os 3 vazamentos técnicos (defeitos — corrigir de uma vez)

1. **O aviso de cookies trava a conversão no celular.** Ele cobre ~19–40%
   da tela, fica por cima do botão flutuante do WhatsApp e, enquanto não é
   respondido, **a barra fixa nunca abre** (o código a recolhe com o aviso
   aberto). Em 7 páginas sem decidir os cookies, a barra não apareceu em
   nenhum ponto da rolagem. Quem ignora o aviso — muita gente — nunca vê o
   convite. Correção: aviso mais baixo e compacto no celular, botão do
   WhatsApp acima dele, barra liberada.
2. **Calculadora de preço:** a cidade digitada é ignorada se a pessoa não
   tocar na sugestão ("Xique-Xique" + Calcular → faixa nacional "R$ 200 a
   R$ 3.300"); e Campinas presencial 3×/semana dá "R$ 360 a R$ 950 por mês"
   (~R$ 28 a sessão) ao lado de "avulsa R$ 70 a R$ 160". Conta incoerente —
   prioridade da auditoria diária.
3. **Outros erros de conta/texto nas ferramentas:** Personal Score cita a
   resposta errada ("Às vezes" vira "dificilmente é ajustado"); pace troca a
   unidade sem converter (7,5 → "6000:00 /km"); corrida lê "5.30" como 5:18
   sem avisar; constância diz "nos 1 dias"; percentual de gordura perde a
   cintura no histórico do método Navy; proteína recomenda 210–285 g/dia
   para 130 kg em "ganhar músculo" (sem peso ajustado, que já existe no
   perfil Mounjaro). Entram na auditoria diária das ferramentas, um a um,
   com caso novo no teste.

## 4. A contradição de confiança (decisão do Renato)

O site descreve a relação com o Montinho de cinco jeitos que se desmentem:

- "Guia editorial independente" / "Não vendemos pacotes de treino" (home, cidades, /sobre/);
- "Entre as opções analisadas" (mas nenhuma outra opção é mostrada);
- "recomendação editorial, não um anúncio";
- "um projeto de conteúdo ligado ao Montinho Personal" (teste presencial ou online);
- "a indicação não é resultado editorial neutro" (calculadora);
- e a caixa do autor se chama **"Quem recomenda — Montinho Personal"**: o
  recomendado assina a própria recomendação.

A Juliana percebeu e recuou. Leitor que detecta contradição não clica — e o
Google também avalia transparência. **Proposta:** uma frase única e honesta
no site todo, por exemplo: *"O Personal por Perto é um projeto do Montinho
Personal. Os guias e calculadoras são gratuitos e servem para qualquer
pessoa; quando o acompanhamento online faz sentido para você, a gente
indica o dele."* Honestidade aqui **aumenta** a conversão: tira a sensação
de pegadinha. **Precisa do Renato** dizer qual é a relação real.

## 5. O que despertaria o desejo de clicar — a resposta

Quem chega ao site está com uma dúvida (quanto custa, quanto comer, se
consegue sozinho). O clique acontece quando o botão **continua a conversa
que a página começou**, com risco zero e uma pessoa real do outro lado.
Seis alavancas, em ordem de força:

1. **Levar o resultado da pessoa, não um convite genérico.** O melhor
   convite do site já existe: as calculadoras que mandam o resultado pronto
   ao WhatsApp ("A conta deu 3 a 5 doses de whey por dia…"). Estender a
   todas, com o botão dizendo isso:
   **"Mandar meu resultado para o Montinho"** em vez de "Falar com o
   Montinho sobre acompanhamento online". Faltam justamente nas que recebem
   os cliques da barra fixa: Meu treino faz sentido, Treino para minha
   rotina, Diagnóstico da constância, e em pace, passos, gordura e descanso
   (hoje só têm "compartilhar com um amigo").
2. **Dizer o que acontece depois do toque.** Hoje só a home (a 74% da
   rolagem) diz quem responde. Embaixo de todo botão de WhatsApp, uma linha:
   *"Quem responde é o próprio Montinho, geralmente no mesmo dia. Sem
   compromisso e sem robô."* (só se for verdade o prazo).
3. **Uma oferta pequena e concreta, grátis.** "Fale comigo" pede confiança;
   "Me manda seu objetivo que eu te devolvo uma análise de 3 pontos do seu
   treino" entrega valor antes. Exige o Montinho ter tempo de responder em
   até 24 h — **decisão do Renato**.
4. **Preço, nem que seja "a partir de".** A Juliana procurou "personal
   trainer são paulo preço", viu faixas do mercado e **nenhum preço do
   Montinho** em lugar nenhum. Na página de maior intenção (guia de preço),
   um bloco logo depois da primeira tabela: *"E o acompanhamento online do
   Montinho? A partir de R$ X/mês, com treino montado para você, ajustes
   toda semana e conversa direta no WhatsApp."* Sem o preço real, o bloco
   não entra — **precisa do Renato**.
5. **Prova parecida com quem lê.** A única prova fora de Alphaville é o
   antes e depois do próprio Montinho (que termina em foto de fisiculturista
   sem camisa — ótimo para homem, distante da Juliana). A vitrine de
   alunos existe, mas só nas 13 páginas de Alphaville. Um depoimento de uma
   linha, de aluno real com consentimento, ao lado de cada botão principal,
   variando por tema (iniciante, mulher, 40+, Mounjaro). **Precisa do
   Renato** liberar os depoimentos fora de Alphaville.
6. **Responder a objeção do iniciante.** O site diz em um lugar que online
   é "para quem já sabe executar os exercícios" e em outro que é para
   "iniciantes que querem começar com segurança". A Juliana, iniciante,
   desistiu do online na FAQ. Falta uma explicação de **como o Montinho
   ensina um iniciante a distância** (vídeo de cada exercício, correção por
   vídeo do aluno, progressão). Isso destrava o maior público do site.

## 6. Plano priorizado

### Agora (defeitos — de uma vez, sem mexer em datas)

| # | o quê | onde |
|---|---|---|
| D1 | Aviso de cookies compacto no celular; botão do WhatsApp acima dele; barra fixa não trava | `Base.astro`, `stickyBar.client.ts`, aviso de cookies |
| D2 | Calculadora de preço: aceitar cidade digitada; coerência mensal × avulsa | `calculadoraPreco` (auditoria diária) |
| D3 | Erros de conta/texto das ferramentas (item 3 da seção 3) | auditoria diária, com caso novo no teste |
| D4 | Teste "Encontre seu personal ideal": recomenda presencial (autonomia 5) e no mesmo resultado diz "Compatibilidade: alta" com o online; campo de cidade vira "São Paulo — SPSão Paulo" | ferramenta personal ideal |
| D5 | Teste presencial ou online sem cidade diz "não atende presencialmente a sua região" sem perguntar a cidade | ferramenta presencial ou online |
| D6 | Números que se desmentem: teste "8 perguntas" × "Onze" (são 11); "1 minuto" × "três minutos"; "3+ espaços" com 10 no mapa | textos das ferramentas e cidades |
| D7 | Busca do menu: "preço" devolve 6 cidades (Ouro Preto, Formosa do Rio Preto…) em vez do guia de preço; "kcal" no hub não acha nenhuma das 19 calculadoras | busca do header e do hub |

### Rápido, alto impacto (1–2 semanas; começar por amostra e medir)

| # | o quê | por quê |
|---|---|---|
| R1 | Botão principal do bloco "Personal por Perto recomenda" vira **"Conversar com o Montinho no WhatsApp"** (mensagem da cidade pronta); o site externo vira link secundário | hoje o principal manda para o site externo, um passo a mais antes da conversa |
| R2 | No celular, uma linha de WhatsApp logo depois da seção de preço da cidade | o primeiro WhatsApp de uma cidade está a 78–87% da página (~25 telas); no desktop está a 12–15% |
| R3 | Linha "o que acontece depois" sob todo botão de WhatsApp | objeção nº 1 não respondida |
| R4 | No máximo 2 destinos por página (WhatsApp + um), tirando Instagram duplicado, botões da caixa do autor e repetições de "Como avaliamos": cidade cai de ~20 para ~8 links | excesso de escolha e cegueira de banner |
| R5 | Botões com verbo de resultado: "Mandar meu objetivo para o Montinho", "Mandar meu resultado…" | "Conhecer o trabalho" não diz o que ganho |
| R6 | Mensagem do botão flutuante conforme a página (cidade, artigo, ferramenta) e, no desktop, "Tirar dúvida com o Montinho" no lugar de "Fale comigo" | a função já existe no site |
| R7 | Botões que abrem WhatsApp sem avisar ("Ver como funciona", "Conhecer a consultoria online") ganham o ícone/rotulo de WhatsApp; "Acompanhamento online" do menu diz que vai para outro site | toque que surpreende vira desconfiança |
| R8 | `data-track` estável em cada bloco do Montinho + contar no WhatsApp, por 30 dias, as conversas que começam com "Vim pelo…" | hoje não dá para saber qual bloco converte; a contagem no WhatsApp mede até quem recusou cookies |

### Médio prazo (3–8 semanas)

| # | o quê |
|---|---|
| M1 | **Reescrever `/montinho-personal/` como página de venda**: WhatsApp no topo; como funciona em 3 passos; para quem é e para quem não é; preço "a partir de"; depoimentos de alunos; perguntas de objeção (iniciante, vergonha, tempo, dor, Mounjaro). Hoje não tem WhatsApp no corpo e os dois botões vão para fora |
| M2 | "Mandar meu resultado para o Montinho" como padrão em todas as ferramentas (com o resultado na mensagem) |
| M3 | "Treino para minha rotina" entrega uma grade vazia ("Corpo inteiro A/B/C" sem exercício): ou entrega exercícios de exemplo, ou vira o gancho natural — "quer essa grade preenchida para você? manda para o Montinho" |
| M4 | Seção "Online funciona para iniciante?" com o método do Montinho, ligada das FAQs de cidade que hoje dizem o contrário |
| M5 | Prova social curta (1 linha + foto) nos blocos de conversão; bloco específico de Mounjaro no lugar do genérico |
| M6 | Guia de preço: a tabela de 985 cidades em ordem alfabética (123.897 px ≈ 147 telas no celular) vira uma busca "digite sua cidade"; FAQ, calculadora e Montinho sobem para antes da lista |
| M7 | Tabelas cortadas no celular sem aviso de que rolam para o lado (cidade: coluna "Melhor para"; guia de preço: coluna "Online", justamente a que interessa) → indicação "deslize →" ou cartões empilhados |
| M8 | Ferramentas: formulário acima da dobra no celular (hoje em 7 calculadoras o 1º campo está a ~780–930 px numa tela de 844, e o resultado a 1,5–2,3 telas); peso digitado numa ferramenta vem preenchido na próxima |

### Longo prazo (2–6 meses)

| # | o quê |
|---|---|
| L1 | Sistema de depoimentos com consentimento e fonte única (o feed da vitrine já é a base) |
| L2 | Testes A/B, um de cada vez, 4 semanas, medindo cliques no WhatsApp por 1.000 visualizações e vigiando o Search Console. Com ~50 cliques/mês, só mudanças grandes dão leitura |
| L3 | Funil "ferramenta → resultado → WhatsApp" como espinha da estratégia: as ferramentas são o que mais atrai gente nova e já carregam o contexto da conversa |
| L4 | Unificar o visual das ferramentas (hoje parecem dois produtos: as antigas com hero escuro e CTA; as novas com cartões de modo e só compartilhamento); recursos de usuário avançado: calculadora de anilhas no 1RM, tela acesa no timer de descanso, kg/lb, histórico |
| L5 | Acessibilidade: texto branco nos botões laranja tem contraste 3,12:1 (mínimo 4,5:1) — escurecer o laranja do botão |

### O que NÃO fazer

- Pop-up de tela cheia, contagem regressiva falsa, "últimas vagas" sem ser verdade.
- Montinho em páginas de humor (regra fixa).
- Promessa de resultado ou de cura; dor sempre com ressalva.
- Mexer em centenas de páginas de uma vez: R1–R6 entram primeiro numa
  amostra (ex.: 20 cidades), medem 2–4 semanas e só então se espalham.

## 7. Decisões que são do Renato

1. **Qual é a relação real entre o portal e o Montinho**, para a frase única
   de transparência (seção 4).
2. **Preço "a partir de"** do acompanhamento online (alavanca 4, M1).
3. **Depoimentos de alunos fora de Alphaville** — quais podem ser usados e
   com que consentimento (alavanca 5, M5).
4. **Oferta grátis de entrada** (análise do treino / plano de 4 semanas) e
   prazo de resposta que o Montinho consegue cumprir (alavanca 3).
5. Se o atendimento **presencial em São Paulo** existe ou não (hoje uma FAQ
   diz "pode ser combinado" e o teste diz "não atende a sua região").

## 8. O que o site já faz bem (não mexer)

- Ferramentas sólidas: nenhum erro de JavaScript, sem rolagem lateral no
  celular, teclado numérico certo, foco visível, validação clara. A
  calculadora de emagrecimento e o timer de descanso estão acima de
  Calculator.net, Tecnonutri e MFIT.
- A barra fixa e o slide-in convidam para uma ferramenta, não para a venda,
  e só aparecem depois de leitura real — escolha certa, que não irrita.
- Mensagens pré-preenchidas com o contexto (cidade, resultado) são o melhor
  ativo de conversão do site.
- Preço da cidade já no primeiro parágrafo da página de cidade.

## 9. Limites desta análise

Terceiros bloqueados de propósito (YouTube, WhatsApp, Instagram, site do
Montinho): os destinos externos foram avaliados pelo link e pela mensagem.
Build local: velocidade de carregamento não reflete rede de celular real.
GA4 não consultado (o acesso pelo Supermetrics não está aprovado).

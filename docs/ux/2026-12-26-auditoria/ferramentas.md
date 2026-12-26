# Auditoria de usabilidade e produto — ferramentas do Personal por Perto

**Data:** 26/12/2026 · **Ambiente:** build local em `http://127.0.0.1:4321` · **Método:** Playwright (Chromium), desktop 1280×900 e celular 390×844 (`isMobile`, `hasTouch`), terceiros bloqueados. Cada ferramenta foi usada várias vezes, com entradas realistas e de borda (vazio, 0, texto, vírgula decimal, valores impossíveis, unidade errada). Nenhum arquivo do repositório foi alterado.

**Pasta de evidências:** `/tmp/claude-0/s/698531358923/scratchpad/ux/agentes/ferramentas/`
- `shots/` — capturas (`mobile_*_fold.png` / `desktop_*_fold.png` = primeira dobra sem interação; `<ferramenta>-m-app-1..3.png` = calculadora rolada no celular; `<ferramenta>-m-res-*.png` = resultado; `<ferramenta>-d-app.png` = desktop; `wiz-<ferramenta>-result-*.png` = resultados dos questionários).
- `survey.json`, `out1..4.json`, `wiz-*.json` — dados brutos (posições, textos, entradas e saídas).
- Scripts: `survey.js`, `calc.js` + `spec*.json`, `wizrun.js`, `misc1.js`, `misc2b.js`, `wa.js`, `tops.js`, `a11y.js`, `persist.js`, `hub.js`.

Legenda de severidade: **alta** = conta/link quebrado, perda direta de conversão ou de credibilidade; **média** = atrito real ou inconsistência visível; **baixa** = polimento.

---

## 1. Resumo executivo

O conjunto é tecnicamente sólido e muito acima da média brasileira (fontes citadas, faixas em vez de número falso-preciso, avisos de saúde, validação com mensagem, `inputmode` correto em todos os campos, foco visível, zero erro de JavaScript, zero rolagem lateral no celular). O timer de descanso e a calculadora de emagrecimento (com queda do gasto e constância) são melhores que o equivalente em Calculator.net, Tecnonutri ou MFIT.

Os problemas estão em três lugares:

1. **Pontes para o Montinho quebradas ou ausentes justamente onde o resultado acabou de aparecer.** O botão de WhatsApp da calculadora de whey é `https://wa.me/` puro (sem número, sem texto). Pace, passos, percentual de gordura e descanso não têm CTA do Montinho perto do resultado, só "compartilhar com amigo". Nos questionários, o Montinho só aparece a 68–80% da página.
2. **Contas e textos que um usuário experiente percebe como errados:** preço do personal (presencial 3×/semana em Campinas a "R$ 360 a R$ 950 por mês", ou seja, R$ 28 por sessão contra "avulsa R$ 70 a R$ 160"); Personal Score citando "dificilmente é ajustado" quando a resposta foi "Às vezes"; "5.30" lido como 5:18 na corrida; unidade "metros" no pace gerando "6000:00 /km" sem aviso; proteína de 285 g/dia para 130 kg "ganhar músculo".
3. **Distância até o primeiro resultado no celular.** Nas calculadoras com o hero escuro, o primeiro campo fica em 880–930 px (abaixo da dobra de 844 px) e o banner de cookies cobre ~40% da tela na primeira visita. As páginas têm de 19 a 26 telas de altura.

---

## 2. Visão geral medida (celular 390×844)

| Ferramenta | 1º controle (px) | Resultado (px) | Telas até o resultado | Altura da página (telas) | Toques mínimos até o resultado | CTA do Montinho junto do resultado? |
|---|---|---|---|---|---|---|
| Proteína | 896 | 1.453 | 1,7 | 25,8 | 0 (abre com padrão) | Sim (WhatsApp com o resultado) |
| Whey | 934 | 1.932 | 2,3 | 21,3 | 0 | **Link quebrado** |
| 1RM | 789 | 1.409 | 1,7 | 19,6 | 0 | Sim |
| Emagrecimento | 890 | 1.700 | 2,0 | 20,8 | 0 | Sim |
| Gasto calórico diário | 777 | 1.396 | 1,7 | 19,1 | 0 | Sim |
| Calorias corrida | 688 | 1.436 | 1,7 | 21,9 | 0 | Sim |
| Calorias caminhada | 718 | 1.232 | 1,5 | 22,6 | 0 | Sim |
| Pace | 456 | 986 | 1,2 | 25,7 | 2–3 (distância + tempo) | **Não** (só compartilhar) |
| Passos | 539 | 984 | 1,2 | 22,4 | 0 | **Não** |
| % de gordura | 531 | 1.598 | 1,9 | 24,4 | 5 campos + sexo | **Não** |
| Descanso entre séries | 704 | ~1.900 | — | 24,3 | 4 | **Não** |
| Treino p/ minha rotina | 828 (botão) | 828 | 1,0 | 12,4 → 18 após resultado | 8 | Não (manda para outra ferramenta) |
| Meu treino faz sentido? | 862 | 862 | 1,0 | 10,4 → 14 | 10–12 | Não |
| Diagnóstico da constância | 963 | 963 | 1,1 | 12,4 → 15,5 | 11–12 | Não |
| Personal Score | 949 | 949 | 1,1 | 14,1 → 20 | 14–15 | Só com nota baixa ("Quer um ponto de comparação?") |
| Preço do personal | 894 | ~1.400 | 1,7 | 9,3 | 3–4 | Sim ("Conhecer o acompanhamento do Montinho") |

Sem erros de JavaScript nem de console nas 17 páginas (só `ERR_FAILED` de terceiros bloqueados de propósito). Sem rolagem lateral. Carregamento local de 70 a 125 ms.

---

## 3. Achados por ferramenta

### 3.1 Hub `/ferramentas/`
Capturas: `mobile_ferramentas_fold.png`, `hub-m-busca.png`, `hub-m-calorias.png`, `desktop_ferramentas_fold.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| A busca não entende sinônimos óbvios | "kcal" → "Não encontramos uma ferramenta exatamente para isso", embora existam 19 ferramentas de calorias. "creatina" devolve "Treino para Minha Rotina" e "Preço do Personal" como "mais próximas" | média | Lista de sinônimos (kcal↔calorias↔gasto, ritmo↔pace, carga máxima↔1RM, IMC↔gordura, suplemento→whey/proteína) e, sem resultado, sugerir a categoria e não ferramentas aleatórias |
| Categorias pouco intuitivas | Proteína, whey, pace, passos, emagrecimento e % de gordura estão em "Treino 12". "Calorias 19" mistura gasto diário com 18 esportes | média | Abas por objetivo: "Emagrecer", "Ganhar massa", "Correr", "Organizar treino", "Escolher personal"; ou separar Nutrição / Corrida / Musculação |
| Hub longo: 16,1 telas no celular | Os mesmos cartões se repetem ("Comece por estas" e depois a lista; "Treino para Minha Rotina" aparece 2×) | baixa | Retirar a repetição; mostrar 6 destaques e "ver todas" |
| Placeholder cortado e chips escondidos | "Busque uma dúvida ou fe…"; a linha de chips corta "Calorias" sem pista de rolagem | baixa | Placeholder curto ("Ex.: proteína, pace, preço"); sombra ou seta indicando rolagem lateral |
| Cartões sem prova de uso | Todos dizem "Resultado na hora · Grátis" | baixa | Mostrar a pergunta que cada ferramenta responde e um exemplo ("70 kg → 110–155 g") |

### 3.2 Calculadora de proteína
Capturas: `mobile_ferramentas_calculadora-de-proteina_fold.png`, `proteina-m-app-1..3.png`, `proteina-m-res-emag.png`, `proteina-m-res-130.png`, `proteina-d-app.png`

Pontos fortes: abre já com resultado (70 kg → "110 a 155 g de proteína por dia"), divide por refeição, cita a fonte (Morton 2018, Bandegan 2017) e tem perfil para Mounjaro que usa peso ajustado ("a conta usa 71 kg — o peso de IMC 25"). Converte altura digitada em metros (1,75) sem reclamar.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Na primeira visita no celular, o formulário fica abaixo da dobra | O hero escuro e o lead longo ocupam a tela; 1º campo em 896 px, resultado em 1.453 px; o banner de cookies cobre o resto (`mobile_..._proteina_fold.png`) | média | Hero compacto no celular (H1 + 1 linha); começar a calculadora em ≤ 450 px como já fazem pace e passos |
| Obesidade: a conta por peso total vale para "Ganhar músculo"/"Emagrecer", mas não para GLP-1 | 130 kg / 175 cm, "Ganhar músculo" → "210 a 285 g"; o aviso diz "Leia o número acima como um teto". No perfil Mounjaro a ferramenta ajusta o peso sozinha | média | Com IMC ≥ 30, aplicar o peso ajustado em todos os perfis (como já faz no GLP-1) e mostrar os dois números |
| Campo vazio apaga o resultado sem mensagem | Peso vazio → resultado some, nenhum texto | baixa | "Preencha o peso para ver a sua faixa" |
| Sem kg/lb nem memória do peso | Peso digitado não passa para whey nem gasto (não há `localStorage` nem parâmetro na URL) | baixa | Perfil local (peso, altura, idade, sexo) compartilhado entre as ferramentas |
| O resultado não vira ação | Mostra g/dia e g/refeição, mas nada de "exemplo de dia" ou "quanto disso é 1 frango + 2 ovos" | média | Mini "prato de exemplo" e link "tabela de proteína nos alimentos" junto do número |
| CTA: hierarquia invertida | O botão primário (preto) é "Encontrar personal na minha cidade"; o do Montinho é contornado e genérico: "Falar com o Montinho sobre acompanhamento online" (a mensagem pronta do WhatsApp é boa: "A referência deu 110 a 155 g por dia. Queria entender como o treino…") | média | Ver seção 6 |

### 3.3 Calculadora de whey
Capturas: `whey-m-app-1..3.png`, `whey-m-res-150.png`, `whey-m-res-dose.png`, `whey-m-cta.png`, `whey-d-app.png`

Pontos fortes: parte do que a pessoa já come ("Com 150 g na comida, você já bate o mínimo…"), alerta educativo ("Mais de 2 doses por dia é sinal de que a comida está curta, não de que falta pó"), custo por grama de proteína e validação de rótulo impossível ("A proteína por dose não pode passar do tamanho da dose").

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **Botão de WhatsApp do Montinho quebrado** | `data-track="ferramenta-whey:cta-whatsapp"` tem `href="https://wa.me/"` fixo no HTML (`src/pages/ferramentas/calculadora-de-whey.astro`, linha 359) e continua igual depois de mexer nos campos. Abre o WhatsApp sem número e sem texto. Nas outras calculadoras o link é preenchido pelo JS com o resultado | **alta** | Preencher como em proteína/1RM: número + "Vim pela calculadora de whey… deu X doses por dia…" e cobrir com teste |
| Resultado a 2,3 telas no celular; 7 campos antes do custo | Dose, proteína por dose, peso, altura, perfil, quanto já come; o custo ainda vem depois | média | Dividir em duas abas: "Quantas doses?" e "Vale o preço?" (comparar 2 potes lado a lado) |
| Comparador de potes ausente | O texto diz "Para comparar dois potes, troque os números" | média | Botão "+ comparar outro pote" com ranking de R$/g de proteína |
| Altura não muda nada visível na conta de doses | Campo de altura obrigatório na seção "Você" | baixa | Esconder ou explicar que serve só para o IMC ≥ 30 |

### 3.4 Calculadora de 1RM
Capturas: `1rm-m-app-1..3.png`, `1rm-m-res-agach.png`, `1rmb-m-res-jasei.png`, `1rm-d-app.png`

Pontos fortes: faixa das sete fórmulas, RIR, aviso por exercício (leg press: "aqui tendem a superestimar"), modo "Já sei meu 1RM" com carga por repetição.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Cargas sem arredondamento para anilhas | "2 reps: 67 a 73 kg", "6 reps: 62 a 65 kg"; ninguém monta 67 kg | média | Arredondar para 2,5 kg (barra) / 1 kg (halter), com opção de incremento |
| Nada de plate calculator, kg/lb nem plano de progressão | É o que um usuário de Strong/Hevy espera | média | "Que anilhas pôr na barra" (barra de 20/15/10 kg) e "Progressão de 6 semanas com essa carga" (ponte natural para o Montinho) |
| Repetições > 15 bloqueadas sem alternativa | 20 reps → "Informe as repetições como número inteiro, de 1 a 15." | baixa | Aceitar até 20 com aviso de imprecisão, ou explicar por que 15 é o limite |
| Entradas absurdas aceitas | 2,5 kg × 10 → "3 a 3,5 kg de 1RM"; supino 500 kg não é contestado | baixa | Aviso leve para carga < 5 kg ou acima do recorde |
| Sem histórico de PRs | — | média | "Salvar este 1RM" por exercício (localStorage), como o % de gordura já faz |

### 3.5 Calculadora de pace
Capturas: `pace-m-app-1.png`, `pace2-m-res-mar.png` (maratona 3:59 → 5:40/km), `pace-m-res-5k.png`, `pace2-m-res-kmh.png`, `pace2-m-res-comp.png`, `pace-m-bug-unidade-metros.png`, `pace-d-app.png`

Pontos fortes: o melhor desenho de entrada do site. Seis modos em cartões, distâncias em chips, metas prontas ("10 km em 50 min", "Meia em 2h"), esteira, parciais, "Copiar o link deste cálculo" (estado na URL, ex.: `#m=pace&d=10k&t=3000`) e Web Share. Calculadora a 456 px do topo.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **Trocar a unidade reinterpreta o número digitado sem avisar** | Distância "Outra" = 7,5, 45 min, unidade → "metros" ⇒ "Seu pace 6000:00 /km · Velocidade média 0,01 km/h · Por 100 m (natação) 600:00/100 m" | **alta** | Converter o valor ao trocar a unidade (7,5 km → 7500 m) ou zerar o campo, e travar ritmos absurdos com aviso |
| Sem checagem de plausibilidade | 5 km em 10 min → "2:00 /km · 30 km/h" (mais rápido que o recorde mundial), sem aviso | média | Aviso acima de ~22 km/h: "Confira o tempo: esse ritmo é de elite mundial" |
| Segundos ≥ 60 deixam o campo inválido com mensagem genérica | 25 min 75 s → campos marcados como inválidos, mas o texto continua "Escolha a distância e preencha o tempo" | baixa | "Segundos vão de 0 a 59" ou converter (75 s → 1:15) |
| Sem ponte depois de "Pace para uma meta" | A meta "10 km em 50 min" é o momento de maior intenção (a pessoa quer melhorar), e só há "Compartilhar a calculadora" / "Enviar no WhatsApp" (para amigo) | **alta** (conversão) | "Quer uma planilha de 8 semanas para essa meta? Fale com o Montinho" com a meta e o pace atual na mensagem |
| Inconsistência visual com as calculadoras antigas | Sem hero escuro, sem bloco de CTA, botões de compartilhar como links sublinhados | média | Ver seção 4 |

### 3.6 Calculadora de percentual de gordura
Capturas: `gordura-m-app-1..3.png`, `gordura-m-res-rfm.png`, `gordura-m-marinha.png`, `gordura-m-marinha-2.png`, `gordura-m-res-imc.png`, `gordura-m-res-evol.png`, `gordura-d-app.png`

Pontos fortes: três métodos (RFM, Marinha, dobras), faixa de erro ("Faixa provável: 21% a 29%… erro típico de cerca de 4 pontos"), massa livre de gordura com ressalva ("não é só músculo"), **salvar avaliação e acompanhar a evolução** (único recurso de histórico do site) e aviso de altura convertida.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| A evolução perde a cintura nas avaliações pelo método da Marinha | Salvei uma avaliação Marinha (cintura 92, pescoço 39); a tabela mostra "26/12/2026 · 85,0 kg · — · 21% Marinha" | média | Gravar `mar-cintura` no campo Cintura do registro |
| Cintura digitada duas vezes | O modo Marinha usa `#cc-mar-cintura`; "Analisar tudo" pede de novo "Preencha sexo, idade, peso, altura e cintura" | média | Um só campo de cintura compartilhado entre modos e métodos |
| Nenhum valor padrão; sexo obrigatório antes de tudo | Abre vazio: "Escolha o sexo usado pela fórmula…" | baixa | Normal para medidas, mas dá para mostrar um exemplo pronto para quem só quer entender |
| Destaque ambíguo | "Analisar tudo" aparece com borda laranja na carga, sem estar selecionado e sem rótulo (`gordura-m-app-1.png`) | baixa | Etiqueta "recomendado" ou remover a borda |
| Sem CTA do Montinho perto do resultado | Só "Conhece alguém que vive olhando só para o número da balança? Compartilhar a ferramenta" | **alta** (conversão) | "Quer acompanhar essas medidas com alguém? Mande sua avaliação para o Montinho" junto do "Salvar esta avaliação" |

### 3.7 Calculadora de emagrecimento
Capturas: `emag-m-app-1..3.png`, `emag-m-res-homem.png`, `emag-d-app.png`

Pontos fortes: a melhor ferramenta de produto do conjunto. Prazo realista com o gasto caindo junto com o peso e a constância ("cerca de 15 meses — contra cerca de 9 meses na conta simples"), data estimada ("por volta de março de 2028"), peso por mês, avisos de consumo abaixo do metabolismo e de meta abaixo de IMC 18,5.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Nove controles antes do resultado; resultado a 2 telas | Sexo, idade, altura, peso, meta, estilo, déficit, constância | média | Os padrões são bons; no celular, mostrar o resultado antes dos ajustes finos (déficit e constância) ou fixar uma barra com o resultado |
| A tabela mês a mês pula meses | 110 → 85 kg mostra Mês 1–12 e depois "Meta"; 70 → 40 kg mostra "Mês 12, Mês 15, Mês 18" | baixa | Gráfico de linha simples em vez de tabela longa |
| Sem plano nem check-in | É o momento ideal para "vamos conferir daqui a 4 semanas" | média | "Salvar meu ponto de partida" + lembrete (ics/WhatsApp) e CTA de acompanhamento com o prazo na mensagem (já existe na mensagem do WhatsApp) |

### 3.8 Gasto calórico diário
Capturas: `gasto-m-app-1..3.png`, `gasto-m-res-homem.png`, `gasto-d-app.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Campo vazio apaga o resultado sem mensagem | Peso vazio → resultado escondido, nenhum texto | baixa | Mensagem como nos outros erros |
| Idade 90 aceita com aviso, idade 12 bloqueada: ok, mas a altura "2,1" é lida em silêncio como 210 cm | "altura 2,1" → metabolismo de 2.070 kcal, sem aviso; em passos o mesmo caso pergunta "você quis dizer 160 cm?" | baixa | Padronizar o comportamento de metros→cm (ver seção 4) |
| Resultado sem "e agora?" para quem quer emagrecer | O texto remete ao nutricionista; não há link para a calculadora de emagrecimento junto do número | média | "Simular quanto tempo até a minha meta →" levando os campos já preenchidos |

### 3.9 Calorias da corrida e da caminhada
Capturas: `corrida-m-app-1..3.png`, `corrida-m-res-90.png`, `corrida-m-res-meta.png`, `caminhada-m-app-1..3.png`, `caminhada-m-res-60.png`, `caminhada-m-res-passos.png`

Pontos fortes: modos "Sei a distância / Sei o tempo / Tenho uma meta", chips de pace, inclinação, "Acréscimo real ao dia" (desconta o metabolismo de repouso), aviso quando o ritmo é de caminhada.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **"5.30" vira 5:18 em silêncio** | Corrida: pace "5.30" → "Ritmo 5:18 /km"; "530" → erro "Informe um ritmo entre 3:00 e 12:00" | média | Ler "5.30", "5,30" e "530" como 5:30 (é assim que se digita no celular) ou perguntar |
| Ritmo 12:00 aceito como corrida | "correr 10 km em ritmo de 12:00 … 980 a 1.200 kcal", com aviso de caminhada | baixa | Oferecer o botão "calcular como caminhada" com os mesmos dados |
| Corrida de 100 km aceita sem comentário; caminhada de 600 min ganha aviso | Inconsistente | baixa | Mesmo tipo de aviso de "pouco prático" |
| Os dados não passam para o pace | O usuário digita o pace em duas ferramentas | baixa | Link "Ver parciais desse ritmo" com parâmetros na URL |

### 3.10 Calculadora de passos
Capturas: `passos-m-app-1..3.png`, `passos-m-preciso.png`, `passos2-m-res-falta.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Calorias escondidas atrás de um `<details>` fechado | "Deixar mais preciso e calcular calorias — altura, ritmo, peso — tudo opcional"; o resultado padrão diz "Quer estimar as calorias? Adicione o seu peso." | baixa | Campo de peso visível; altura dentro do `<details>` |
| Pergunta em vez de converter | Altura "1,60" → "Altura em centímetros: você quis dizer 160 cm?" (na proteína a conversão é silenciosa; no % de gordura é automática com aviso) | baixa | Padronizar (seção 4) |
| Sem ponte para o Montinho | Só "Encaixar treino na semana além das caminhadas" (link para rotina) e compartilhar | média | "Meta de passos + treino de força: peça um plano" |

### 3.11 Descanso entre séries (com timer)
Capturas: `descanso-m-result.png`, `descanso-m-result-2.png`, `descanso-m-timer.png`, `descanso-m-fim.png`, `descanso-m-fiz.png`

Pontos fortes: é a ferramenta de academia de verdade. Quatro toques até "2:00 a 3:00 — Comece com 2:30", depois "Terminei a 1ª série — iniciar descanso de 2:30", −15 s/+30 s, bipe e vibração, registro por série, "Como foi a série, comparada à anterior?" para ajustar o próximo descanso, anotação de carga e repetições, busca de exercício que funciona ("supin" → 5 variações; "stiff" acha), "Continuar de onde parou" ao recarregar.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Não mantém a tela acesa | "Deixe esta tela aberta: com o celular bloqueado, o aviso do fim pode atrasar." | média | Wake Lock API durante o timer |
| O registro da sessão some | "Fica só neste aparelho, durante esta visita." | média | "Salvar treino de hoje" + "Enviar meu treino de hoje ao Montinho" (registro de cargas é o que um personal quer ver) |
| Sem CTA do Montinho no resultado nem no fim do exercício | Primeiro link do Montinho a 73% da página ("Seguir @montinho_personal") | **alta** (conversão) | No "Terminei este exercício": "Quer um treino com séries, cargas e descanso já definidos? Fale com o Montinho" |
| Sem modo "treino inteiro" | Um exercício por vez | baixa | Lista de exercícios do dia com o timer encadeado |

### 3.12 Treino para minha rotina (questionário)
Capturas: `mobile_ferramentas_treino-para-minha-rotina_fold.png`, `wiz-rotina1-result-1..3.png`

Fluxo: 7 perguntas, 8 toques, resultado na mesma tela (bom). Resultado: "Full Body 3x por semana", semana ideal, semana mínima viável (2 sessões), versão de 20–25 min, prioridades e o que evitar.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **O resultado promete um treino e entrega uma grade vazia** | "Segunda — Corpo inteiro A", "Quarta — Corpo inteiro B", "Sábado — Corpo inteiro C", sem exercícios; o aviso diz "não prescreve exercícios, séries ou cargas" | **alta** (expectativa e conversão) | É o melhor gancho do site: "Quer o A, B e C montados para a academia do condomínio? O Montinho monta a partir destas respostas", com as respostas na mensagem do WhatsApp |
| Espaçamento estranho para full body | Seg / Qua / **Sáb** (intervalo de 1, 2 e 1 dia); o padrão é Seg / Qua / Sex | baixa | Distribuir de forma uniforme ou explicar |
| Os chips "Seu cenário" resumem só 2 de 7 respostas | "3 dias/semana · 30 a 45 minutos" | baixa | Incluir objetivo e local |
| Resultado com 5.070 px (6 telas) e a próxima ação mais destacada é outra ferramenta | "SEU PRÓXIMO PASSO — Descobrir meu principal gargalo →"; Montinho só a 68% da página | média | Resultado em blocos recolhíveis; CTA do Montinho no topo da seção "Para continuar" |
| Stepper "Meu mapa do treino" cortado no celular e empurrando o H1 para 472 px | "Invest…" cortado (`mobile_..._treino-para-minha-rotina_fold.png`); o botão de começar fica em 828 px, atrás do banner de cookies | média | Stepper compacto (barra + "etapa 2 de 7") ou movido para baixo do H1 |

### 3.13 Meu treino faz sentido?
Capturas: `wiz-sentido1-result-1..3.png`, `wiz-sentido2-result-1..3.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| A análise é honesta sobre o que não avalia, mas não oferece quem avalie | "O que esta análise não consegue avaliar: o volume semanal real… a qualidade da execução…" seguido só de artigos | **alta** (conversão) | Logo depois dessa lista: "Isso o Montinho avalia: mande o seu treino (foto ou planilha) para uma revisão" |
| Sem CTA no resultado "coerente" | "A estrutura parece coerente… O melhor próximo passo é executar o que já está montado" | média | "Quer saber se a progressão está certa? Envie suas cargas das últimas 4 semanas" |
| 9 etapas com seleção múltipla + "Continuar" em algumas | Mistura de toque único e "Continuar" quebra o ritmo | baixa | Indicar "escolha quantas quiser" e manter o botão fixo |

### 3.14 Diagnóstico da constância
Capturas: `wiz-const1-result-1..3.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| Erro de concordância no resultado | "Antes de mexer em exercício, vale desenhar uma estrutura que caiba nos **1 dias** que você realmente tem" | média | Singular/plural ("no 1 dia", "nos 2 dias") |
| Recomendação de 1 sessão/semana sem contexto de objetivo | "Monte a sua rotina-base para 1 sessão… 1 sessão · semana-alvo / 1 sessão · semana mínima" | baixa | Para 1 dia, sugerir full body + caminhadas e deixar claro que é o piso |
| 10 perguntas, 12 toques | — | baixa | Ok para diagnóstico; mostrar "≈ 1 min" no início |
| Sem ponte para quem precisa de cobrança externa | Constância é o problema que o acompanhamento resolve melhor | **alta** (conversão) | "O que mais segura a constância é ter alguém cobrando: conheça o check-in semanal do Montinho" |

### 3.15 Personal Score
Capturas: `wiz-score1-result-*.png` (75/100), `wiz-score2-result-*.png` (38/100), `wiz-score3-result-*.png` (89/100)

Pontos fortes: postura ética ("Antes de pensar em trocar de profissional, vale levar estas perguntas"), "Copiar perguntas", avaliação por modelo contratado. Com nota baixa aparece uma comparação respeitosa com o Montinho.

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **O texto cita uma resposta que o usuário não deu** | Pergunta 11 "Se a sua rotina muda, o treino é ajustado?" respondida "**Às vezes**" → resultado: "O que você relatou: Você relatou que o treino **dificilmente** é ajustado quando a sua rotina muda." (reproduzido 2×) | **alta** (credibilidade) | Texto por resposta ("às vezes é ajustado") ou genérico ("nem sempre é ajustado") |
| Rótulos contraditórios | No mesmo resultado: "Adaptação à sua rotina — Muito consistente" e "Capacidade de ajuste — Merece atenção" | média | Renomear ("Treino cabe na rotina" × "Ajuste quando a rotina muda") |
| 13 perguntas, 14–15 toques | — | baixa | Ok; mostrar o progresso em % |

### 3.16 Calculadora de preço do personal
Capturas: `preco-m-result.png`, `preco-m-result-2.png`, `mobile_ferramentas_calculadora-preco-personal_fold.png`

| Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|
| **Faixas mensal e por sessão incoerentes** | Campinas, presencial, 3×/semana (≈13 sessões/mês): "Por mês R$ 360 a R$ 950" × "Por sessão avulsa R$ 70 a R$ 160". R$ 360 / 13 = **R$ 28 por sessão presencial**, desconto de 60% sobre a avulsa mínima. Online sai a "R$ 180 a R$ 450" | **alta** (credibilidade e posicionamento de preço) | Revisar o modelo (pacote = avulsa × sessões × 0,7–0,9) e mostrar a conta; o piso baixo também ancora o online do Montinho para baixo |
| **Cidade digitada sem tocar na sugestão é ignorada** | Digitei "Xique-Xique" (a lista mostrava "Xique-Xique — BA") e toquei em Calcular → "REFERÊNCIA NACIONAL … R$ 200 a R$ 3.300", inútil | **alta** | Casar o texto exato (sem acento/maiúscula) com a lista ao calcular; com uma só sugestão, selecionar automaticamente |
| Próximo passo fora de contexto | Depois do preço: "SEU PRÓXIMO PASSO — Diagnóstico da Constância" | média | Depois do preço: "Presencial ou online?" e a comparação com o online do Montinho |
| O resultado não compara com o Montinho | "Esta estimativa é referência de mercado, não orçamento dele." | média | Mostrar "Online com o Montinho: a partir de R$ X" ao lado da faixa (com transparência), ou "peça o valor no WhatsApp" com cidade e frequência na mensagem |

---

## 4. Achados entre ferramentas (consistência, navegação, acessibilidade)

| # | Problema | Evidência | Sev. | Correção sugerida |
|---|---|---|---|---|
| T1 | **Duas gerações de interface** | Geração A (proteína, whey, 1RM, emagrecimento, gasto, corrida, caminhada): hero escuro + lead longo + cartão com campos, bloco de CTA "Encontrar personal / Falar com o Montinho". Geração B (pace, passos, % de gordura, descanso): sem hero, "O que você quer descobrir?" em cartões de modo, links sublinhados "Compartilhar a calculadora · Enviar no WhatsApp", sem CTA. Questionários: stepper "Meu mapa do treino" + botão laranja | média | Um só componente de ferramenta: cabeçalho compacto, cartão de modos, cartão de resultado padrão (número grande + 3 métricas + ação), barra de ações (salvar, compartilhar, CTA contextual) |
| T2 | Primeiro uso no celular: banner de cookies cobre ~40% da tela e esconde o botão flutuante e o início do formulário | `mobile_*_fold.png` (o banner começa em ~680 px) | média | Banner compacto (1 linha + 2 botões) no rodapé |
| T3 | O botão flutuante de WhatsApp cobre conteúdo | Cobre o fim de linhas de texto e de tabelas (`proteina-m-app-1.png`, `wiz-rotina1-result-1.png`, `descanso-m-result.png`); a mensagem é sempre genérica: "Vim pelo Personal por Perto e quero saber como funciona a sua consultoria." | média | Ocultá-lo enquanto o cartão da calculadora está na tela (o CTA contextual assume) e usar a mensagem do contexto |
| T4 | Conversão metro→cm em três comportamentos | Proteína: silenciosa; passos: pergunta "você quis dizer 160 cm?"; % de gordura: converte com aviso (`#cc-altura-convertida`) | baixa | Padrão: converter e avisar |
| T5 | Nenhuma memória entre ferramentas | Peso 88 na proteína → whey e gasto abrem com 70; `localStorage` só guarda o consentimento de cookies. Só pace (e % de gordura nas avaliações) guarda estado | média | "Meu perfil" local (peso, altura, idade, sexo, objetivo) preenchido automaticamente, com "não sou eu / limpar" |
| T6 | URL compartilhável só no pace | `#m=pace&d=10k&t=3000`; as outras perdem o estado ao recarregar | baixa | Parâmetros na URL em todas (permite "mandar meu resultado") |
| T7 | Compartilhar envia a ferramenta, não o resultado | Pace: `{"text":"Estou usando essa calculadora de pace…","url":…}`; % de gordura: "Suas medidas e seus resultados não vão junto." | média | Cartão-imagem opcional do resultado (1080×1350) com a marca; é o que faz Strava/Hevy circularem |
| T8 | Páginas de 19 a 26 telas no celular | `survey.json` (proteína 25,8; pace 25,7; % de gordura 24,4) | baixa | Índice fixo ("Calculadora · Tabela · Como calculamos · FAQ") e botão "voltar à calculadora" |
| T9 | Montinho aparece 10–12 vezes por página, quase tudo no rodapé | Proteína: links a 2%, 11%, 54%, 79%, 82%, 82%, 88%, 93%, 98%, 98% + flutuante | média | Menos repetição no fim e um CTA forte e contextual junto do resultado (seção 6) |
| T10 | Jornada "próxima ferramenta" só nos questionários | O mapa de 7 etapas liga rotina → constância → personal ideal → preço → score; as calculadoras não sugerem a próxima (proteína → whey; gasto → emagrecimento; 1RM → descanso; pace → calorias da corrida) | média | Rodapé do resultado: "Próximo cálculo que costuma vir depois", levando os dados |
| T11 | Contraste dos botões laranja | Branco sobre `#F1681D` = **3,12:1** ("Falar no WhatsApp", 18 px), abaixo de AA (4,5:1) para texto normal; texto laranja "Quem recomenda" 3,12:1 | média | Escurecer para ~#C4500F (≥ 4,5:1) ou usar texto ≥ 19 px em negrito |
| T12 | Acessibilidade boa no básico | Todos os campos têm `<label>` ou `aria-label`; `inputmode` decimal/numeric; foco visível (contorno de 3 px laranja nos chips, `a11y-d-focus-chip.png`); botões de 40–44 px; resultados com `role=status` | — | Manter. Faltam só os alvos de 40 px nos chips (≥ 44 recomendado) |
| T13 | Mensagens de validação bem escritas, mas a regra de campo vazio varia | "Informe um peso entre 35 e 250 kg." / "A meta precisa ser menor que o peso atual." — campo vazio, porém, só apaga o resultado | baixa | Mesma mensagem para vazio |

---

## 5. Ideias de funcionalidade (impacto × esforço)

| # | Ideia | Impacto | Esforço | Por quê |
|---|---|---|---|---|
| 1 | Consertar o WhatsApp do whey e pôr CTA contextual em pace, passos, % de gordura, descanso e questionários | Alto | Baixo | São seis ferramentas sem ponte no momento de maior intenção |
| 2 | "Meu perfil" local compartilhado (peso, altura, idade, sexo, objetivo) | Alto | Baixo | Tira 3–5 campos de cada ferramenta seguinte; dá base para personalizar o CTA ("82 kg, quer ganhar massa, 3 dias por semana") |
| 3 | Botão "Enviar meu resultado ao Montinho" com resumo de todas as ferramentas usadas na sessão | Alto | Baixo/médio | A conversa chega qualificada ("proteína 130–180 g, 1RM supino 90 kg, 3 dias/semana, gargalo: constância") |
| 4 | 1RM com anilhas (kg/lb, barra de 20/15/10 kg) e cargas arredondadas | Médio | Baixo | Padrão em Strong/Hevy; uso recorrente na academia |
| 5 | Wake Lock + "salvar treino de hoje" no timer de descanso | Médio | Baixo | Transforma a ferramenta em uso semanal |
| 6 | Cartão-imagem do resultado para Stories/WhatsApp | Médio | Médio | Aquisição orgânica; o pace e o emagrecimento já têm números "postáveis" |
| 7 | Rotina com exercícios de exemplo para A/B/C (2–3 por sessão, sem séries) e "versão completa com o Montinho" | Alto | Médio | Cumpre a expectativa do título "Monte um treino" e cria o gancho natural |
| 8 | Pace: "planilha para a meta" (n.º de semanas até a prova, volume semanal sugerido) | Alto | Médio | É exatamente o que o corredor pede a um treinador |
| 9 | Histórico/progresso para 1RM, peso e cintura (já existe no % de gordura) com gráfico | Médio | Médio | Volta à ferramenta e prova de evolução |
| 10 | Comparador de potes de whey (2–3 potes, ranking de R$/g de proteína) | Médio | Baixo | Busca comum; boa para compartilhar |
| 11 | Lembrete de check-in (ics ou WhatsApp) no emagrecimento e no % de gordura | Médio | Baixo | "Daqui a 4 semanas, refaça as medidas" |
| 12 | Busca do hub com sinônimos + abas por objetivo | Médio | Baixo | Hoje "kcal" não acha nada |

---

## 6. Como transformar usuários das ferramentas em conversas com o Montinho

**Diagnóstico.** Onde existe, a ponte é boa no conteúdo: a mensagem pronta do WhatsApp leva o resultado ("Vim pela calculadora de 1RM… Minha estimativa de 1RM deu 72 a 77 kg. Queria ajuda para usar isso no m…"), e há transparência ("o Montinho Personal é o profissional que assina o conteúdo do portal"). Mas: (a) visualmente é o botão secundário, sob o preto "Encontrar personal na minha cidade"; (b) o rótulo é igual em todas as ferramentas ("Falar com o Montinho sobre acompanhamento online"); (c) falta em seis ferramentas e está quebrado no whey; (d) no resto da página o Montinho aparece 10–12 vezes, o que cansa sem convencer.

**Propostas concretas (na ordem em que eu faria):**

1. **CTA com o resultado no rótulo, não só na mensagem.** Botão primário logo abaixo do número, por ferramenta:
   - Proteína: "Bater 110–155 g por dia com treino que aproveite isso → falar com o Montinho"
   - 1RM: "Montar 6 semanas de progressão a partir de 75 kg"
   - Pace (meta): "Quero uma planilha para 10 km em 50 min"
   - Emagrecimento: "Chegar a 70 kg em ~7 meses com acompanhamento"
   - Rotina: "Receber o treino A, B e C montado para a academia do condomínio"
   - Meu treino faz sentido?: "Pedir revisão do meu treino (mandar foto/planilha)"
   - Constância: "Ter check-in semanal para não parar de novo"
   - % de gordura: "Acompanhar minhas medidas a cada 4 semanas"
   - Descanso (fim do exercício): "Treino com séries, cargas e descanso já definidos"
   - Preço: "Ver quanto custa o online do Montinho para 3×/semana"
2. **Uma oferta de entrada concreta** em vez de "saber como funciona a consultoria": "Mande seu resultado e receba uma análise gratuita em até 24 h" ou "conversa de 15 min". É um pedido pequeno, combina com o tom editorial e qualifica a conversa.
3. **Merecer o clique pelo que a ferramenta não faz.** Várias já dizem com honestidade o que não avaliam ("a técnica, só alguém olhando de fora"; "O que esta análise não consegue avaliar…"). Ancorar o CTA nessa frase: "Isso é o que o Montinho avalia". Parece serviço, não propaganda.
4. **Gatilho por resposta nos questionários.** Constância com gargalo "plano maior que a semana", Score < 60, rotina com "Fico perdido na academia" ou "Não sei o que fazer": CTA forte no topo do resultado. Resultado "coerente/consistente": CTA leve.
5. **Resumo da sessão.** Guardar no aparelho o que a pessoa calculou e oferecer, a partir da 2.ª ferramenta, "Enviar tudo ao Montinho" com um resumo pronto. A conversa já começa com anamnese básica.
6. **Prova social no ponto de decisão.** Um depoimento curto e específico do tema junto do CTA (corredor que bateu sub-50; aluno que voltou a treinar 3×). Hoje a autoridade ("Revisado por Montinho") fica no rodapé.
7. **Menos repetição no rodapé.** Ficar com o bloco do autor e um CTA final. O espaço economizado vai para o CTA contextual acima.
8. **Medir.** Todos os CTAs contextuais com `data-track` por ferramenta e variante (rótulo genérico × contextual; primário × secundário). O whey hoje perde 100% dos cliques sem ninguém ver no GA4, porque o evento é disparado para um link vazio.

---

## 7. O que não foi possível verificar

- Comportamento no site no ar (CDN, GA4, YouTube): terceiros foram bloqueados de propósito.
- Teclado virtual real do iOS/Android: o `inputmode` foi conferido no HTML, não num aparelho.
- Calculadoras de calorias fora do escopo (bicicleta, natação etc.) e as ferramentas "Encontre seu personal ideal", "Presencial ou online?" e Hyrox não foram auditadas.
- O "Meu treino faz sentido?" com a divisão ABC mostrou "Você treina 4 dias por semana", mas o roteiro automático voltou etapas no meio (cliques em "← Voltar"); não confirmo como defeito sem refazer à mão.

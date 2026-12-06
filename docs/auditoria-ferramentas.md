# Auditoria diária das ferramentas (2 por dia)

Rotina pedida pelo Renato em 26/11/2026: toda ferramenta do site passa por
uma auditoria completa — navegador, botões, celular, testes automáticos e,
principalmente, **as contas 100% corretas** —, duas por dia, até a fila
acabar; depois a fila recomeça (as fórmulas e as fontes envelhecem).

## Os três especialistas (três passadas, nesta ordem)

Cada ferramenta é auditada por três olhares diferentes. As passadas não se
misturam: quem confere a conta não olha o código antes de refazê-la.

1. **Engenheiro de testes (QA) — navegador e funcionalidades.**
   `npm run build` e `npm run test:navegador -- <url>` (desktop e celular).
   Além do teste automático, um roteiro manual no Playwright, com print do
   celular (`--prints`): preencher valores normais, trocar cada aba, seletor
   e modo, clicar em tudo, e os casos de borda — campo vazio, zero, negativo,
   vírgula e ponto decimal, valor absurdo (peso 500, tempo 0), letras. Nenhum
   deles pode mostrar `NaN`, `Infinity`, `undefined`, resultado negativo ou
   tela quebrada. O resultado tem de mudar quando a entrada muda.

2. **Fisiologista do exercício / revisor de método — as contas.**
   Um **agente independente** (subagente novo, sem ver o código do motor)
   recebe só a fórmula e a fonte que a página declara e refaz a conta do zero
   para 5 casos: o exemplo padrão da página, dois casos comuns e dois de
   borda. O resultado dele é comparado com o que a página mostra no navegador
   e com o `test:<ferramenta>`. Diferença acima do arredondamento declarado é
   defeito. Ele confere também:
   - a fórmula escrita na página é a que o motor usa;
   - cada constante (MET, coeficiente, faixa) bate com a fonte citada — abrir
     a fonte (Europe PMC, órgão oficial); fonte bloqueada no ambiente: anotar
     e não contornar;
   - unidades e conversões (kg, min, km/h, kcal; bruto × líquido);
   - os números dos exemplos, tabelas e FAQs da página batem com o motor
     (número digitado à mão que diverge é defeito);
   - o arredondamento é o mesmo no resultado, na tabela e no texto.

3. **Especialista em experiência no celular.**
   Em 390×844: sem rolagem lateral, campos com o teclado certo
   (`inputmode`), botões com área de toque confortável, resultado visível sem
   caçar na tela, rótulos legíveis, foco e leitura por teclado funcionando.

## Depois das três passadas

- **Corrigir** o que apareceu, no mesmo dia. Conta errada é prioridade
  absoluta: corrige o motor, o teste e os números do texto juntos.
- **Reforçar o teste**: todo defeito achado vira um caso novo no
  `scripts/test-<ferramenta>.ts`, para não voltar.
- **Repetir**: build, `test:<ferramenta>`, `test:navegador`,
  `audit:canonical`, `audit:links`; depois do deploy, `test:navegador --base`
  no site no ar.
- `atualizadoEm` só sobe se algo visível mudou (número, texto, layout).
- Dúvida de método que não se resolve com a fonte (duas fontes divergem, a
  fonte mudou de edição): **não trocar a fórmula sozinho** — registrar aqui
  e levar ao Renato com as duas opções.
- Registrar a linha na tabela "Auditadas" e responder ao Renato, curto: as 2
  ferramentas, o que foi testado, se as contas bateram (com os casos
  conferidos), o que foi corrigido e o que ficou pendente.

## Fila (ordem: mais usadas e mais sensíveis a erro de conta primeiro)

| # | ferramenta | url | teste |
|---|---|---|---|
| 1 | Gasto calórico diário | `/calorias/gasto-calorico-diario/` | `test:gasto-diario` |
| 2 | Calculadora de emagrecimento | `/ferramentas/calculadora-de-emagrecimento/` | `test:emagrecimento` |
| 3 | Percentual de gordura | `/ferramentas/calculadora-de-percentual-de-gordura/` | `test:composicao` |
| 4 | Calculadora de proteína | `/ferramentas/calculadora-de-proteina/` | `test:proteina` |
| 5 | Calculadora de 1RM | `/ferramentas/calculadora-1rm/` | `test:1rm` |
| 6 | Calculadora de pace | `/ferramentas/calculadora-de-pace/` | `test:pace` |
| 7 | Calorias: caminhada | `/calorias/caminhada/` | `test:caminhada` |
| 8 | Calorias: corrida | `/calorias/corrida/` | `test:corrida` |
| 9 | Calorias: musculação | `/emagrecimento/quantas-calorias-queima-a-musculacao/` | `test:musculacao` |
| 10 | Calorias: bicicleta | `/calorias/bicicleta/` | `test:bicicleta` |
| 11 | Calculadora de passos | `/ferramentas/calculadora-de-passos/` | `test:passos` |
| 12 | Calculadora de whey | `/ferramentas/calculadora-de-whey/` | `test:whey` |
| 13 | Descanso entre séries | `/musculacao/descanso-entre-series/` | `test:descanso` |
| 14 | Preço do personal | `/ferramentas/calculadora-preco-personal/` | `test:preco` |
| 15 | Calorias: natação | `/calorias/natacao/` | `test:natacao` |
| 16 | Calorias: escada | `/calorias/escada/` | `test:escada` |
| 17 | Calorias: pular corda | `/calorias/corda/` | `test:corda` |
| 18 | Calorias: dança | `/calorias/danca/` | `test:danca` |
| 19 | Calorias: yoga e pilates | `/calorias/yoga-e-pilates/` | `test:yoga` |
| 20 | Calorias: futebol | `/calorias/futebol/` | `test:futebol` |
| 21 | Calorias: lutas | `/calorias/lutas/` | `test:lutas` |
| 22 | Calorias: hidroginástica | `/calorias/hidroginastica/` | `test:hidroginastica` |
| 23 | Calorias: tênis | `/calorias/tenis/` | `test:tenis` |
| 24 | Calorias: vôlei | `/calorias/volei/` | `test:volei` |
| 25 | Calorias: crossfit | `/calorias/crossfit/` | `test:crossfit` |
| 26 | Calorias: HYROX | `/calorias/hyrox/` | `test:hyrox` |
| 27 | Tempo de HYROX | `/ferramentas/calculadora-de-tempo-hyrox/` | `test:tempo-hyrox` |
| 28 | Calorias: basquete | `/calorias/basquete/` | `test:basquete` |
| 29 | Calorias: pingue-pongue | `/calorias/ping-pong/` | `test:pingpong` |
| 30 | Encontre seu personal ideal | `/ferramentas/encontre-seu-personal-ideal/` | `test:match` |
| 31 | Treino para minha rotina | `/ferramentas/treino-para-minha-rotina/` | `test:rotina` |
| 32 | Meu treino faz sentido | `/ferramentas/meu-treino-faz-sentido/` | `test:auditoria` |
| 33 | Diagnóstico da constância | `/ferramentas/diagnostico-da-constancia/` | `test:constancia` |
| 34 | Presencial ou online | `/ferramentas/presencial-ou-online/` | `test:formato` |
| 35 | Personal score | `/ferramentas/personal-score/` | `test:score` |
| 36 | Hub de calorias (tabela de esportes) | `/calorias/` | — (números vêm dos motores) |
| 37 | Central de ferramentas | `/ferramentas/` | `test:ferramentas` |

As de 30 a 35 são questionários, não contas: na passada 2 confere-se a lógica
de pontuação (toda combinação de respostas leva a um resultado, e o resultado
é o que as regras escritas dizem).

## Auditadas

| data | ferramenta | navegador e botões | contas (casos conferidos) | celular | corrigido | pendente |
|---|---|---|---|---|---|---|
| 27/11/2026 | 1. Gasto calórico diário | `test:navegador` desktop e celular ✓; roteiro próprio: 2 sexos e 3 estilos (resultados distintos), 10 entradas de borda por campo (vazio, 0, negativo, vírgula, ponto, 500, 9999, letras, 1e3, espaços): fora da faixa mostra mensagem e esconde o resultado, sem NaN; 0 erro de JS | revisor independente refez 5 casos + 6 linhas da tabela por peso (mulher 30/70/170 sedentária; homem 30/70/170 sedentário e ativo; mulher 45/62/158 vigorosa; homem 19/120/190 ativo; mulher 78/45/150 sedentária): todos batem com a tela (faixa, 10%, 1 h de exercício). Mifflin conferida no resumo do artigo (Europe PMC, PMID 2305711) | 390 px sem rolagem lateral; `inputmode` numérico/decimal; nenhum botão abaixo de 40 px | **arredondamento**: valor com final 5 podia cair para baixo por erro de ponto flutuante (ex.: metabolismo 1.625 × 0,20 = 324,999… → 320 em vez de 330). `arredondaKcal` passou a arredondar a partir de 6 casas; casos novos no teste. Nenhum número da página mudou | relatório da FAO 2004 (faixas 1,40–2,40 e o exemplo 1,55 → 1,75) não abre no ambiente: não conferido na fonte nesta rodada |
| 27/11/2026 | 2. Calculadora de emagrecimento | `test:navegador` desktop e celular ✓; roteiro próprio: os 12 botões (sexo, estilo, corte, constância), 10 entradas de borda por campo, meta maior que o peso, peso 500: mensagens certas, sem NaN; 0 erro de JS | revisor independente simulou dia a dia 5 casos (exemplo padrão; tabela 4 × 3 de quilos × corte; 4 constâncias; perda em 30 e 60 dias; duas bordas): os 30 números da página batem (prazos, pesos mês a mês com mês de 30 dias, equilíbrio 60,6 kg, 1.280 e 900 kcal da conta simples). Alertas de consumo abaixo do metabolismo e de IMC < 18,5 aparecem na borda certa | 390 px sem rolagem lateral; `inputmode` certo; nenhum botão abaixo de 40 px | **frase errada**: quando a meta é possível mas a conta passa de 3 anos (homem 120 → 90 kg, vigoroso, 750 kcal, 60%), a página dizia "o déficit acaba perto de 85,9 kg — antes da meta", com meta de 90 kg. Agora diz "Não chega em 3 anos com este plano" e o peso ao fim dos 3 anos; casos novos no teste. Mesmo ajuste de arredondamento do item 1 | — |
| 28/11/2026 | 3. Percentual de gordura | `test:navegador` desktop e celular ✓; roteiro próprio: os 5 modos, os 3 métodos, 3 e 7 dobras, os 2 sexos; bordas (vazio, 0, negativo, vírgula, letras, 999, cintura 60 e 500, idade 15): mensagens certas; 0 erro de JS | revisor independente refez RFM (homem 1,75/82 = 21%; mulher 1,65/78 = 34%; 95 → 90 cm = −2,05 pontos), Marinha (homem 180/90/40 = 18%; mulher 162/72/98/32 = 28%), dobras 3 e 7 dos dois sexos (14%, 14%, 24%, 24%), massa gorda e livre, índice de massa livre (22,9 e 20,5), IMC 26,1, faixa 56,7–76,3 kg, Boer 61,4 kg: tudo bate com a tela. RFM, Marinha, Jackson-Pollock, Boer e Schutz 2002 (18,9 e 15,4) conferidos no Europe PMC | 390 px sem rolagem lateral; `inputmode` decimal/numérico em todos os campos; nenhum botão abaixo de 40 px | **percentual negativo**: com medidas fora do comum (1,90 m e cintura de 50 cm; abdômen quase igual ao pescoço na Marinha) a tela mostrava "−12%" e faixa "2% a −8%". O motor ganhou a faixa plausível (2% a 70%) e a tela pede para conferir as medidas; casos novos no teste | **tabela de Gallagher 2000** (faixas por idade) não conferida na fonte: o artigo não é aberto e a editora recusa acesso no ambiente; fontes secundárias trazem versões diferentes, e o revisor lembra que o limite de cima corresponde a IMC 25 (não 24,9) e à linha de adultos brancos. Precisa de print da Tabela 3 do artigo |
| 28/11/2026 | 4. Calculadora de proteína | `test:navegador` desktop e celular ✓; roteiro próprio: os 7 perfis com 5 pesos (45 a 150 kg), 3, 4 e 5 refeições, bordas (vazio, 0, negativo, vírgula, letras, 999): mensagens certas; 0 erro de JS | revisor independente refez o exemplo (70 kg: 110–155 g, 28–39 g por refeição, IMC 24,2), a tabela 6 pesos × 5 perfis, 75 kg em todos os perfis (incluindo os meios 172,5 → 175 e 232,5 → 235), 110 kg × 1,65 m nos perfis de GLP-1 (peso de conta 68 kg: 80–110 e 110–150 g) e duas bordas: todos os números batem com a tela. Morton, Bandegan, ISSN, Helms, PROT-AGE e Schoenfeld conferidos no Europe PMC; Thomas 2016 não aberto | 390 px sem rolagem lateral; `inputmode` decimal; nenhum botão abaixo de 40 px | **referência errada**: a página dizia que a diretriz de GLP-1 de 2025 manda usar o peso saudável, "não o atual". O texto da diretriz (PMC12304835) diz que não há consenso sobre o peso da conta e que o peso atual pode superestimar muito; e pede para evitar, por tempo longo, 2 g/kg ou mais. Texto, FAQ e referência corrigidos; o uso do peso de IMC 25 fica dito como escolha da página; teste novo. Data de revisão sobe | duas dúvidas de método para o Renato: (a) o perfil "Mounjaro + treino" vai até 2,2 g/kg do peso saudável, acima dos 2 g/kg que a diretriz pede para evitar por tempo longo — manter ou baixar o teto para 2,0?; (b) o perfil "Definição" aplica 2,3–3,1 g/kg sobre o peso total, mas Helms 2014 dá a faixa por kg de massa magra — manter como teto (como a página já avisa) ou bloquear o perfil com IMC ≥ 30? |
| 03/12/2026 | 5. Calculadora de 1RM | `test:navegador` desktop e celular ✓; roteiro próprio: os 2 modos, os 5 exercícios (nota muda), reserva 0 a 4, bordas na carga, nas repetições e no 1RM (vazio, 0, negativo, vírgula, ponto, letras, 500, 9999, 1e3, repetições 16 a 100 e 8,5, reps + reserva acima de 15): mensagens certas, sem NaN; 0 erro de JS | revisor independente refez as 7 fórmulas em 5 casos (60 × 8; tabela do 1RM de 100 kg com faixa e meio; 60 × 6 com 2 na reserva; 40 × 15; 1RM 100 com 10 + 2 na reserva) e as frases de 71–80% e 86%: todos os números batem; o "meio" é a mediana das sete. Ele confirmou que Brzycki e Lander explodem perto de 37 repetições — a página já trava em 15 (feitas + reserva). LeSuer 1997, Brzycki 1993 e Mayhew 1992 não estão no PubMed/Europe PMC: constantes conferidas só nas citações-padrão | 390 px sem rolagem lateral; `inputmode` decimal/numérico; nenhum botão abaixo de 40 px | **eco da carga arredondado**: com 60,5 kg a frase dizia "Com 61 kg por 8 repetições" (e o 1RM digitado de 100,5 kg virava 101). Agora a carga e o 1RM digitados aparecem como foram digitados (`formataEntrada`); casos novos no teste. Nenhum número de exemplo mudou | as três fontes das fórmulas (LeSuer, Brzycki, Mayhew) não abrem no ambiente |
| 03/12/2026 | 6. Calculadora de pace | `test:navegador` desktop e celular ✓; roteiro próprio: os 6 modos, as 7 distâncias e "Outra" em km, metros e milhas, as 15 metas prontas, os 4 botões de "baixe o pace", os botões do resultado (comparar, outra coisa, limpar), bordas (tempo 0, negativo, 27,5 min, letras, 90 s, 100 h, 30 s nos 5 km, distância 0/−3/letras/99.999, pace 5:60, 70:00, velocidade 0/100/9,5): sem NaN nem "5:60"; alertas de ritmo impossível aparecem; 0 erro de JS | revisor independente refez mais de 130 números (lead, FAQs, as 2 tabelas da esteira, tempo final por pace, as 4 tabelas por tempo, os "sub", 3:00:02 da maratona a 4:16, 28:26 da meia, parciais de pista, projeção, natação, bike): **todos batem**. Jones e Doust 1996 conferido no PubMed (9 corredores, 10,5 a 18 km/h, 1% iguala a rua) | 390 px sem rolagem lateral; `inputmode` numérico/decimal em todos os campos; nenhum botão abaixo de 40 px | **aviso de distância**: com 99.999 km dizia só "um número maior que zero"; agora diz o limite de 1.000 km. **Texto da esteira** mais preciso pela fonte: nos dois ritmos mais leves do estudo (5:43 e 5:00) a esteira plana já não diferiu da rua. Casos novos no teste. Data de revisão sobe | recorde de Sawe (1:59:30, Londres 2026) não reconferido nesta rodada; as colunas de km/h das tabelas de tempo mostram "16" e as da esteira "16,0" (escolha de formato, não erro) |
| 04/12/2026 | 7. Calorias: caminhada | `test:navegador` desktop e celular ✓; roteiro próprio: os 4 modos (tempo, distância, passos, meta) com todos os atalhos, os 4 ritmos, inclinação 0/5/12/15%, bordas em peso, tempo, distância, passos e meta (vazio, 0, negativo, vírgula, ponto, letras, 500, 9999, 99.999): mensagens certas, sem NaN; 0 erro de JS | revisor independente refez 10 grupos (exemplo de 30 min; tabela por peso bruto e líquido; tempo de 10 min a 2 h; distância de 1 a 10 km; 4 ritmos; inclinação de 0 a 15%; 10 mil passos; metas de 300 e 500 kcal; 1 kg; FAQs semanais): todos batem. Ele apontou (1) que a inclinação usa 3,64 METs a 4,8 km/h, interpolando entre 4 e 5 km/h, quando o texto dizia "3,8 METs de 4,5 a 5,5 km/h"; e (2) que a cadência moderada de 115 é a interpolação arredondada para baixo (115,5 a 115,75, conforme se interpola em mph ou em km/h). CADENCE-Adults conferido nos resumos (PMID 30654810, 33168018, 34556146), mas a cadência por velocidade está só nas tabelas do texto completo; o Compêndio 2024 (PMID 38242592) não traz os METs no resumo | 390 px sem rolagem lateral; `inputmode` numérico/decimal; nenhum botão abaixo de 40 px | **texto do método**: agora diz que cada MET fica na velocidade típica da faixa (4, 5, 6 e 6,5 km/h) e que 4,8 km/h, a do 12-3-30, fica em 3,6 METs. **Formatação**: peso 70,5 kg voltava como "71 kg" na frase; "0.1 km" com ponto no aviso; "4050 kcal" sem separador. Casos novos no teste. Data de revisão sobe | **decidido em 04/12/2026** (Renato: "Pode seguir"): mantém a interpolação entre os centros das faixas, agora dita na página. Pergunta original: dentro da faixa moderada (4,5 a 5,5 km/h), usar os 3,8 METs do Compêndio para qualquer velocidade (a 4,8 km/h, 12% daria 321 kcal em vez de 315) ou manter a interpolação entre os centros das faixas (como está, e agora dito na página)? |
| 04/12/2026 | 8. Calorias: corrida | `test:navegador` desktop e celular ✓; roteiro próprio: os 3 modos com todos os atalhos (até a maratona), os 6 paces, pace digitado (8:00, 3:00, "5,5", letras, 0:00, 99:99), inclinação 0/5/12/15%, bordas em peso, distância, tempo e meta: mensagens certas, sem NaN; abaixo de 8 km/h aparece o aviso de que é caminhada; 0 erro de JS | revisor independente refez a equação da ACSM em 10 grupos (lead; 5 km em 6 paces; distância de 1 km à maratona; tempo em 3 paces; 5 km por peso; corrida × caminhada 38%; metas de 500 e 1.000 kcal e 1 kg; subida; coluna da ACSM e piso da faixa): todos batem. Compêndio 2024 e Margaria 1963 não aparecem no Europe PMC | 390 px sem rolagem lateral; `inputmode` numérico/decimal; nenhum botão abaixo de 40 px | **FAQ**: "varia menos de 4%" entre 7:00 e 4:30 → a conta dá 4,06%; agora "cerca de 4%". Mesmas correções de formatação da caminhada (peso digitado e "0,4 km"). Casos novos no teste. Data de revisão sobe | os METs do Compêndio na tabela de comparação (9,3; 12; 14,6) não foram conferidos na fonte nesta rodada |
| 05/12/2026 | 9. Calorias: musculação | `test:navegador` desktop e celular ✓; roteiro próprio: os 3 modos (sessão, semana, músculo ganho) com todos os atalhos, os 3 tipos de treino, bordas em peso, tempo, sessões e quilos de músculo (vazio, 0, negativo, vírgula, letras, 500, 99.999): mensagens certas, sem NaN; 0 erro de JS | revisor independente refez os 3 METs do Compêndio 2024 (3,5 / 5,0 / 6,0) para 70 kg, a tabela de 20 min a 2 h, o líquido, as 1.000 kcal (3,9× e 13,6 METs), 13 kcal/kg/dia do músculo (39 kcal e 14.240 kcal/ano com 3 kg) e a comparação com a caminhada (978 × 772): tudo bate. Farinatti 2011, Schuenke 2002 e Collins 1991 conferidos nos resumos do Europe PMC | 390 px sem rolagem lateral; `inputmode` decimal/numérico; nenhum botão abaixo de 40 px | **formatação**: peso 70,5 kg voltava como "71 kg" na frase; caso novo no teste. Nenhum número da página mudou (data mantida) | o revisor lembra que "quase 8 kg de músculo para 100 kcal/dia" vale para músculo somado ao corpo (se substituir gordura, 13 − 4,5 = 8,5 kcal/kg, quase 12 kg); o texto já diz "a mais" |
| 05/12/2026 | 10. Calorias: bicicleta | `test:navegador` desktop e celular ✓; roteiro próprio: os 4 modos (rua por tempo e por distância, ergométrica, meta) com todos os atalhos de tempo, distância, velocidade, potência e meta, bordas em peso, tempo, velocidade, distância, potência e meta: mensagens certas, sem NaN; 0 erro de JS | revisor independente refez a interpolação por velocidade (14 a 28 km/h e as razões 1,9 / 2,5 / 3,0), a ergométrica por watts e por esforço, as tabelas por tempo, distância e peso, a subida (11,9 METs; 563 → 1.440 kcal), as metas de 500 kcal e 1 kg e o líquido de 30 min/dia: todos batem | 390 px sem rolagem lateral; `inputmode` decimal/numérico; nenhum botão abaixo de 40 px | **texto**: "100 W = 6,8 METs implica eficiência de 20%" só vale descontando o repouso (bruta: 17%); agora a página diz as duas. **Formatação**: "1440 kcal" e "2010 kcal" sem separador; peso 70,5 kg como "71 kg". Casos novos no teste. Data de revisão sobe | Ettema e Lorås 2009: o resumo não traz a faixa de 18% a 25% de eficiência citada nas referências; conferir no texto completo |
| 06/12/2026 | 11. Calculadora de passos | `test:navegador` desktop e celular ✓; roteiro próprio: os 4 modos (passos em km, km em passos, quanto falta, medir o passo), os 4 ritmos, altura, peso e passo próprio, bordas (vazio, 0, negativo, "10.000", "7,5" passos, letras, 999.999, 1e3, km 1000, meta abaixo do feito): mensagens certas, sem NaN; 0 erro de JS | revisor independente refez a interpolação do CADENCE-Adults (passo de 71,9 cm a 115 passos/min), as tabelas de passos → km, km → passos, por altura e por minutos, os 4 ritmos, as calorias (401 kcal no centro, 295 de acréscimo, tabela por peso) e os 26 dias: batem com a regra da página (passos arredondados de 50 em 50 e de 100 em 100 acima de 10 mil; altura de referência 169,5 cm). Ding 2025, Paluch 2022, Banach 2023, Schoenfeld e Aragon 2018 e Richardson 2008 conferidos nos resumos do Europe PMC | 390 px sem rolagem lateral; `inputmode` numérico/decimal em todos os campos; nenhum botão abaixo de 40 px | **referência**: Richardson 2008 teve programas de 4 semanas a 1 ano (16 na mediana), e a página dizia "1,3 kg em 16 semanas"; corrigido no texto e na FAQ; caso novo no teste. Data de revisão sobe | os 10 mil passos dão 401 kcal aqui e 405 na calculadora de caminhada: a de passos tira a velocidade do passo × cadência (4,96 km/h), a de caminhada usa 5 km/h cravados. Diferença de método, dentro da estimativa; dá para alinhar se o Renato preferir |
| 06/12/2026 | 12. Calculadora de whey | `test:navegador` desktop e celular ✓; roteiro próprio: os 7 perfis, proteína no prato de 0 a 200 g, bordas em peso, altura, dose, proteína por dose, preço e pote (vazio, 0, negativo, vírgula, letras, valores absurdos): mensagens certas, sem NaN; 0 erro de JS | revisor independente refez as metas por perfil, as doses (1–3, 0–2, 5–7, 2–4, 2–3), o peso de IMC 25 do GLP-1 (68 kg), o custo por grama (R$ 0,21 e R$ 0,27), a concentração, os 28 g por refeição e os 3 ovos (TACO): tudo bate. Morton 2018 e Schoenfeld e Aragon 2018 conferidos nos resumos | 390 px sem rolagem lateral; `inputmode` decimal em todos os campos; nenhum botão abaixo de 40 px | **o que falta**: a página mostrava "Faltam 22 a 64 g para a sua faixa de 110 a 155 g" (a falta vinha da meta sem arredondar); agora a falta sai da meta mostrada (20 a 65 g), e as doses continuam da conta exata. **Texto**: "0 a 2 dose" → "até 2 doses". Casos novos no teste. Data de revisão sobe | segue a decisão pendente da calculadora de proteína: teto do perfil "Mounjaro + treino" em 2,2 g/kg (a diretriz pede evitar 2 g/kg ou mais por tempo longo) |

## Decisões do Renato

- **06/12/2026 ("Deixa tudo como está"):** (1) calculadora de proteína e de whey — o perfil "Mounjaro + treino" mantém o teto de 2,2 g/kg do peso saudável, e o perfil "Definição" segue aplicando 2,3–3,1 g/kg sobre o peso total, com o aviso de teto que a página já dá (dúvidas (a) e (b) da auditoria de 28/11); (2) calculadora de passos × calculadora de caminhada — os 10 mil passos continuam dando 401 kcal numa e 405 na outra (velocidade pelo passo × cadência versus 5 km/h cravados), sem alinhar. Nenhuma mudança no site.

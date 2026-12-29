# Alongamento antes do treino: ajuda ou atrapalha?

`/musculacao/alongamento-antes-do-treino/` · `src/pages/musculacao/alongamento-antes-do-treino.astro`

## Revisão de 29/12/2026 (rotina diária)

Busca no SerpApi (celular, São Paulo): "alongamento antes do treino", página + autocompletar
(`docs/pesquisas/2026-12-29-alongamento-antes-do-treino/1.json`). Secundária não foi
necessária: a principal veio com 4 perguntas, 12 outras pesquisas e visão de IA completa.

**Formato:** resultados de texto (Veja Saúde, BP, Panvel) misturados com vídeo do Facebook e
reel do Instagram, mais 10 vídeos curtos. Texto entra; há vídeo na página (Leandro Twin).
**Concorrentes:** Veja Saúde (1º), Facebook de clínica (2º), BP (3º), Instagram (4º), Panvel
(5º): duas posições do topo são redes sociais → busca boa para a pauta.
**Visão de IA:** resposta direta em uma frase ("priorize alongamentos dinâmicos e mobilidade
ativa, de 5 a 10 minutos, evitando estáticos longos com o músculo frio"), um bloco estático ×
dinâmico (cita 90 s) e uma rotina com repetições por movimento. Cita YouTube, Veja Saúde, BP,
Nike, Panvel e O Globo. O lead passou a responder do mesmo jeito, com fonte.

| dado da busca | o que mudou |
|---|---|
| visão de IA (resposta curta, 5 a 10 min) | lead ganhou a resposta curta |
| PAA "Qual o nome do alongamento antes do treino?" | FAQ nova (dinâmico / mobilidade ativa) e a abertura da seção nova |
| PAA "Quais alongamentos fazer antes de uma atividade física?" + AC pernas, glúteos, superior, braço, costas, costas e bíceps, corrida, em casa | H2 novo "Qual alongamento fazer antes do treino de cada dia" |
| PAA "O que fazer primeiro, cardio ou alongamento?" | FAQ nova, com a ordem recomendada por Behm 2016 |
| PAA "É bom se alongar antes do treino?", AC "faz mal", "é bom", "é necessário" | já respondidos (seção 1 e FAQ 1); a seção 1 ganhou os números de Behm 2016 |
| AC "ou depois" | já respondido ("O lugar de honra do alongamento") |

**Fonte nova:** Behm DG, Blazevich AJ, Kay AD, McHugh M. *Appl Physiol Nutr Metab* 2016;41(1):1-11
(PMID 26642915), resumo lido no PubMed: estático −3,7%; ≥60 s por músculo −4,6%; <60 s −1,1%;
dinâmico +1,3%; ganho de amplitude dura <30 min; sem efeito claro em lesões em geral ou por
sobrecarga; recomenda alongar dentro de aquecimento completo seguido de atividade dinâmica.

**Também:** link para `/musculacao/aquecimento-antes-do-treino/`, que a página não tinha (o
protocolo completo mora lá; aqui fica o "qual alongamento"). Ressalva de médico ou
fisioterapeuta na seção nova.

**Título:** sem proposta. O título já é a pergunta da busca ("ajuda ou atrapalha" cobre
"faz mal" e "é bom").

**Descrição — proposta (aguarda o Renato):**
- ATUAL (187 caracteres, acima do limite de 175; já estava na base de falhas do `audit:metadados`):
  "O que a ciência diz sobre alongar antes da musculação: quando o alongamento estático atrapalha, o que fazer no lugar (aquecimento dinâmico), se previne lesão e o momento certo de alongar."
- PROPOSTA (158): "Alongar antes do treino atrapalha? O que a ciência diz, qual alongamento fazer antes (o dinâmico) para pernas, superior e corrida, e quando deixar o estático."
- MOTIVO: cabe no limite e no celular, e passa a citar o que a revisão acrescentou (qual alongamento, por treino do dia), que é o que o autocompletar pede.

**Ficou de fora:**
- "Outras pessoas pesquisaram" "homem" e "#academia": não cabe (não pedem resposta diferente).
- "para iniciantes": não cabe à parte; a resposta é a mesma, e a página já linka o treino para iniciantes.
- Vídeos curtos (10 no resultado): a página já tem um vídeo; não vale trocar.
- Nenhum item virou artigo novo: "depois do treino" já é coberto aqui e em `/musculacao/o-que-fazer-depois-do-treino/`.

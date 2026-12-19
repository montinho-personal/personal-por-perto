# Artigo: Memes de dieta (`/humor-fitness/memes-de-dieta/`)

## Revisão de 19/12/2026 (rotina diária, parte 4 da pauta)

Pesquisa no SerpApi (celular, São Paulo): "memes de dieta" com o autocompletar de "meme de dieta", e, como a principal veio sem "As pessoas também perguntam", a secundária "frases de dieta engraçadas" com o autocompletar de "frases de dieta". JSON em `docs/pesquisas/2026-12-19-memes-de-dieta/1.json` e `2.json`.

**Formato:** os resultados são todos de rede social e imagem (Pinterest, TikTok, Facebook, Instagram). Nenhum site em texto entre os orgânicos: concorrência fraca para texto, mas a busca é de imagem. O valor do artigo está nas frases (busca de texto) e nos subtemas do autocompletar.

**Visão de IA (principal):** lista os temas do humor de dieta (segunda-feira eterna, negociação com a geladeira, "fora de casa não conta", frango e alface) e oferece frases curtas para WhatsApp. Cita Pinterest, Instagram, TikTok e Facebook (Jovem Pan). **Visão de IA (secundária):** só lista de frases prontas; cita Pinterest, Pensador, um blog, Seleções, TikTok e fraseengracada.com.br. Visão de IA não é fonte: as frases do artigo são próprias.

| sinal | onde entrou / por que ficou fora |
|---|---|
| AC "meme dieta segunda feira" | já coberto (seção da segunda-feira) |
| AC "meme dieta no trabalho"; IA "fora de casa a dieta não conta" | ✅ H2 "Fora de casa não conta: a dieta do rolê e a do escritório" |
| AC "meme dieta natal" | ✅ H2 "Dieta no Natal: o meme de dezembro", com links para as festas de fim de ano e começar agora ou em janeiro |
| AC "meme dieta da sopa", "da lua", "keto", "carnivora", "da selva" | ✅ H2 "As dietas da moda que viraram meme" (sopa, lua, cetogênica e carnívora, só como piada, sem afirmação de saúde). "Da selva" ficou de fora: não achei a que se refere |
| OP "Frases de dieta engraçadas", "Piada de dieta", "Frases de dieta para status"; AC "meme estou de dieta", "meme dieta e treino", "frases de volta a dieta" | ✅ H2 "Frases de dieta engraçadas para legenda e status" (12 frases próprias, diferentes das 8 de dieta em `frases-de-academia-engracadas`, que é linkada) |
| PAA "Qual é o meme mais engraçado sobre dieta?" | ✅ FAQ nova |
| PAA "Qual é uma frase engraçada sobre emagrecimento?" | ✅ FAQ nova |
| PAA "frases engraçadas para o Dia da Nutricionista" | ❌ não cabe: data comemorativa de outra profissão |
| AC "frases de dieta foco", "motivacionais", "de disciplina", "curtas"; OP "Foco na dieta meme", "Frases de dieta foco" | ❌ aqui: intenção de motivação séria, não humor → pauta, parte 1, item 36 |
| AC "meme dieta cadialina", "dieta é tudo", "dieta verde", "dieta balanceada", "tumblr" | ❌ não cabe: referência que não consegui identificar, ou termo genérico sem intenção de humor |
| OP "Figurinhas de dieta para WhatsApp", "Memes de comida para WhatsApp" | ❌ formato de imagem, que o texto não disputa |
| OP "Meme academia" | já existe: `memes-de-academia` |

**Fontes novas (lidas nos resumos do Europe PMC):**
- Westenhoefer J, Stunkard AJ, Pudel V. Validation of the flexible and rigid control dimensions of dietary restraint. Int J Eat Disord, 1999 (PMID 10349584): 54.517 participantes de um programa de emagrecimento; controle rígido associado a mais compulsão e IMC maior, flexível a menos compulsão e mais sucesso em 1 ano. Entrou na FAQ "Rir da dieta ajuda ou atrapalha", que antes dizia "a pesquisa sugere" sem fonte.
- Grilo CM, Shiffman S. Longitudinal investigation of the abstinence violation effect in binge eaters. J Consult Clin Psychol, 1994 (PMID 8063988): 50 mulheres; atribuições internas e globais ao episódio previram o seguinte mais cedo. Entrou na seção "Só um pedacinho".

### Título e descrição (proposta, aguarda o Renato)

- **ATUAL:** "Memes de dieta: rindo para não chorar no cutting"
- **PROPOSTA:** "Memes de dieta e frases engraçadas: da segunda-feira ao Natal"
- **MOTIVO:** "frases de dieta engraçadas" aparece no autocompletar e nas outras pesquisas, e o artigo agora tem a seção; "cutting" quase não aparece nas buscas de dieta em português.

- **Descrição ATUAL:** "Os memes de dieta que todo mundo vive: o começo eterno na segunda-feira, o "só um pedacinho", o cheat meal sem fim e a balança mentirosa — e o que eles dizem de verdade."
- **PROPOSTA:** "Os memes de dieta que todo mundo vive, da segunda-feira eterna ao panetone de dezembro, e 12 frases de dieta engraçadas para legenda e status."
- **MOTIVO:** anuncia as frases, que são a busca de texto dessa família.
- A descrição atual tem 177 caracteres e já falhava no `audit:metadados` (limite 175); a proposta tem 142 e resolve.

# Personal trainer no Sudoeste (Brasília) — doc da página

`/personal-trainer-sudoeste/`

## Revisão de 06/12/2026 (pedido do Renato)

**Por que revisar.** Zero impressões em 90 dias no GSC (nenhuma linha para a
página), enquanto "personal no sudoeste em brasilia" teve 213 impressões
(posição 21) na página de Brasília. O texto antigo não tinha nenhuma fonte e
trazia afirmações que não se sustentam: "maior parque urbano da América
Latina", "um dos maiores IDHs do Brasil", circuitos de 4/6/10 km, ocupação "a
partir dos anos 1990", "os blocos contam com espaços fitness", "o mercado
trabalha no topo". Tudo isso saiu.

**Formato (estratégia 1).** Nenhum concorrente com página do bairro: os
orgânicos são diretórios (conecta.fitness, Loqal, GetNinjas, HuntLead,
FitClick), Instagram e páginas de academia. O mapa traz personais e um studio.
Busca local com espaço aberto para uma página dedicada.

**Concorrentes (estratégia 3).** Fracos: diretório, rede social, pedido no
GetNinjas. Prioridade alta.

**Visão de IA (estratégia 2).** "personal trainer sudoeste brasilia" veio sem
visão de IA. "academia sudoeste brasilia" trouxe uma visão curta, que lista
academias e cita a Academia Unique, a Acuas Fitness e o Instagram. O site não
é citado.

## Buscas (SerpApi, 06/12/2026, celular, Brasília)

Evidência em `docs/pesquisas/2026-12-06-sudoeste/` (1 = personal, 2 = academia).

| dado | o que veio | o que mudou no texto |
|---|---|---|
| autocompletar "personal trainer sudoeste" | brasilia sudoeste, **studio personal trainer sudoeste**, personal sudoeste | nova seção "Studio de personal" e FAQ studio × academia |
| autocompletar "academia sudoeste" | brasília, df, **econômico**, Unique, Smart Fit, Evolve, 304, Bluefit, **cara**, Runway, Bodytech, Ultra | seção de academia do comércio local, com as duas Smart Fit (fonte oficial). Marcas sem fonte oficial que abra aqui ficaram de fora |
| PAA (personal) | valor do personal; pode ir 2x por dia na academia; melhor academia de Brasília; quantos personal no Brasil | FAQ de valor. As outras ficaram de fora (abaixo) |
| PAA (academia) | mensalidade da Unique Sudoeste; academia mais cara de Brasília; **quanto custa 1h de personal**; 2x por dia | FAQ "1 hora de personal em Brasília" |
| outras pesquisas (academia) | Unique (valor, mensalidade), Runway, Evolve, Six, Noroeste, Asa Norte | link para Noroeste no texto; marcas fora |
| mapa | Mari Personal Trainer, Danielle Camargos, DoctorFit Sudoeste (personal); Acuas, Unique, Evolve (academia) | não é fonte de endereço |

**Ficou de fora, com motivo:**
- "pode ir 2x por dia na academia?": não é assunto de bairro; já existe `/musculacao/treinar-duas-vezes-por-dia/`.
- "melhor academia de Brasília" e "academia mais cara": ranking sem fonte.
- "quantos personal no Brasil": fora do tema local.
- Mensalidade da Unique e de outras redes: preço de terceiro, muda com promoção, e o site oficial da Unique está fora do ar aqui.

## Fontes (conferidas em 06/12/2026)

- Smart Fit, páginas oficiais: Sudoeste I (CLSW 300A, Bloco B) e Sudoeste II (CLSW 504, Bloco A, subsolo), abertas.
- Brasília Ambiental (Ibram), Guia de Parques do DF, ficha do Parque da Cidade Dona Sarah Kubitschek: 420 ha de área de visitação, entrada franca, aberto todos os dias das 5h à 0h, "um dos maiores parques urbanos do mundo".
- Agência Brasília (12/08/2023): a região administrativa Sudoeste/Octogonal tem administrador próprio.

**Fora por falta de fonte:**
- Unique, Evolve, Runway, Bodytech: sites oficiais com erro 000 aqui; só aparecem no Wellhub. Se o Renato mandar print da página oficial de unidades, elas entram.
- Bluefit Sudoeste: a página oficial não mostra endereço e exibe "avise-me na inauguração".
- População: o PDAD do IPEDF não abre daqui.

## Título e descrição — aprovados pelo Renato e aplicados em 06/12/2026

- **ATUAL:** "Personal Trainer no Sudoeste (Brasília): guia por perfil" / "Personal trainer no Sudoeste: o guia por perfil — servidor, família das quadras, 60+ e corredor do Parque da Cidade — com preços de Brasília."
- **PROPOSTA:** "Personal Trainer no Sudoeste, Brasília: Preço, Studio e Academia" (64 caracteres; a proposta dizia 60 por erro de contagem) / "Personal trainer no Sudoeste, em Brasília: preço da aula e do mês, studio ou academia, as Smart Fit do setor e o Parque da Cidade ao lado." (139)
- **MOTIVO:** o texto deixou de ser "por perfil", então a descrição atual promete o que a página não tem mais. A proposta põe "Brasília" e "preço" no título, como na busca que já aparece ("personal no sudoeste em brasilia"), e traz "studio" e "academia" do autocompletar.

## Pendência anotada para a revisão da página de Brasília

`src/data/cidades/brasilia-df.ts` diverge consigo mesmo sobre os circuitos do Parque da Cidade:
- num trecho, "circuitos de 4, 6 e 10 km";
- noutro, "percursos de 2 e 4 km e o anel de cerca de 10 km".

Nenhum dos dois tem fonte oficial. O "maior parque urbano da América do Sul" também não tem fonte: o Ibram diz "um dos maiores do mundo". Corrigir com fonte na próxima revisão de Brasília.

# Reverificação das academias da importação inicial

Iniciada em 08/10/2026.

## Por quê

As academias citadas nas páginas de cidade têm duas origens:

- **Depois de 18/09/2026**: entraram pela regra do CLAUDE.md (página oficial
  da rede, ou duas fontes independentes com o mesmo endereço, conferindo a UF)
  e levam `academiasVerificadasEm`.
- **Importação inicial do repositório** (commit `3bce029`, 18/09/2026): 524
  academias em 170 cidades, sem registro de fonte nem data. Nunca passaram
  pelo critério.

Academia fecha, muda de endereço e troca de nome. Uma entrada errada manda
o leitor a uma porta onde não há o que a página promete.

Até 08/10 a checagem dependia só do resumo da busca. A partir desse dia o
ambiente abre as páginas oficiais das redes (Smart Fit, Bluefit, Selfit,
Panobianco) e Wellhub/TotalPass, o que permite confirmar pela fonte primária.
Skyfit continua recusando acesso (502 do próprio site).

## Método

1. Fila: `npm run audit:academias`, seção REVERIFICAÇÃO, ordenada por
   impressão no Search Console.
2. Cada entrada é conferida pelo critério do CLAUDE.md. Resultado:
   - **confirmada** → fica (detalhe corrigido se a fonte for mais precisa);
   - **sem fonte suficiente** → sai;
   - **endereço divergente entre fontes** → fica só o nome.
3. A cidade ganha `academiasVerificadasEm` e sai da fila.
4. `atualizadoEm` sobe só se a página mudou. Cidade em que tudo se confirmou
   sem alteração não sobe a data (mesma lógica de São Miguel do Oeste).
5. Ritmo: depende de verificação externa → lotes pelo limite de checagem
   honesta. Primeira leva de 2 cidades, revisada item a item.

## Registro

### 08/10/2026 — leva 1

**Belo Horizonte/MG** (2.382 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech (Savassi, Belvedere, Ponteio) | confirmada | Wellhub (três unidades) + Diário do Comércio (13 anos em Minas, mesmas três unidades) |
| Smart Fit | confirmada; detalhe trocado de "dezenas de unidades… e shoppings" pelas quatro unidades conferidas | smartfit.com.br/academias/savassi (R. Fernandes Tourinho, 195 – Funcionários), /centro-1 (Av. Amazonas, 303), /gutierrez (R. André Cavalcanti, 190), /shopping-cidade (R. dos Tupis, 337) |
| Cia Athletica (Belvedere) | **removida** — nenhuma fonte mostra unidade em BH; a lista de contatos da rede não tem MG | — |
| Academia ao ar livre do Parque Municipal | **removida** — só um guia cita "aparelhos de ginástica" no parque, sem nome nem local | — |

**Salvador/BA** (2.025 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Rede Alpha Fitness (Pituba, Shopping Barra, Paralela) | confirmada | Wellhub (Pituba no Shopping Ponto 7, Shopping Barra, Shopping Paralela) + Portal do Franchising |
| Bodytech | confirmada; detalhe passa a nomear o Shopping da Bahia | Wellhub (Av. Tancredo Neves, 148 – Caminho das Árvores) + página da unidade em bodytech.com.br |
| Smart Fit (Pituba) | confirmada | smartfit.com.br/academias/pituba (Av. Manoel Dias da Silva, 2053) |
| Academia Salvador (Dique do Tororó) | confirmada; programa com 14 unidades em jan/2025 | A Tarde, Bahia Notícias, Correio (inauguração jun/2024) |

Saldo da leva: 8 entradas → 6 mantidas, 2 removidas, 2 detalhes corrigidos.
As duas remoções em BH são o tipo de erro que motivou a reverificação.

### 08/10/2026 — leva 2 (fora da rotina: páginas editadas pela pesquisa de palavras-chave)

**Alphaville/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Ironberg Alphaville | confirmada; sai o bairro "Alphaville Empresarial" (o Wellhub dá Jardim Santa Cecília) | ironberg.com.br/alphaville + TotalPass + Wellhub (Estrada Aldeinha, 181) |
| NitroGym Tamboré | confirmada | Mercado&Consumo (inauguração, jul/2026, ~3 mil m²) + TotalPass (Av. Piracema, 669) |
| Arena 18 | confirmada | arena18.com.br + Wellhub (R. Mário Quintana, 144) |
| Bodytech Iguatemi Alphaville | confirmada; sai "cerca de 1.000 m² no piso lazer" (nenhuma fonte) | lista de academias da Bodytech + Wellhub (Al. Rio Negro, 111) |
| Academia 24h Premium | confirmada; saem "Alphaville Centro" e "funcionamento 24 horas" (o Wellhub mostra 5h–23h e bairro Alphaville Industrial) | Wellhub + TotalPass (Al. Grajaú, 525) |
| Academia Gaviões 24h Alphaville | confirmada; nome completo da unidade e rua | Wellhub (Av. Juruá, 253, aberta 24h) + vaga de emprego no Jooble (mesmo número) |
| Smart Fit | confirmada; "unidades em Alphaville e no entorno" vira "unidades na Alameda Araguaia" | smartfit.com.br (Shopping Flamingo, Sodimac Alphaville, Carrefour Hiper Tamboré) |
| Alphaville Tênis Clube | confirmado; detalhe vago trocado por rua e torneio | ITF (sede do W35 Barueri 2026) + guia Buser (Al. Paris, 555) |
| Estúdios boutique e boxes de CrossFit | genérica, não verificável — fica como descrição | — |

**Barueri/SP** — tudo confirmado, lista sem mudança (a página mudou pelas FAQs).

| entrada | resultado | fonte |
|---|---|---|
| Ironberg, NitroGym, Arena 18 | confirmadas | as mesmas de Alphaville |
| Smart Fit (Centro, Av. Zélia, Parque Shopping Barueri) | confirmada | smartfit.com.br (Av. 26 de Março, 701; Av. Zélia, 1250; R. Gen. Pedro Rodrigues da Silva, 400) |
| Bluefit (Bethaville e Tamboré) | confirmada | bluefit.com.br/unidade/barueri (Av. Trindade, 344) e /tambore (Av. Tucunaré, 1498) |
| Academias de condomínio · Praças do Parque Linear | genéricas | — |

Saldo da leva: 16 entradas → 0 removidas, 6 detalhes corrigidos, 3
genéricas mantidas como descrição. Padrão que se repete: o nome existe, o
**detalhe** é que foi escrito sem fonte ("24 horas", metragem, bairro).

### 08/10/2026 — leva 3 (Tamboré, página editada pela pesquisa de palavras-chave)

| entrada | resultado | fonte |
|---|---|---|
| NitroGym Tamboré | confirmada | ver leva 2 (Av. Piracema, 669) |
| Academia Tamboré | **removida** — nenhuma fonte; a busca só traz imóveis do bairro | — |
| Bluefit Tamboré | confirmada | bluefit.com.br/unidade/tambore (Av. Tucunaré, 1498) |
| Estúdios do Centro Empresarial Tamboré | genérica | — |
| Bodytech Iguatemi Alphaville | confirmada | ver leva 2 (Al. Rio Negro, 111) |

Saldo: 5 entradas → 1 removida, 1 genérica, 3 mantidas.

### 08/10/2026 — leva 4 (Santana de Parnaíba e Aldeia da Serra)

**Santana de Parnaíba/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech Iguatemi Alphaville | confirmada | ver leva 2 |
| Smart Fit | confirmada como rede, mas **sem unidade na cidade**: a busca de unidades do site oficial para Santana de Parnaíba devolve só Barueri, Cajamar, Itapevi e Jandira. Detalhe reescrito | smartfit.com.br/academias/sp/santana-de-parnaiba |
| Allp Fit | **removida** — nenhuma fonte de unidade na cidade; também sai do texto corrido (`mercado` e `academias`) | — |
| The One Aldeia da Serra | **removida** — nenhuma fonte | — |
| Boxes de CrossFit e estúdios | genérica | — |

**Aldeia da Serra/SP** — página mudou (a The One estava aqui também).

| entrada | resultado | fonte |
|---|---|---|
| Scelta Academia | confirmada | Instagram e Facebook da unidade (Av. dos Pássaros, 451) + Wellhub/TotalPass da rede |
| The One Aldeia da Serra | **removida** — nenhuma fonte para "Av. da Barra" nem para o nome | — |
| Área Fitness | confirmada (grafia corrigida, com acento) | Instagram da academia (Av. dos Patos, 35) |
| Studio Fight Aldeia | **removida** — nenhuma fonte; existe um "Pro Fight Studio" na Aldeia, mas é outro nome e a Parte B não troca entrada por candidata nova | — |

Saldo: 9 entradas → 4 removidas, 1 detalhe reescrito, 1 genérica.
A Aldeia da Serra fica com 2 academias; completar é tarefa à parte.

**Acumulado do dia (levas 1–4, 7 cidades):** 7 entradas removidas por
falta de qualquer fonte, 9 detalhes corrigidos.

### 08/10/2026 — leva 5 (Osasco, página editada pela pesquisa de palavras-chave)

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "KM 18 (Vila Yara) e Av. Getúlio Vargas" estava errado — não há unidade na Getúlio Vargas, e KM 18 e Vila Yara são unidades diferentes. Detalhe reescrito com as 5 localizações oficiais | smartfit.com.br/academias/sp/osasco (Av. dos Autonomistas 896 e 1400, R. Dona Primitiva Vianco 400, R. Prof. José Azevedo Minhoto 324 – KM 18, R. Luiz Henrique de Oliveira 46 – Quitaúna, Av. Flora 1555 – Jd. Jaguaribe) |
| Bluefit | confirmada | bluefit.com.br/unidade/osasco (Centro), /km-18, /novo-osasco |
| Academias ao ar livre municipais | genérica; detalhe corrigido — saem "Chico Mendes" e "aulas públicas da SEREL" (sem fonte); fica o Dionísio Álvarez Mateos | guia QuintoAndar (aparelhos de ginástica ao ar livre) |

Também no texto da página: a descrição do Parque Chico Mendes perdeu
"academia ao ar livre gratuita" e o horário (sem fonte; ficam área, trilhas,
quadras cobertas e horta — Metrô/EIA e boletim da Prefeitura), e saiu o item
"Aulas públicas da SEREL".

### 09/10/2026 — leva 6 (rotina, Parte B: Porto Alegre e João Pessoa)

**Porto Alegre/RS** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech (Iguatemi Porto Alegre) | confirmada | página da unidade no site da Bodytech + Wellhub (Av. João Wallig, 1800) |
| Smart Fit | confirmada; detalhe ganha bairros conferidos | smartfit.com.br/academias/rs/porto-alegre (R. Sete de Setembro 709 – Centro, Av. Getúlio Vargas 1644 – Menino Deus, R. Anita Garibaldi 600 – Mont Serrat e outras 4) |
| Moinhos Fitness | confirmada; sai "maior rede local da região metropolitana" (é autodescrição da rede) | moinhosfitness.com.br + Wellhub (Azenha, Borges, Ipiranga, República e outras) |
| Academias ao ar livre dos parques (Redenção e Marinha do Brasil) | **removida** — nenhuma fonte; os guias do Marinha falam de quadras e pistas, não de academia. Sai também do destaque "parques com academias ao ar livre" | — |

**João Pessoa/PB** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "no Geisel" não está na lista oficial e "Av. João Câncio" é rua — detalhe reescrito com as 5 unidades oficiais | smartfit.com.br/academias/pb/joao-pessoa |
| Selfit | confirmada (Mag Shopping, Tambauzinho/Epitácio Pessoa, Mangabeira Shopping) | página de João Pessoa no site da Selfit |
| Estúdios boutique | genérica | — |
| Academias ao ar livre | confirmada só na orla de Cabo Branco (inaugurada em ago/2023, com orientação da Sejer); sai o Parque Sólon de Lucena | A União + Jornal da Paraíba |

Também no texto de João Pessoa: a descrição do Parque Sólon de Lucena
trocou "academias ao ar livre" por "aparelhos de ginástica — em fevereiro
de 2026, parte deles estava danificada" (reportagem de fev/2026).

Saldo: 8 entradas → 1 removida, 4 detalhes corrigidos, 1 genérica.

### 10/10/2026 — leva 7 (rotina, Parte B: Florianópolis e Brasília)

**Florianópolis/SC** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Ironberg Floripa | confirmada; detalhe ganha a rua | ironberg.com.br/floripa (R. Antônio Costa, 10 – Itacorubi) + TotalPass |
| Smart Fit | confirmada; "no Estreito" não está na lista oficial — detalhe com as 5 unidades da cidade | smartfit.com.br/academias/sc/florianopolis (Centro, Agronômica, Saco Grande, Coqueiros, Jardim Atlântico) |
| Estúdios e clubes premium | genérica | — |
| Academias ao ar livre da Beira-Mar Norte | **removida** — nenhuma fonte; academia ao ar livre só aparece no projeto da futura marina. Sai também da descrição do parque e do destaque | — |

**Brasília/DF** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech (5 unidades) | confirmada | Wellhub (Asa Sul, Asa Norte, Sudoeste, Lago Sul – Setor de Clubes) + página oficial da unidade Lago Norte – Iguatemi + Metrópoles (Lago Sul) |
| Smart Fit | confirmada; "e nas principais regiões administrativas" não verificado na busca de unidades — detalhe com os setores conferidos | smartfit.com.br/academias/df/brasilia |
| Estúdios boutique | genérica | — |
| Circuitos do Parque da Cidade | confirmada em parte: os percursos de 2 e 4 km (iluminação nova) e o de ~10 km têm fonte; o de 6 km não | Jornal de Brasília (fev/2024 e nov/2024) |

Saldo: 8 entradas → 1 removida, 4 detalhes corrigidos, 2 genéricas.

### 11/10/2026 — leva 8 (rotina, Parte B: Goiânia e Teresina)

**Goiânia/GO** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit e Bluefit | confirmadas; sai "algumas com funcionamento 24h" (sem fonte), também do texto da FAQ; detalhe com bairros conferidos | smartfit.com.br/academias/go/goiania (Setor Bueno, Setor Oeste, Jardim Goiás e outras) + bluefit.com.br (Av. 85, Praça do Sol, Alto da Glória e outras) |
| Bodytech | confirmada; detalhe ganha a rua | bodytech.com.br/academia/marista (Rua 147, 75) + Wellhub |
| Academias de fisiculturismo e alto rendimento | genérica | — |
| Estações de ginástica dos parques | confirmada só no Vaca Brava (vários guias); o Flamboyant tem uma fonte só e sai da entrada. O destaque "parques com academia ao ar livre (Flamboyant, Bosque dos Buritis)" passa a citar só o Vaca Brava | QuintoAndar, Mais Goiás |

**Teresina/PI** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada | smartfit.com.br/academias/pi/teresina (Fátima, Noivos e outras) |
| Selfit | confirmada; "rede de baixo custo com presença na capital" vira unidades conferidas | selfitacademias.com.br (Frei Serafim, Homero Castelo Branco – Jóquei, Riverside Shopping e outras 6) |
| Academias locais | genérica | — |
| Estrutura dos parques (Potycabana, Cidadania) | confirmada como estrutura (pistas e quadras); a "academia ao ar livre" do Potycabana, citada na FAQ, não tem fonte e sai | guias e estudo acadêmico sobre o Parque da Cidadania |

Saldo: 8 entradas → 0 removidas, 5 detalhes corrigidos, 2 genéricas.

### 12/10/2026 — leva 9 (rotina, Parte B: São Paulo e Rio de Janeiro) — PARCIAL

Leva incompleta, e por isso as duas cidades **continuam na fila** (sem
`academiasVerificadasEm`). Os sites oficiais de Bodytech, Bio Ritmo e Cia
Athletica, os blogs dessas redes, o prefeitura.rio e o Catraca Livre estão
bloqueados na rede do ambiente. Para essas marcas sobra só o Wellhub, que é
fonte única. Remover marca conhecida por falta de acesso não deixa a página
mais certa, então o que não deu para fechar fica pendente. Foi corrigido só
o que a fonte oficial aberta (smartfit.com.br) permitiu.

**São Paulo/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada. Sai "fundada na capital em 2001, hoje a maior rede da América Latina, presente em praticamente todos os bairros", que não tem fonte (o próprio site fala em "mais de 2.000 academias pela América Latina"). Entram bairros conferidos. A mesma frase sai do texto `mercado`, junto com "estações de metrô" | smartfit.com.br/academias/sp/sao-paulo/{moema,pinheiros,tatuape} (Moema, Pinheiros, Tatuapé, Bela Vista e outros) |
| Bio Ritmo (Itaim Bibi, Campo Belo, Morumbi) | pendente. TotalPass confirma Campo Belo (R. Barão de Jaceguai, 1409) e Morumbi (Av. Giovanni Gronchi, 4415). Itaim só aparece no site oficial, que está bloqueado | totalpass.com |
| Bodytech | pendente: só Wellhub (Pátio Paulista, Pinheiros Eldorado, Itaim, JK e outras) | wellhub.com |
| Companhia Athletica (Morumbi, Itaim, Anália Franco) | pendente. O Wellhub dá Anália Franco e MorumbiShopping; Itaim não apareceu em nenhuma fonte e é o primeiro candidato a sair | wellhub.com |
| Estúdios boutique e boxes de CrossFit | genérica | — |

**Rio de Janeiro/RJ** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada. "Dezenas de unidades em todas as zonas" vira bairros conferidos | smartfit.com.br/academias/rj/rio-de-janeiro/{copacabana,tijuca,barra-da-tijuca} (7 em Copacabana, 6 na Barra, 4 na Tijuca, Centro) |
| Bio Ritmo | confirmada por TotalPass (Copacabana, Av. N. Sra. de Copacabana, 748; Cine Leblon, Av. Ataulfo de Paiva, 391; Pepê, Av. do Pepê, 1360). Falta a segunda fonte para fechar o detalhe "em expansão na Zona Sul" | totalpass.com |
| Bodytech | pendente: só Wellhub (Copacabana 801 e 446, Leblon Ataulfo 467, Shopping Leblon) | wellhub.com |
| Academias ao ar livre da orla | pendente, sem fonte aberta. Se continuar assim na próxima tentativa, sai, como em BH, POA e Floripa | — |

Para fechar: liberar bodytech.com.br, bioritmo.com.br, ciaathletica.com.br
e prefeitura.rio, ou pedir print ao Renato.

### 13/10/2026 — leva 10 (rotina, Parte B: São Paulo e Rio de Janeiro, fechamento da leva 9)

Com a rede liberada, as fontes oficiais que faltavam abriram e as duas
cidades saem da fila. Smart Fit já tinha sido corrigida na leva 9.

**São Paulo/SP**

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada (leva 9) | smartfit.com.br |
| Bio Ritmo (Itaim Bibi, Campo Belo, Morumbi) | confirmada sem mudança; "marca do grupo Smart Fit" confere (o site é operado pelo Grupo Smart Fit) | bioritmo.com.br/unidades (Itaim, Campo Belo, Morumbi) + TotalPass |
| Bodytech | confirmada; sai "referência no segmento boutique, com superunidades que somam piscina e lutas", que não tem fonte; entram unidades conferidas | Wellhub (Pátio Paulista, R. Treze de Maio, 1947; Pinheiros, Av. Rebouças, 3970; Itaim, R. Leopoldo Couto de Magalhães Jr., 500; Complexo JK, Av. Pres. Juscelino Kubitschek, 2041) + páginas de unidade em bodytech.com.br indexadas com os mesmos nomes (o site é SPA e não entrega o endereço ao curl — mesmo critério de Goiânia) |
| Companhia Athletica | confirmada; **sai "Itaim"**: a página oficial lista MorumbiShopping, Shopping Anália Franco e Kansas, e nenhuma fonte mostrou unidade no Itaim | ciaathletica.com.br + Wellhub (Av. Roque Petroni Jr., 1089; Shopping Anália Franco, Av. Regente Feijó) |
| Estúdios boutique e boxes de CrossFit | genérica | — |

**Rio de Janeiro/RJ**

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada (leva 9) | smartfit.com.br |
| Bodytech | confirmada; "Ipanema" e "Barra da Tijuca" saem do detalhe (só em resumo de busca); ficam Copacabana e Leblon, também no texto `mercado` | Wellhub (Copacabana 801 e 446; Leblon Ataulfo 467; Shopping Leblon) + páginas de unidade indexadas em bodytech.com.br |
| Bio Ritmo | confirmada; "em expansão na Zona Sul" vira unidades conferidas | bioritmo.com.br/unidades (Copacabana, Cine Leblon, Pepê, Shopping Metropolitano Barra) + TotalPass |
| Academias ao ar livre da orla | confirmada como equipamento público; "ao longo de Copacabana, Ipanema e Leblon" vira o que a prefeitura diz | prefeitura.rio (20/12/2022): parceria Prefeitura–MUDE "instalou academias ao ar livre, de aço inox, pelas orlas e nas principais praças da cidade" |

Saldo: 9 entradas → 0 removidas, 1 bairro removido (Cia Athletica Itaim), 5 detalhes corrigidos, 1 genérica.

### 14/10/2026 — leva 11 (rotina, Parte B: Uberlândia e Curitiba)

Prefeituras de Uberlândia e Curitiba devolvem 403 (Akamai) ao acesso direto;
o que vem delas foi lido no índice de busca das URLs oficiais e usado só
para equipamento público e números de parque, nunca para nome de empresa.

**Uberlândia/MG** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "Centro e Av. Rondon Pacheco" vira as quatro unidades abertas | smartfit.com.br/academias/{uberlandia-centro (R. Cruzeiro dos Peixotos, 343), uberlandia (Av. Rondon Pacheco, 920, Vila Saraiva), bahamas-rondon-pacheco (Av. Rondon Pacheco, 4800, Tibery), custodio-pereira (Av. Floriano Peixoto, 4680)} |
| Selfit | **removida**: a lista oficial completa (250 unidades) tem uma só em MG, em Belo Horizonte; sai também do `mercado` e do `ondeTreinar` | selfitacademias.com.br/unidades/listar |
| Academias de bairro e estúdios | genérica; sai "centenas" e "público premium da zona sul", sem fonte | — |
| Academias ao ar livre do Parque do Sabiá | confirmada como equipamento público; sai "cerca de 11, uma acessível" (número só no índice de busca); a "Gávea" sai da frase das estações (a prefeitura só fala em pista de caminhada) | uberlandia.mg.gov.br (índice de busca): academias no Sabiá; troca de aparelhos no Parque Linear do Uberabinha (08/12/2020) |

**Curitiba/PR** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada sem mudança no detalhe; "dezenas de unidades" no `mercado` vira "várias unidades" | smartfit.com.br/academias/{batel (Av. Silva Jardim, 2522), agua-verde (Av. República Argentina, 900), champagnat, shopping-curitiba} |
| Bodytech (Shopping Crystal, Batel) | confirmada; mesmo critério de Goiânia e SP (Wellhub lido + página oficial indexada, site SPA) | Wellhub (R. Comendador Araújo, 731, Batel) + bodytech.com.br/shopping-crystal no índice |
| Estúdios de personal e funcional | genérica; sai "alta densidade" | — |
| Equipamentos do Parque Barigui | confirmada; "junto às pistas" vira o que a prefeitura descreve | curitiba.pr.gov.br (índice de busca): academia ao ar livre com aparelhos de peso do corpo |

Também corrigido no mesmo arquivo: "pista de 5,4 km" → percurso de 5,2 km,
predominantemente plano, e volta ao lago de ~3,3 km (prefeitura: 5,2 km e
3,28 km). "Mais de 200 km de ciclovias" confere (manchete da prefeitura).

Saldo: 8 entradas → 1 removida (Selfit Uberlândia), 4 detalhes corrigidos,
3 genéricas/públicas ajustadas.

### 15/10/2026 — leva 12 (rotina, Parte B: Recife e Londrina)

**Recife/PE** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech | confirmada; "no Shopping Recife" vira "unidade Shopping Recife, na Av. Fernando Simões Barbosa" — o endereço é o Wecom Center, ao lado, e nenhuma fonte põe a unidade dentro do shopping | Wellhub (Av. Fernando Simões Barbosa, 266, Boa Viagem, Recife-PE) + nome da unidade em páginas oficiais da Bodytech indexadas (site SPA, mesmo critério de SP e Curitiba) |
| Smart Fit | confirmada; bairros conferidos acrescentados | smartfit.com.br/academias/{torre (R. José Bonifácio, 1315), shopping-recife (R. Padre Carapuceiro, 777), aflitos (Av. Cons. Rosa e Silva, 1832), madalena}, todas `opened:true` |
| Estúdios de funcional e crossfit | genérica; sai "concentrados" e "Casa Forte" (nenhum box achado lá) | Wellhub/Gympass: boxes em Boa Viagem |
| Parque da Jaqueira | confirmada como equipamento público; sai "arborizadas" e "trilhas" do texto | Prefeitura do Recife, apresentação de parques (PDF, 2023): 71.552 m², pista de cooper e ciclovia |

Também no arquivo: `academias` e FAQ sem "Casa Forte/Espinheiro" para estúdios.

**Londrina/PR** — página mudou. Fica com 2 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "pontos centrais" vira as três unidades abertas (Av. Celso Garcia está em pré-inauguração e não entra) | smartfit.com.br/academias/{aurora-shopping, quintino, londrina-av-maringa}, `opened:true` |
| Academias locais bem avaliadas | **removida**: não nomeia academia e "bem avaliadas"/"forte oferta" não têm fonte | — |
| Boxes de crossfit e estúdios de funcional | **removida**: "cena aquecida pelo público universitário" sem fonte | — |
| Academia ao ar livre do Lago Igapó | confirmada; sai "revitalizada" (a notícia achada fala em revitalização futura) | blog.londrina.pr.gov.br (Prefeitura, 2010): academias instaladas no Lago Igapó II |

Também no arquivo: `mercado`, descrição do Igapó, `academias` e FAQ sem "bem avaliadas", "crossfit aquecido" e "revitalizada".

Saldo: 8 entradas → 2 removidas (genéricas de Londrina), 5 detalhes corrigidos, 1 confirmada sem mudança no nome.

### 16/10/2026 — leva 13 (rotina, Parte B: Joinville e Belém)

**Joinville/SC** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "vários bairros" vira as 4 unidades abertas | smartfit.com.br/academias/{saguacu (R. João Pessoa, 276), aventureiro (R. Tuiuti, 2295), bucarein (R. São Paulo, 910), shopping-estacao-joinville (Av. Getúlio Vargas, 1446)}, `opened:true` |
| Bluefit e Pratique | vira **só Bluefit**; **Pratique sai** (só Wellhub; site oficial bloqueado) e sai "presença consolidada" | bluefit.com.br/unidade/joinville (R. Iririú, 1531, Iririú) + Wellhub |
| Academias locais ("forte oferta no América…") | **removida**: sem nome e sem fonte | — |
| Estrutura pública | confirmada; Expoville sai da lista; vira Academia da Melhor Idade e trilha no Zoobotânico (visitação gratuita) e academias da melhor idade em praças | joinville.sc.gov.br/servicos/visitar-parque-zoobotanico/; PDFs da Prefeitura no índice de busca (praças) |

Também no arquivo: Pratique sai do `mercado`, `academias` e FAQ; "pista de caminhada… mirante" do Morro da Boa Vista vira o que a Prefeitura descreve.

**Belém/PA** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech | confirmada; sai "premium"; vira "unidade Nazaré, na Av. Governador José Malcher" | Wellhub (Av. Gov. José Malcher, 66040-281, Belém-PA) + blog oficial da Bodytech citando a unidade Nazaré, em Belém (índice de busca; site SPA, mesmo critério de SP, Curitiba e Recife) |
| Smart Fit | confirmada; vira as unidades oficiais (9 abertas em Belém) | smartfit.com.br/academias/{patio-belem, boulevard, bosque-mall-belem, shopping-castanheira, humaita, dr-freitas, mangueirao, maguari, mario-covas} |
| Academias locais ("boa cobertura…") | **removida**: sem nome e sem fonte | — |
| Parque do Utinga | confirmada sem mudança | ideflorbio.pa.gov.br: pista de ~4 km, faixas para pedestres e ciclistas; entrada gratuita |

Também no arquivo: "nos bairros nobres" e "Smart Fit… no Umarizal" corrigidos (as unidades ficam em Batista Campos, Reduto e outros bairros).

Saldo: 8 entradas → 2 removidas (genéricas), Pratique retirada da entrada conjunta, 5 detalhes corrigidos, 1 confirmada sem mudança.

### 17/10/2026 — leva 14 (rotina, Parte B: São Luís e Fortaleza)

**São Luís/MA** — página mudou. Fica com 3 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; "Renascença" vira "Jardim Renascença", como na página da unidade | smartfit.com.br/academias/{holandeses, holandeses-barramar (Calhau), cohama, manhattan-center-iii (Jardim Renascença), turu, rio-anil-shopping (Turu)}, `opened:true`; 10 unidades abertas na cidade (Maiobão e Mall Lumier ficam em Ribamar e Paço do Lumiar) |
| Bodytech | confirmada; ganha o bairro (Cohama) | Wellhub (Av. Daniel de la Touche, 987, Cohama, 65074-115) + nome da unidade no blog oficial (blog.bodytech.com.br), mesmo critério de SP, Curitiba, Recife e Belém. Ressalva: um trecho de busca de admin.bodytech.com.br trazia "UNIDADE FECHADA - SPP SLUIS"; a página não abre aqui, nenhuma notícia fala em fechamento e Wellhub e Reclame Aqui seguem tratando a unidade como ativa. Rechecar na próxima rodada. |
| Boxes de crossfit e academias locais | **removida**: sem nome e sem fonte para "cena forte no Renascença e no Calhau" | — |
| Academias ao ar livre | corrigida; fica só a Lagoa da Jansen | Governo do MA (www3.ma.gov.br/agenciadenoticias/?p=285591, 7 estações) + O Imparcial (06/2026). Parque do Bom Menino sai: só uma matéria de 2020 |

Também no arquivo: "academias locais fortes", "boxes de crossfit" e "cena de crossfit e funcional" saem de `mercado`, `academias`, `destaquesFitness` e FAQ. Pendência anotada: o card do Parque do Bom Menino em `ondeTreinar` ainda cita "academia ao ar livre"; fica para a revisão do conteúdo, fora do escopo da lista.

**Fortaleza/CE** — página mudou. Fica com 3 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech | confirmada; sai "cerca de 2.000 m² e quadra de beach tennis" (só notas do Portal IN anteriores à inauguração, e uma coluna antiga citava 1.500 m²); vira "na Av. Washington Soares" | Wellhub (Av. Washington Soares, 85, Edson Queiroz) + Portal IN (inauguração no Iguatemi Bosque) |
| Smart Fit | corrigida; "Praia de Iracema" sai (a unidade "Iracema" fica no Meireles, R. Carlos Vasconcelos, 284); vira Meireles, Aldeota, North Shopping e vários bairros | smartfit.com.br/academias/{iracema, meireles, barbosa-de-freitas, santos-dumont, north-shopping…}, `opened:true`; 26 unidades abertas na cidade |
| Estúdios de funcional | **removida**: sem nome e sem fonte | — |
| Academia ao ar livre da Beira-Mar | confirmada sem mudança | fortaleza.ce.gov.br (ampliação, 07/2025) + O Povo (abertura, 10/2024) |

Também no arquivo: "Iracema", "2.000 m²", "inúmeros estúdios" e "estúdios do eixo Meireles–Aldeota" corrigidos em `mercado`, `academias`, `destaquesFitness` e FAQ.

Saldo: 8 entradas → 2 removidas (genéricas), 4 corrigidas, 2 confirmadas sem mudança.

### 18/10/2026 — leva 15 (rotina, Parte B: Blumenau e Maceió)

**Blumenau/SC** — página mudou. Fica com 3 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Bodytech | corrigida: não fica na Avenida Brasil, e sim no Shopping Neumarkt (R. 7 de Setembro, 1213, Centro); sai "premium" (é posicionamento da rede, não da unidade) | bodytech.com.br/academia/shopping-neumarkt (índice de busca; site SPA) + Wellhub com endereço — mesmo critério de SP, Curitiba, Recife, Belém e São Luís |
| Smart Fit | corrigida: "unidades" vira a única unidade aberta | smartfit.com.br/academias/blumenau (Via Expressa Paul Fritz Kuehnrich, 1600, Itoupava Norte), `opened:true`; varredura do sitemap da rede: é a única com cidade Blumenau/SC |
| Academias locais tradicionais | **removida**: sem nome e sem fonte | — |
| Parque Ramiro Ruediger | corrigida: não fica "no centro" (R. Alberto Stein, bairro Velha, ao lado da Vila Germânica); sai "academia ao ar livre" (sem fonte viva) e "gratuitas" (só blog de turismo); fica pista, ciclovia e quadras | NSC Total (parque de 40 mil m² com pista, ciclovia, quadras, skate) + trechos de páginas da Prefeitura no índice |

Também no arquivo: card do parque em `ondeTreinar` (sai "700 m", "lago" e "academia ao ar livre"), `mercado`, `academias`, `destaquesFitness` e FAQ.

**Maceió/AL** — página mudou. Fica com 3 entradas. UF conferida em todas as fontes (não é Macaé/RJ).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada sem mudança | smartfit.com.br/academias/ponta-verde (R. Prof. Sandoval Arroxelas, 360) e mais 7 unidades abertas na cidade |
| Selfit | confirmada sem mudança | selfitacademias.com.br/academias/alagoas/maceio/{selfit-ponta-verde, mangabeiras, parque-shopping-maceio} |
| Estúdios da orla | **removida**: sem nome e sem fonte | — |
| Estrutura pública dos calçadões | corrigida: "quadras gratuitas de Pajuçara a Jatiúca" não se sustenta (só a Arena Pajuçara); vira ciclovia, academias ao ar livre gratuitas (com inscrição) e Faixa Verde | maceio.al.gov.br (nota de 15/09/2026 sobre a orla; página "Academias do Povo" da Semesp; Faixa Verde de 2,5 km) |

Também no arquivo: "academias e estúdios nos bairros nobres" e "quadras gratuitas" corrigidos em `mercado`, `academias` e FAQ. Pendência anotada: o card da orla de Pajuçara em `ondeTreinar` cita "quadras poliesportivas"; fica para a revisão de conteúdo.

Saldo: 8 entradas → 2 removidas (genéricas), 4 corrigidas, 2 confirmadas sem mudança.

### 19/10/2026 — leva 16 (rotina, Parte B: Natal e Aracaju)

**Natal/RN** — página mudou. **Fica com 1 entrada** (completar é tarefa à parte).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | corrigida: "Esperança" é o nome da unidade, não o bairro (Av. Capitão-Mor Gouveia, 1361, Nossa Senhora de Nazaré); vira "Lagoa Nova, Cidade Satélite, Alecrim, Nossa Senhora de Nazaré e Partage Norte Shopping, entre outras" | smartfit.com.br/academias/{lagoa-nova, cidade-satelite, alecrim, esperanca, partage-norte-shopping-natal…}, `opened:true`; 12 unidades abertas em Natal (pajucara-natal e av-nevaldo-rocha em pré-venda, fora; as de Parnamirim e São Gonçalo do Amarante, fora) |
| Academias de bairro e estúdios de funcional | **removida**: sem nome; "dezenas de opções" sem fonte | — |
| Academia ao ar livre de Ponta Negra | **removida**: nenhuma fonte aberta confirma academia no calçadão (só trechos de busca sobre projeto de requalificação e equipamentos na comunidade da Lagoinha); natal.rn.gov.br deu 503, Agora RN e Tribuna do Norte bloqueados aqui | — |

Também no arquivo: "Esperança" e "dezenas de academias/estúdios" corrigidos em `mercado` e `academias`.

**Aracaju/SE** — página mudou. Fica com 2 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; precisão: a unidade "Santa Maria" fica no Marivan; o Shopping Praia Sul existe (Av. Melício Machado, Aruana) | smartfit.com.br/academias/{jardins, siqueira-campos, aracaju-santa-maria, shopping-praia-sul…}, `opened:true`; 10 unidades abertas em Aracaju (goncalo-rolemberg-leite em pré-venda, fora; a de N. Sra. do Socorro, fora) |
| Estúdios de funcional e academias de bairro | **removida**: sem nome; "concentrados nos Jardins e na 13 de Julho" sem fonte | — |
| Academias ao ar livre da Orla de Atalaia | corrigida: sai "gratuitas e abertas 24 horas" (sem fonte); vira "ao longo dos 6 km da orla" | Prefeitura de Aracaju, "Orlas de Aracaju encantam turistas…" (aracaju.se.gov.br/noticias/99991/, lida pela API pública do portal): 6 km, academias ao ar livre ao longo da orla |

Também no arquivo: `mercado`, `academias`, `destaquesFitness` e FAQ (estúdios nos Jardins). **Pendência anotada:** o card da Orla de Atalaia em `ondeTreinar`, o calçadão da 13 de Julho e a FAQ "A orla 24 horas muda a rotina…" afirmam "aberta 24 horas" e "equipamentos gratuitos", sem fonte encontrada; ficam para a revisão de conteúdo, fora do escopo da lista.

Saldo: 6 entradas → 3 removidas (2 genéricas, 1 sem fonte), 2 corrigidas, 1 confirmada sem mudança.

### 20/10/2026 — leva 17 (rotina, Parte B: Santo André e Campinas)

**Santo André/SP** — página mudou. Fica com 3 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | confirmada; as seis unidades existem, abertas, em Santo André ("Lar ABC Shopping" é o nome real); vira "…entre outras" (há 10 abertas) | smartfit.com.br/academias/{grand-plaza, lar-abc-shopping, campestre, principe-de-gales, parque-das-nacoes, pirelli}, `opened:true`; também senador-flaquer, vila-luzita, parque-oratorio, palmares |
| BodyMind | corrigida: fica **só o nome**; saem "tradicional" e "uma das maiores piscinas do estado" (nenhuma fonte; nenhuma listagem cita piscina) | Wellhub (2 unidades em Santo André) + TotalPass (Santo André); nenhum endereço bate entre as duas, por isso sem `detalhe`; site oficial não resolve |
| Academias ao ar livre municipais | corrigida: Celso Daniel sai (página oficial lista a estrutura do parque sem equipamento de ginástica); "gratuitas" sai (não está na página) | Prefeitura de Santo André, "Parques de Santo André" (web.santoandre.sp.gov.br/portal/agenda/0/4/14783): Parque Central "praças com equipamento e ginástica"; Parque Regional da Criança "equipamentos para ginástica" |

Também no arquivo: `academias` (sem a "concentração" nos bairros nobres, que não tinha fonte).

**Campinas/SP** — página mudou. **Fica com 1 entrada** (completar é tarefa à parte).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | corrigida: não há unidade "Cambuí"; a "Cambuí II" fica no **Centro** (R. Quatorze de Dezembro, 483); Campinas Shopping e Chácara Primavera confirmadas | smartfit.com.br/academias/{cambui-ii, campinas-shopping, chacara-primavera}, `opened:true` |
| Estúdios de funcional e personal | **removida**: sem nome; "concentrados no Cambuí e no Taquaral" sem fonte | — |
| Academias ao ar livre (Lagoa do Taquaral) | **removida por ora**: a notícia da Prefeitura (campinas.sp.gov.br/noticias/113842, "quatro academias ao ar livre… e uma de musculação, perto do portão 1") aparece no índice de busca, mas a página é carregada por script e o texto não vem no HTML; jornais locais bloqueados aqui. **Pendência:** pedir print da notícia ao Renato e reincluir | — |

Também no arquivo: "estúdios do Cambuí/Taquaral" sai de `mercado`, `academias`, `destaquesFitness`, conclusão e FAQ.

Saldo: 6 entradas → 2 removidas (1 genérica, 1 sem fonte aberta), 3 corrigidas, 1 confirmada.

### 21/10/2026 — leva 18 (rotina, Parte B: Sorocaba e Cascavel)

**Sorocaba/SP** — página mudou. Fica com 2 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | corrigida: "em shoppings" vira "no Shopping Cidade Sorocaba, entre outras" (8 unidades abertas na cidade) | smartfit.com.br/academias (unidades de Sorocaba), `opened:true` |
| Academias locais e estúdios de funcional | **removida**: sem nome | — |
| Estrutura dos parques | corrigida: sai "(24h)" — o "24 horas" oficial é da base da GCM dentro do Parque das Águas, não do horário do parque; sai o ETA-Éden (não está na página oficial de parques; a única fonte primária é jornal bloqueado aqui); "gratuita" vira "pública" | Prefeitura de Sorocaba, meioambiente.sorocaba.sp.gov.br/gestaoambiental/parques/ (Campolim: pistas de 1.500, 1.900 e 2.600 m; Parque das Águas: pista de caminhada, ciclovia, quadra, campos); noticias.sorocaba.sp.gov.br/prefeitura-inaugura-base-comunitaria-da-gcm-no-parque-das-aguas/ |

Também no arquivo: `mercado` ("shoppings"), `academias`, `destaquesFitness`, o card do Parque das Águas em `ondeTreinar` (saem "162 mil m²", skate, areia e "24 horas", sem fonte aberta), o card do ETA-Éden (removido), a FAQ "Onde o personal costuma atender" e a FAQ "O que o Parque das Águas aberto 24 horas muda…" (removida — a premissa não se sustenta).

**Cascavel/PR** — confirmada sem mudança (só `academiasVerificadasEm`; `atualizadoEm` não sobe).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Cascavel | confirmada: Rua Paraná, 1677, Centro; única unidade da cidade | smartfit.com.br/academias/cascavel, `opened:true` |
| Bluefit Cascavel | confirmada: Av. Barão do Rio Branco, 817, São Cristóvão | bluefit.com.br/academia/cascavel (meta description) + Wellhub (mesmo endereço) |

Saldo: 5 entradas → 2 removidas, 1 corrigida, 2 confirmadas.

### 22/10/2026 — leva 19 (rotina, Parte B: Bauru e Santos)

**Bauru/SP** — lista confirmada; texto corrido corrigido ("várias unidades" → "duas unidades"), por isso a data sobe.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Getúlio Vargas I | confirmada: Av. Getúlio Vargas, 25-16, Vila Aviação | smartfit.com.br/academias/av-getulio-vargas-i, `opened:true` |
| Smart Fit Getúlio Vargas II | confirmada: Av. Getúlio Vargas, 8-15, Jardim Aeroporto | smartfit.com.br/academias/av-getulio-vargas-ii, `opened:true` |

Pendência anotada: Bluefit e "mais de 40 academias ao ar livre" no texto corrido não foram conferidas (fora do escopo da lista).

**Santos/SP** — página mudou. Fica com 2 entradas.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit | corrigida: são cinco unidades, todas abertas — Ana Costa 1 e II (Gonzaga), Assaí Ana Costa (Vila Matias), Embaré (Av. Almirante Cóchrane) e Emissário (Av. Presidente Wilson, José Menino) | smartfit.com.br/academias/sp/santos e páginas das unidades |
| Academias e estúdios da orla | **removida**: sem nome; "forte oferta no Gonzaga, Boqueirão e Ponta da Praia" sem fonte | — |
| Academias ao ar livre da praia | corrigida para "Estações de ginástica da orla": ficam na faixa de areia (não no calçadão); saem "gratuitas" e "7 km do calçadão" (a Prefeitura fala em 7 km de orla, e "gratuitas" não aparece para a orla); entram as aulas da Ginástica na Praia (postos 2, 5 e 6) | santos.sp.gov.br: notícias da estação de calistenia no canal 3 (2017), dos postos de ginástica, do jardim da orla e "Conheça Santos" |

Também no arquivo: card da orla em `ondeTreinar`, `academias` (sem a "oferta grande" nos bairros) e FAQ "Onde o personal costuma atender" ("7 km de calçadão" → "de orla"; Smart Fit com as cinco unidades).

Saldo: 5 entradas → 1 removida, 2 corrigidas, 2 confirmadas.

### 23/10/2026 — leva 20

**Manaus/AM** (411 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit (mais de dez unidades — Amazonas Shopping, Cidade Nova, Ponta Negra, Flores) | confirmada sem mudança: 12 unidades abertas em Manaus (CEP 690xx), entre elas as quatro citadas | smartfit.com.br/academias/amazonas-shopping (Av. Djalma Batista, 482), /cidade-nova-1, /ponta-negra, /flores-1 e listagem /academias/am/manaus; São Jorge está `opened:false` e não conta |
| Academias locais de bairro | **removida** — genérica, sem nome a conferir | — |
| Academia ao ar livre do Parque Rio Negro | **removida** — só trechos de busca (Cenarium 2021, guias); nenhuma página abriu no ambiente, e o portal do governo do AM deu 503. A menção a "academia ao ar livre" saiu também da descrição do parque | — |
| Estrutura do Ponte dos Bilhares | confirmada como academia ao ar livre; nome e detalhe corrigidos. "Pista de 1,42 km" e "reformado em 2023" **não confirmados** — saíram também da descrição do parque, que passa a citar a ciclofaixa de cerca de 1,4 km | Prefeitura de Manaus: reinauguração com "academia ao ar livre – a maior da cidade com 14 equipamentos"; quadras reformadas (2019); ciclofaixa de 1,4 km (2015) |

**Ribeirão Preto/SP** (251 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit ("Subsetor Sul, Ribeirânia e shoppings") | confirmada; detalhe corrigido — são quatro unidades, nenhuma na Ribeirânia ou no Subsetor Sul | smartfit.com.br/academias/shopping-santa-ursula (R. São José, 933, Centro), /mall-dom-pedro-i (Av. Dom Pedro I, 1550), /trio (Av. Presidente Vargas, 1265), /neo (Av. Maria de Jesus Condeixa, 600), todas `opened:true`, CEP 140xx |
| Bluefit ("Jardim Califórnia e Santa Cruz") | confirmada; detalhe corrigido | bluefit.com.br/academia/biagi (Av. Maurílio Biagi, 1450, Santa Cruz do José Jacques) e /nova-alianca (Av. Dr. José Cezário Monteiro da Silva Filho, 385, Nova Aliança); Wellhub lista as duas como parceiras (abertas). O botão "Avise-me na inauguração" é do template do site |
| Estúdios premium da Zona Sul | **removida** — genérica; o texto do campo `academias` deixou de citá-los | — |
| Academias ao ar livre dos parques (Maurílio Biagi e Curupira) | confirmada só no Maurílio Biagi; Curupira **sem fonte** | Prefeitura de Ribeirão Preto: academia ao ar livre no Parque Maurílio Biagi (2012) e aparelhos adaptados instalados pelo Programa Cidade Acessível (20/09/2022) |

Saldo da leva: 8 entradas → 5 mantidas, 3 removidas, 4 detalhes corrigidos.

### 24/10/2026 — leva 21

**Limeira/SP** (235 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit (Av. Campinas e Av. Comendador Agostinho Prada) | confirmada sem mudança | smartfit.com.br/academias/limeira (Av. Campinas, 50, Vila Cidade Jardim, 13480-280) e /limeira-ii-av-comendador-agostinho-prada (Av. Comendador Agostinho Prada, 3100), ambas `opened:true` |
| Skyfit (junto ao Covabra) | confirmada; detalhe ganha a avenida, sem número (Wellhub diz 1360, TotalPass 1525) | Wellhub skyfit-academia-limeira-covabra e TotalPass skyfit-academia-limeira-covabra: Av. Maria Thereza Silveira de Barros Camargo, CEP 13484-270 |
| Equipamentos do Parque Cidade de Limeira | **removida** — as páginas oficiais da Prefeitura dão 403; a academia ao ar livre aparece só em trechos de busca. A menção saiu também da descrição do parque (junto com trilha, lago e quadras, sem fonte oficial) e o destaque deixou de dizer que os três parques têm academia | — |

**Maringá/PR** (234 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit (Av. Tuiuti, Novo Centro e Angeloni) | confirmada; detalhe corrigido — a do Angeloni fica no Novo Centro (contada duas vezes) e faltava a do Condor | smartfit.com.br/academias/angeloni-maringa (Av. Advogado Horácio Raccanello Filho, 5120, Novo Centro), /maringa-av-tuiuti, /condor-maringa-av-kakogawa, todas `opened:true`, CEP 870xx |
| Academias e estúdios locais | **removida** — genérica; "dezenas de academias" saiu também do texto | — |
| Academia ao ar livre do Parque do Ingá | **removida** — a página de turismo da Prefeitura dá 503; a ATI aparece só em trecho de busca e em diretórios. A menção saiu da descrição do parque, do destaque e da FAQ | — |

Saldo da leva: 6 entradas → 3 mantidas, 3 removidas, 2 detalhes corrigidos. **Maringá ficou com 1 entrada** e Limeira com 2 — completar vira tarefa à parte (Parte A não cobre cidades já com academia). Se o Renato mandar print das páginas das prefeituras (Parque Cidade e Parque do Ingá), as duas academias ao ar livre voltam.

### 26/10/2026 — leva 22

**Niterói/RJ** (232 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit (Icaraí, Trade Center, e outros bairros) | confirmada sem mudança na lista; texto corrido passa a citar as 5 unidades | smartfit.com.br/academias/moreira-cesar (R. Cel. Moreira César, 26, Icaraí, "dentro do Trade Center Icaraí"), /joao-pessoa, /mariz-e-barros (Icaraí), /inga, /fonseca — todas `opened:true`, CEP 240xx |
| Best Fitness e academias locais | **removida** — nenhuma Best Fitness em Niterói; parte genérica. Saiu também do texto do mercado e do campo `academias` | — |
| Estúdios de funcional e crossfit | **removida** — genérica | — |
| Academias ao ar livre (Horto do Fonseca e orlas) | confirmada só no Horto do Fonseca; detalhe corrigido. "Nas orlas" saiu (única fonte oficial é uma nota de 2015 sobre um aparelho na Boa Viagem); a menção na descrição da orla também saiu | niteroi.rj.gov.br/parques e seconser.niteroi.rj.gov.br: "duas academias (uma delas para a terceira idade)", Alameda São Boaventura, 770 |

**Cuiabá/MT** (226 impr.) — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit (Goiabeiras, Jardim das Américas, CPA, Av. Rubens de Mendonça) | confirmada sem mudança | smartfit.com.br/academias/goiabeiras, /jardim-das-americas, /cpa-ii, /rubens-de-mendonca — `opened:true`, CEP 780xx (a do Várzea Grande Shopping é de Várzea Grande) |
| Selfit | confirmada; detalhe ganha o número de unidades | sitemap oficial de selfitacademias.com.br: 8 unidades em Cuiabá (Cristo Rei e Hiper Center são de Várzea Grande) |
| Programa Movimente-se | **removida** — nenhuma fonte oficial pública (Prefeitura, governo do MT, UFMT); os trechos de busca apontam para um programa da Unimed Cuiabá, cuja página não abriu. Saiu também do texto do mercado, do campo `academias` e dos destaques | — |
| Academias ao ar livre do Mãe Bonifácia | confirmada; detalhe ganha o horário do parque | Câmara de Cuiabá ("cinco postos com equipamentos de ginástica") + SECOM-MT/Detran ("academia ao ar livre", aberto todos os dias das 6h às 18h) |

Saldo da leva: 8 entradas → 5 mantidas, 3 removidas, 3 detalhes corrigidos.

### 27/10/2026 — leva 23 (rotina, Parte B: Juiz de Fora e São José do Rio Preto)

**Juiz de Fora/MG** — Smart Fit: listagem oficial da cidade (smartfit.com.br/academias/mg/juiz-de-fora) com 4 unidades abertas, todas `"opened":true`.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "avenidas Rio Branco e Independência e em bairros" | **corrigida**: quatro unidades — Independência (Av. Barão do Rio Branco, 2805, Centro), Avenida Rio Branco (Av. Barão do Rio Branco, 1658, Centro), São Pedro (Av. Pres. Costa e Silva, 1933) e Moinho (Av. Pres. Juscelino Kubitscheck, 900, Industrial). Nenhuma fica na Av. Independência: a unidade "Independência" é na Rio Branco | páginas oficiais das unidades |
| Academias locais | **removida**: não é nome de academia | — |
| Espaços da UFJF e Mata do Krambeck | **removida**: nenhuma fonte oficial aberta diz que campus e trilhas são abertos ao treino (ufjf.br 403 aqui; nada na Prefeitura) | — |

Texto: `mercado`, `academias`, destaque e FAQ "onde o personal atende" ajustados para as quatro unidades; o destaque "Mata do Krambeck e campus da UFJF para treino ao ar livre" saiu. **Fica para revisão à parte**: Krambeck e campus seguem citados em `parques`, na conclusão e na FAQ — fora do escopo da Parte B (não são academias), mas sem fonte oficial conferida.

**São José do Rio Preto/SP** — Smart Fit: listagem oficial (3 unidades, `"opened":true`); Selfit: página oficial e sitemap.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Centro | mantida; detalhe → "na Rua Coronel Spinola de Castro, no Centro" | /academias/centro-3 |
| Smart Fit Avenida JK | mantida; detalhe → "na Avenida Juscelino Kubitschek, no Jardim Maracanã" | /academias/avenida-jk |
| Smart Fit Shopping Cidade Norte | **corrigida**: "zona norte" não está na fonte → Av. Alfredo Antonio de Oliveira, Jardim Planalto | /academias/shopping-cidade-norte |
| Selfit Rio Preto | **corrigida**: nome oficial da unidade é Glicério, R. General Glicério, Centro; spinning e lutas não constam da página | selfitacademias.com.br/academias/sao-paulo/sao-jose-do-rio-preto/general-glicerio |
| Allp Fit Rio Preto | **removida**: sites da rede bloqueados aqui, ausente do TotalPass, nenhuma outra fonte com endereço — vale reconferir de outra rede | — |

Texto `academias` reescrito (a oferta "concentrada na zona sul" não bate com as unidades conferidas).

Saldo da leva: 8 entradas → 5 mantidas (3 com detalhe corrigido, 2 com detalhe reescrito pelo endereço oficial) e 3 removidas (2 em Juiz de Fora, 1 em Rio Preto); Juiz de Fora fica com 1 entrada (Smart Fit, 4 unidades) — completar vira tarefa à parte.

### 29/10/2026 — leva 24 (rotina, Parte B: Vitória e Balneário Camboriú)

**Vitória/ES** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — Praia do Canto, Reta da Penha e Jardim Camburi | confirmada sem mudança | páginas oficiais `opened:true`: /praia-do-canto e /praia-do-canto-i (R. Joaquim Lírio, 455), /reta-da-penha (Reta da Penha, 2150, Barro Vermelho), /jardim-camburi (R. Carlos Gomes Lucas, 100), todas com CEP 290xx |
| Boxes de CrossFit e estúdios | **removida**: genérica. Também saiu de `resumo`, do campo `academias` e da FAQ "onde treinar", que citava boxes em Jardim da Penha | — |
| Módulos do SOE | confirmada; o detalhe ganha o número de módulos | Carta de Serviços da Prefeitura ("15 módulos do SOE, localizados na orla, nas praças, nos parques") e a página da Semus |
| Academias Populares | confirmada; o detalhe ganha o número de unidades e os bairros | página da Semesp (aulas gratuitas de musculação, 9 unidades: Itararé, Santo Antônio, Tabuazeiro, Ilha de Santa Maria, Resistência, Santa Martha, São Pedro…) e a Carta de Serviços |

**Balneário Camboriú/SC** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Wave — "no Barra Sul, uma das maiores academias do Sul do país" | **corrigida**: "Academia Wave, unidade Barra Sul, na Rua 3300". "Uma das maiores do Sul" saiu, porque só um guia (myside) diz isso | Wellhub "Academia Wave - Barra Sul" (R. 3300, 330, CEP 88330-272) + guia myside.com.br (Rua 3300, Barra Sul) |
| Academias premium e de fisiculturismo | **removida**: genérica ("densidade acima da média nacional" sem fonte) | — |
| Estúdios de alto padrão | **removida**: genérica | — |
| Academias públicas da orla | **removida**: as notas da Prefeitura sobre estações na orla são de 2015, e a orla da Praia Central está em reurbanização (notícia de 2026). Não há fonte atual de que os equipamentos estejam lá | — |

Texto: `resumo`, `academias`, os dois destaques, a descrição da orla e a FAQ "onde treinar" ajustados. Saíram "densidade altíssima", "uma das maiores do Sul" e "academias públicas". BC fica com 1 entrada; completar vira tarefa à parte. Fica de fora do escopo: a Smart Fit oficial na 3ª Avenida, esquina com a R. 3.122 (Parte B não acrescenta), que pode entrar na tarefa de completar.

Saldo da leva: 8 entradas → 4 mantidas (2 com detalhe ampliado, 1 corrigida) e 4 removidas. 126 cidades seguem na fila de reverificação.

### 29/10/2026 (tarde) — leva 25 (rotina, Parte B: Boa Vista e Feira de Santana)

**Boa Vista/RR** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "no Roraima Garden Shopping" | confirmada; o detalhe ganha as outras duas unidades | páginas oficiais `opened:true`: /ville-roy (Av. Ville Roy, 1544, dentro do Roraima Garden Shopping, Caçari), /joao-alencar (Av. João Alencar, 2181, Cauamé), /av-princesa-isabel (Av. Princesa Isabel, 1498, Jardim Floresta) |
| Centros de treino locais e academias de bairro | **removida**: genérica | — |
| Programa Academia Aberta | **removida**: a Prefeitura (boavista.rr.gov.br), a Folha BV e o Portal Amazônia não abrem aqui, e resumo de busca não é fonte. Saiu também de `parques`, do texto do mercado, do campo `academias`, do destaque e da FAQ (que foi reescrita sem o programa). Volta com print | — |
| Estrutura do Parque Anauá — "das 6h30 às 22h" | **removida**: o parque não é academia, e o horário publicado não tem fonte (a busca aponta 6h–20h numa nota sem data do governo de RR, que não abre aqui). O horário também saiu de `parques` e da FAQ | — |

**Feira de Santana/BA** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades no SIM, na Mangabeira e na Cidade Nova" | **corrigida**: as do SIM e da Mangabeira são unidades Atakarejo com `opened:false` (não abriram); abertas: Frei Aureliano (R. Frei Aureliano Grottamari, 679, Capuchinhos) e Fraga Maia (Av. Francisco Fraga Maia, 4727, Cidade Nova) | listagem oficial smartfit.com.br/academias/ba/feira-de-santana |
| Academias e estúdios de bairro | **removida**: genérica; "Santa Mônica, Kalilândia" saíram também de `resumo` e da FAQ | — |
| Academias da saúde dos parques — "no Parque da Lagoa e no Anel de Lagoas" | **corrigida**: confirmada só no Parque da Lagoa (Av. José Falcão, gratuita; o parque abre de terça a domingo, das 5h às 20h). Nenhuma fonte cita academia da saúde no Anel de Lagoas. O texto ganha as 17 academias ao ar livre da Prefeitura | Prefeitura de Feira de Santana, notícias de 25/10/2024 e 02/12/2024 |

Saldo da leva: 7 entradas → 3 mantidas (todas com detalhe corrigido ou ampliado) e 4 removidas. As duas cidades ficam com poucas entradas (Boa Vista 1, Feira 2), e completar vira tarefa à parte. 124 cidades seguem na fila.

### 30/10/2026 — leva 26 (rotina, Parte B: Porto Velho e Guarulhos)

**Porto Velho/RO** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "Porto Velho Shopping, Av. Rio Madeira e Av. Jatuarana" | **corrigida**: são quatro unidades, e "Porto Velho Shopping" e "Av. Rio Madeira" são a mesma (Av. Rio Madeira, 3288). As outras são: Rua Jatuarana, 6283 (Lagoa; a unidade se chama "Av. Jatuarana", mas o endereço é rua), Rua Equador, 945 (Nova Porto Velho) e Av. Eng. Anysio da Rocha Compasso, 4854 (Flodoaldo Pontes Pinto) | páginas oficiais, todas `opened:true` |
| Academias locais | **removida**: genérica | — |
| Estrutura do Parque da Cidade — "pista, ciclovia, das 5h às 22h" | **corrigida** para "Academias ao ar livre do Parque da Cidade": Av. Calama, ao lado do Porto Velho Shopping, pista de caminhada de 1,2 km, das 5h às 22h. A ciclovia saiu da entrada e da FAQ, porque nenhuma fonte a cita no parque | Prefeitura de Porto Velho: notícia de 28/03/2023 (academias ao ar livre, pista de 1,2 km, Av. Calama) e nota de 2026 (volta ao horário das 5h às 22h) |

**Guarulhos/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "Av. Guarulhos e Av. Paulo Faccini, em frente ao Bosque Maia" | **corrigida**: a unidade Bosque Maia fica na Rua Brás Cubas, 36, Vila Lanzara, não na Paulo Faccini. Abertas: Av. Guarulhos (Ponte Grande), Bosque Maia, Vila Galvão, Transguarulhense, Shopping Pátio Guarulhos e Internacional Shopping. Cocaia e Av. Dr. Timóteo Penteado ainda não abriram | páginas oficiais (`opened`) |
| Bluefit — "Centro, Gopouva, Vila Galvão, Jardim Cocaia e Pimentas" | **corrigida**: o site da rede lista só duas em Guarulhos, Emílio Ribas (R. Dr. José Maurício de Oliveira, 24, Gopouva) e Vila Galvão (Av. Dr. Timóteo Penteado, 2856) | sitemap e páginas oficiais da Bluefit (o botão "Avise-me na inauguração" aparece em todas as 237 páginas: é do modelo, não indica pré-venda) |
| Academia ao ar livre do Bosque Maia | **removida**: os sites da Prefeitura (guarulhos.sp.gov.br, turismo e GruCultura) não abrem aqui, e resumo de busca não é fonte. Saiu também da descrição do parque, de um destaque e da FAQ. Volta com print | — |

Texto `academias` reescrito nas duas cidades com os endereços das redes. Saldo da leva: 6 entradas → 4 mantidas (todas corrigidas) e 2 removidas. 122 cidades seguem na fila.

### 31/10/2026 — leva 27 (rotina, Parte B: Indaiatuba e Contagem)

**Indaiatuba/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Indaiatuba — "Rua das Primaveras, no Parque Mall" | confirmada sem mudança | /academias/indaiatuba (`opened:true`, Rua das Primaveras, 1050, Jardim Pompéia; a página cita o Parque Mall). As unidades Paulistão e Império têm `opened:false` e não entram |
| Bluefit Indaiatuba Centro — "Praça Leonor de Barros Camargo" | confirmada sem mudança | página oficial da Bluefit (Praça Leonor de Barros Camargo, 111, Centro) |
| Panobianco Indaiatuba — "R. Augusto de Oliveira Camargo, Centro" | **corrigida** para só o nome, "Panobianco": a rede está na cidade por duas fontes independentes (Wellhub: Centro e Morada do Sol; TotalPass: Jardim Hubert), mas cada endereço tem uma fonte só. panobianco.com.br é uma página antiga parada, e academiapanobianco.com.br não abre aqui | Wellhub + TotalPass |
| Panobianco Morada do Sol — "R. Seraphin Gilberto Candello" | **removida** como entrada separada (fundida na de cima); o endereço tem uma fonte só | — |

**Contagem/MG** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Contagem — "Big Shopping, Av. João César de Oliveira, Eldorado" | confirmada; o detalhe ganha a segunda unidade, a do Itaú Power Shopping (Av. General David Sarnoff, 5160, Cidade Industrial) | páginas oficiais `opened:true` |
| Pratique Fitness Eldorado — "Rua Mário Vital; maior rede da RMBH" | **removida**: só o Wellhub/Gympass lista (R. Mário Vital, 168, como "Pratique Oiapoque Contagem"), e o site da rede não abre aqui. "Maior rede da região" não tinha fonte | — |
| Pratique Fitness Novo Eldorado | **removida**: mesma situação (Wellhub: Av. Dr. Cincinato Cajado Braga, 375) | — |

Texto: em Contagem, `resumo`, `academias` e o destaque passaram a citar as duas unidades da Smart Fit, em vez de "redes concentradas no Eldorado". Contagem fica com 1 entrada; a Pratique volta com print do site da rede ou com uma segunda fonte. Saldo da leva: 7 entradas → 4 mantidas (2 corrigidas ou ampliadas) e 3 removidas ou fundidas. 120 cidades seguem na fila.

### 01/11/2026 — leva 28 (rotina, Parte B: Ananindeua e Caxias do Sul)

**Ananindeua/PA** — página mudou (detalhes).

| entrada | resultado | fonte |
|---|---|---|
| LA Fit Ananindeua — "Av. Zacarias de Assunção, Centro: musculação, cross training e lutas" | confirmada; "lutas" virou "muay thai", que é o que a fonte lista | Wellhub ("LaFit Academia", Av. Zacarias de Assunção, 304, Centro) + TotalPass (mesmo endereço; modalidades musculação, cross training, muay thai) |
| Power Trainer Academia — "Av. Zacarias de Assunção, com musculação e aulas coletivas" | confirmada; o detalhe passou a ser "no Centro, perto da Prefeitura" (as duas fontes dão o nº 16 e a referência da Prefeitura; as modalidades divergem entre elas e saíram) | Wellhub + TotalPass |

A Smart Fit não tem unidade no município (o localizador oficial do PA só lista Belém). O texto `academias` ainda fala em "concentrada em Cidade Nova e Coqueiro" sem fonte; fica anotado para a próxima revisão da página, porque está fora do escopo da lista.

**Caxias do Sul/RS** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades na cidade" | **corrigida**: é uma unidade só, na Rua Vinte de Setembro, 1788, Lurdes | página oficial (`opened:true`) |
| Estúdios e academias locais — "São Pelegrino, Exposição e Centro" | **removida**: genérica, sem fonte para os bairros | — |
| Academia ao ar livre dos Macaquinhos — "gratuita, adaptada para PcD" | **removida**: o portal da Prefeitura responde 503 aqui, e a busca só mostra guias de turismo e uma página da Prefeitura sobre a academia para PcD do programa Academia Popular, que não diz em que parque ela fica. Saiu também da descrição do parque, de um destaque e de uma FAQ. Volta com print | — |

Texto: `academias` e a FAQ de onde treinar passaram a citar a unidade da Smart Fit no Lurdes. Caxias fica com 1 entrada. Saldo da leva: 5 entradas → 3 mantidas (2 com detalhe corrigido, 1 corrigida de várias para uma unidade) e 2 removidas. 118 cidades seguem na fila.

### 02/11/2026 — leva 29 (rotina, Parte B: Campo Grande e Mossoró)

**Campo Grande/MS** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Ironberg — "centro de treinamento premium da marca na cidade" | **removida**: o site da rede não abre aqui, o Wellhub não lista unidade em Campo Grande, e a busca não acha endereço. Saiu também do `mercado`, de `academias`, de um destaque e de uma FAQ | — |
| Smart Fit e Allp Fit — "redes nacionais com várias unidades" | **corrigida** para "Smart Fit", com cinco unidades abertas: Rua Brilhante (Vila Bandeirante), Av. Júlio de Castilho (Vila Sobrinho), Jardim dos Estados (Av. Mato Grosso, Centro), Itanhangá Park (R. Joaquim Murtinho, Centro) e Av. Fábio Zahran (Jardim Paulista). A Allp Fit saiu: o site da rede não abre aqui, o Wellhub lista unidades em SP, MG, PR e RS e nenhuma em MS, e as notícias encontradas falam de expansão em Minas | páginas oficiais da Smart Fit (`opened:true`) |
| Academias locais consolidadas | **removida**: genérica | — |
| Equipamentos dos parques — "gratuitos, no Parque das Nações Indígenas e no Sóter" | **removida**: as páginas do Governo do MS conferidas citam pista, ciclovia e quadra no Nações Indígenas, mas nenhuma confirma academia ao ar livre hoje (a mais direta é um pedido de vereador para instalar uma). O Sóter não teve fonte. O destaque "academia ao ar livre" virou "pista para caminhada e corrida" | Imasul e Fundesporte (pista e ciclovia) |

Campo Grande fica com 1 entrada (a Smart Fit, com as cinco unidades). A Ironberg e a Allp Fit voltam com print do site de cada rede.

**Mossoró/RN** — página mudou (1 detalhe).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Alto de São Manoel — "Av. Presidente Dutra" | confirmada sem mudança | página oficial (`opened:true`) |
| Smart Fit Centro Mossoró — "Rua Juvenal Lamartine, Centro" | confirmada sem mudança | página oficial (`opened:true`) |
| Selfit Mossoró — "Av. João da Escóssia, Nova Betânia" | **corrigida**: a Selfit fica no Estação Shopping, Av. Alberto Maranhão, 4089, Centro. Na Rua João da Escóssia, 1102, Nova Betânia, quem está é a unidade "Mossoró" da Smart Fit (fora da lista: a Parte B não acrescenta academias) | página oficial da Selfit |

Saldo da leva: 7 entradas → 4 mantidas (2 corrigidas) e 3 removidas. 116 cidades seguem na fila.

**03/11 — Ironberg Campo Grande, de volta como "em breve".** O Renato mandou
um print (`docs/pesquisas/2026-11-03-ironberg-campo-grande/`): a visão geral de IA
descreve a unidade como "futura", "em desenvolvimento", e cita o YouTube da
Ironberg e o perfil @ironberg_campo_grande no Instagram. A pedido dele, a
rede voltou ao texto `academias` como unidade anunciada, que deve abrir em
breve, sem data nem endereço. **Não voltou para `academiasProximas`**: pelo
CLAUDE.md, unidade "em breve" só entra na lista quando abrir. Quando
inaugurar, a entrada sobe com o endereço. Para firmar a fonte, falta um
print do perfil do Instagram ou do vídeo da rede, porque resumo de IA não é
fonte.

### 03/11/2026 — leva 30 (rotina, Parte B: Praia Grande e Palmas)

**Praia Grande/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Pres. Costa e Silva — "Av. Presidente Costa e Silva, Boqueirão" | confirmada sem mudança | página oficial (nº 808, `opened:true`) |
| Smart Fit Litoral Plaza — "no Litoral Plaza Shopping" | **removida**: não aparece no localizador oficial de Praia Grande nem tem página de unidade. Só aparece na lista de unidades de regulamentos de promoção de jan. a mai./2026 (Av. Ayrton Senna da Silva, 1511), o que não confirma que siga aberta | — |
| Smart Fit Ocian — "no bairro Ocian" | **corrigida**: Av. Presidente Kennedy, 6791, Cidade Ocian | página oficial (`opened:true`) |
| Smart Fit Atacadão Praia Grande — "junto ao Atacadão" | **corrigida**: Av. Presidente Kennedy, 1876, Guilhermina | página oficial (`opened:true`) |

Texto: saiu a Bluefit de `mercado` e `academias`, porque o sitemap da Bluefit não tem unidade em Praia Grande. A unidade Aviação da Smart Fit ainda está com `opened:false` e não entra.

**Palmas/TO** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades no Centro e na Av. Teotônio Segurado Sul" | **corrigida**: são quatro unidades abertas, Palmas Centro (104 Norte, Av. LO 2), Teotônio Segurado Sul e Palmas Sul (as duas na Av. Teotônio Segurado, Plano Diretor Sul) e Taquaralto (Jardim Aureny II). A 110 Norte ainda tem `opened:false` | páginas oficiais |
| Academias e estúdios locais | **removida**: genérica | — |
| Academias ao ar livre — "Parque Cesamar e praias do Lago" | **removida da lista**: o portal da Prefeitura de Palmas responde 403 aqui, e o de turismo não abre. A busca mostra notícias da Prefeitura sobre a academia ao ar livre do Cesamar, mas resumo de busca não é fonte. Volta com print | — |

Ficam para a próxima revisão da página, fora do escopo da lista: as descrições dos parques (Cesamar e praias) e o texto `academias` ainda falam em academia ao ar livre, e a "pista de cerca de 5 km" do Cesamar não foi conferida (a busca fala em 2.820 m). A Bluefit tem duas unidades em Palmas no sitemap (Centro e Sul), mas a Parte B não acrescenta academias.

Saldo da leva: 7 entradas → 4 mantidas (3 corrigidas) e 3 removidas. 114 cidades seguem na fila.

### 04/11/2026 — leva 31 (rotina, Parte B: Jundiaí e Santa Maria)

**Jundiaí/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Jardim Liberdade — "Av. Antônio Frederico Ozanan" | **corrigida** para o nome que a rede usa, "Maxi Shopping": Av. Antônio Frederico Ozanan, 6000, Jardim Liberdade | página oficial (`opened:true`) |
| Smart Fit Jundiaí Shopping — "dentro do shopping" | **corrigida** com o endereço: Av. Nove de Julho, 3333, Anhangabaú | página oficial (`opened:true`) |
| Bluefit Centro — "Rua XV de Novembro, Centro" | confirmada; o nome passou ao da rede, "XV de Novembro" (nº 1000, loja 34) | página oficial da Bluefit |
| Bluefit Anhangabaú — "Av. Nove de Julho" | confirmada; o nome passou ao da rede, "Av. 9 de Julho" (nº 3600, 2º andar) | página oficial da Bluefit |
| Bluefit Ponte de Campinas — "Av. União dos Ferroviários" | **removida**: o sitemap da Bluefit tem só as duas unidades acima em Jundiaí, e os caminhos prováveis da página dão 404 | — |

A Smart Fit tem outras seis unidades abertas na cidade (Pão de Açúcar Centro, Leroy, R. Dr. Ramiro, Av. Antônio Pincinato, Av. Imigrantes Italianos e CECAP), mas a Parte B não acrescenta academias.

**Santa Maria/RS** — página não mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Santa Maria — "Shopping Praça Nova, Urlândia" | confirmada sem mudança | página oficial (`opened:true`) |

`atualizadoEm` de Santa Maria não subiu, porque nada visível mudou. Saldo da leva: 6 entradas → 5 mantidas (2 corrigidas e 2 renomeadas) e 1 removida. 112 cidades seguem na fila.

### 05/11/2026 — leva 32 (rotina, Parte B: Taubaté e Cariacica)

**Taubaté/SP** — página não mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Taubaté — "Av. Itália, Jardim das Nações" | confirmada sem mudança | página oficial (nº 850, `opened:true`) |
| Smart Fit Extra Taubaté — "Av. Juscelino Kubitschek, Jardim Eulália" | confirmada sem mudança | página oficial (nº 637, `opened:true`) |
| Smart Fit Tauste Taubaté — "Rua Domingos Rodrigues do Prado, Vila Edmundo" | confirmada sem mudança | página oficial (nº 739, `opened:true`) |

**Cariacica/ES** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Cariacica — "Av. Expedito Garcia, Campo Grande" | confirmada sem mudança | página oficial (nº 281, `opened:true`) |
| Point Fitness — "Av. Getúlio Vargas, Campo Grande" | **removida**: a página do Wellhub tem "campo-grande-cariacica" no endereço, mas o endereço da academia é R. Groelândia, 75, Campo Limpo Paulista/SP. O "Ponto Fitness" do TotalPass na Av. Getúlio Vargas fica em São Lourenço/MG. Nenhuma fonte põe a academia em Cariacica | — |

Cariacica fica com 1 entrada. As menções à academia ao ar livre da orla e dos complexos (descrições dos parques) não foram conferidas e ficam para a revisão da página. Saldo da leva: 5 entradas → 4 mantidas e 1 removida. Taubaté foi o primeiro dia limpo da contagem dos 5.

### 06/11/2026 — leva 33 (rotina, Parte B: São José dos Campos e Aparecida de Goiânia)

**São José dos Campos/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "Jardim Satélite, Aquarius e Center Vale" | confirmada; o detalhe ganhou a quarta unidade aberta, Parque Industrial (R. José Cobra) | páginas oficiais (`opened:true`) |
| Estúdios de funcional e crossfit — "Aquarius e Jardim Esplanada" | **removida**: genérica | — |
| Estrutura dos parques — "Parque da Cidade, Santos Dumont e Vicentina Aranha" | **corrigida** para "Equipamentos de ginástica do Parque Santos Dumont", com pista de caminhada, na Vila Adyana. As páginas oficiais do Parque da Cidade e do Vicentina Aranha não citam equipamento de treino; a do Vicentina remete a outro site | páginas de parques da Prefeitura de SJC |

O texto corrido (parques e FAQ) segue citando os três parques como lugar de treino ao ar livre, o que as páginas sustentam em termos gerais (caminhada e exercício). A Bluefit tem duas unidades no sitemap (São José dos Campos e SJC Morumbi), mas a Parte B não acrescenta.

**Aparecida de Goiânia/GO** — página não mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Av. Rio Verde — "Setor dos Afonsos" | confirmada sem mudança | página oficial (`opened:true`) |
| Smart Fit Buriti Shopping | confirmada sem mudança (Av. Rio Verde, Vila São Tomaz) | página oficial (`opened:true`) |

Saldo da leva: 5 entradas → 4 mantidas (1 ampliada e 1 corrigida) e 1 removida. 108 cidades seguem na fila.

### 08/11/2026 — leva 34 (rotina, Parte B: Piracicaba e Nova Iguaçu)

**Piracicaba/SP** — página mudou (detalhes).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Shopping Piracicaba — "Avenida Limeira, Vila Areão" | confirmada; o bairro corrigido para "Areão" (nº 722) | página oficial (`opened:true`) |
| Smart Fit Av. 31 de Março — "na Paulicéia" | confirmada; o detalhe ganhou a rua (nº 1533) | página oficial (`opened:true`) |
| Smart Fit Vila Rezende — "terceira unidade da rede na cidade" | **corrigida**: apesar do nome, a unidade fica na Av. Limeira, 300, no Areão | página oficial (`opened:true`) |

A Bluefit tem duas unidades no sitemap (Piracicaba e Piracicaba Vila Rezende), mas a Parte B não acrescenta.

**Nova Iguaçu/RJ** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Nova Iguaçu Centro — "Rua Arcelino Pereira Neves, Centro" | **removida como duplicata**: a rede não tem unidade com esse nome, e esse endereço (nº 351) é o da unidade Via Light | página oficial |
| Smart Fit Via Light — "junto ao shopping Via Light" | **corrigida**: Rua Arcelino Pereira Neves, Centro ("junto ao shopping" não tinha fonte) | página oficial (`opened:true`) |
| Smart Fit Alto da Posse — "Av. Henrique Duque Estrada Meyer" | confirmada sem mudança | página oficial (`opened:true`) |
| Smart Fit Rancho Novo — "Rua Deputado Darcílio Ayres Raunhetti" | confirmada sem mudança (a rede chama a unidade de "Rancho Novo Supermercado Royal") | página oficial (`opened:true`) |

A rede tem outras cinco unidades abertas na cidade (Dom Walmor, Roberto Silveira, Abílio Távora, Mário Guimarães e Cidade da Moda), mas a Parte B não acrescenta. Saldo da leva: 7 entradas → 6 mantidas (3 corrigidas e 2 ampliadas) e 1 removida como duplicata. 106 cidades seguem na fila.

### 09/11/2026 — leva 35 (rotina, Parte B: Canoas e Montes Claros)

**Canoas/RS** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Canoas — "Av. Farroupilha, Marechal Rondon" | confirmada sem mudança | página oficial (nº 4545, `opened:true`) |
| Smart Fit ParkShopping Canoas — "dentro do ParkShopping Canoas" | **removida**: o localizador oficial de Canoas lista só "Canoas" e "Av. Boqueirão", e os caminhos prováveis da página de unidade não existem | — |

A unidade Av. Boqueirão (Estância Velha) está aberta, mas a Parte B não acrescenta.

**Montes Claros/MG** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Montes Claros — "Av. Donato Quintino, junto ao Montes Claros Shopping" | **corrigida**: Av. Donato Quintino, 90, Cidade Nova. "Junto ao shopping" não tinha fonte | página oficial (`opened:true`) |
| Sport Fitness — "Av. Deputado Plínio Ribeiro" | **removida**: só o Wellhub tem o endereço (nº 1333, Monte Carmelo); o TotalPass não tem página da unidade | — |
| Full Fit Academia — "Rua Pedra Azul, Antônio Pimenta" | **removida**: só o TotalPass tem ("FullFit Academia", nº 28); o Wellhub não tem. Volta com uma segunda fonte | — |

Montes Claros fica com 1 entrada. Saldo da leva: 5 entradas → 2 mantidas (1 corrigida) e 3 removidas. 104 cidades seguem na fila.

### 10/11/2026 — leva 36 (rotina, Parte B: Águas Claras e Uberaba)

**Águas Claras/DF** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "seis unidades, das Pitangueiras às Castanheiras" | **corrigida**: são sete unidades abertas no bairro (CEP 719xx no localizador, que lista o DF como "Brasília"), entre elas Manhattan Shopping, DF Plaza Shopping e Av. das Castanheiras. A FAQ que dizia "seis" também foi corrigida | página oficial (`opened:true`) |
| Estúdios e boxes verticais | **removida**: entrada genérica, sem nome de academia nem fonte | — |
| Parque Ecológico de Águas Claras — "pista de corrida" | **corrigida**: gratuito, com trilha pavimentada de 700 m ao redor da lagoa | ibram.df.gov.br |

O destaque "circuito de cerca de 6,5 km" segue sem fonte. Fica fora do escopo da leva, que cuida só de academias, mas é candidato à próxima revisão do texto.

**Uberaba/MG** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Uberaba — "Av. Santos Dumont" | confirmada, com o bairro (Santos Dumont) acrescentado | página oficial (`opened:true`) |
| Smart Fit Shopping Uberaba — "no Uberaba Shopping" | **corrigida**: Av. Santa Beatriz da Silva, São Benedito ("no shopping" não tinha fonte) | página oficial (`opened:true`) |
| demais 2 unidades Smart Fit | confirmadas sem mudança | página oficial (`opened:true`) |

Saldo da leva: 7 entradas → 6 mantidas (3 corrigidas) e 1 removida. 102 cidades seguem na fila.

### 11/11/2026 — leva 37 (rotina, Parte B: São Carlos e Toledo)

**São Carlos/SP** — tudo confirmado; a página não mudou (só `academiasVerificadasEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit São Carlos — "Av. Francisco Pereira Lopes, Jardim Bandeirantes" | confirmada sem mudança (nº 1701) | página oficial (`opened:true`) |
| Bluefit São Carlos — "Av. Comendador Alfredo Mafei, Jardim São Carlos" | confirmada sem mudança (nº 260). A página oficial traz um CEP errado (20930-390, que é do RJ); o Wellhub dá o mesmo endereço com CEP 13560-649, de São Carlos/SP | página oficial + Wellhub |

**Toledo/PR** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Bluefit — "unidade em Toledo" | **corrigida**: Av. Maripá, Jardim La Salle (nº 7000, CEP 85902-060) | página oficial |
| AquaFit — "rede local com três unidades" | **removida**: nenhuma fonte acha AquaFit em Toledo (Wellhub, TotalPass e busca aberta só acham "Liana AquaFit", que fica em Paranaguá e Matinhos). Saiu também da FAQ "Onde o personal costuma atender" | — |
| Estrutura do Lago Municipal — "pista do Parque Diva Paim Barth, gratuita" | **corrigida**: renomeada para "Lago Municipal", com pista de caminhada e ciclovia em parque público | Revista Oeste + Correio Braziliense |

O texto `academias` dizia "grandes redes". A Smart Fit não tem unidade em Toledo, então o texto passou a dizer "a Bluefit e academias locais". Saldo da leva: 5 entradas → 4 mantidas (2 corrigidas) e 1 removida. 100 cidades seguem na fila.

### 12/11/2026 — leva 38 (rotina, Parte B: Vitória da Conquista e Ponta Grossa)

**Vitória da Conquista/BA** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Ativa Fitness Candeias — "Av. Eratóstenes Menezes: cerca de 2.700 m² com musculação, ginástica e natação" | **corrigida**: Av. Erathóstenes Menezes, Candeias (nº 611), com musculação e natação. "2.700 m²" e "ginástica" não têm fonte | Wellhub + TotalPass |
| Ativa Fitness Recreio — "segunda unidade da rede local, na Av. Siqueira Campos" | **removida**: o Wellhub e o TotalPass só têm a unidade Candeias, e a busca aberta não acha unidade no Recreio | — |
| Smart Fit Vitória da Conquista — "Avenida Olívia Flores, em Candeias" | confirmada sem mudança (nº 1265) | página oficial (`opened:true`) |

A Smart Fit Bairro Brasil (Av. Brumado) aparece no localizador com `opened:false` e a Bluefit da cidade (Rua Alice Ferraz Rodrigues) está no sitemap, mas a Parte B não acrescenta.

**Ponta Grossa/PR** — tudo confirmado; a página não mudou (só `academiasVerificadasEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Ponta Grossa — "Rua Jacob Holzmann, nas Olarias" | confirmada (a rede grafa "Jacobe Holzman", nº 333) | página oficial (`opened:true`) |
| Smart Fit Condor Nova Rússia — "Av. João Manoel dos Santos Ribas" | confirmada sem mudança (nº 555) | página oficial (`opened:true`) |
| Bluefit Ponta Grossa — "Rua Ermelino de Leão, junto ao Shopping Palladium" | confirmada: Rua Ermelino de Leão, 703, Olarias, que é o endereço do Shopping Palladium segundo a Agência Estadual de Notícias do Paraná (Poupatempo no shopping) | página oficial + aen.pr.gov.br |

Saldo da leva: 6 entradas → 5 mantidas (1 corrigida) e 1 removida. 98 cidades seguem na fila.

### 13/11/2026 — leva 39 (rotina, Parte B: Vila Velha e Americana)

**Vila Velha/ES** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades na Praia da Costa (duas), no Centro e em Itapuã" | **corrigida**: são cinco unidades abertas (Shopping Vila Velha, Centro, Praia da Costa, Santos Dumont e Praia de Itaparica). A "Praia da Costa II", que fica em Itapuã, aparece no localizador com `opened:false` e não conta | página oficial |
| Estúdios e boxes da orla | **removida**: entrada genérica, sem nome de academia nem fonte | — |
| Estrutura pública da orla — "calçadão contínuo de Praia da Costa a Itaparica, gratuito" | **corrigida**: "Orla da Praia da Costa, calçadão urbanizado, público". A continuidade até Itaparica não tem fonte | es.gov.br (orla da Praia da Costa já urbanizada) |

A FAQ "Onde o personal costuma atender" também foi corrigida: as Smart Fit são "da Praia da Costa, de Itaparica e do Centro", não de Itapuã, e saíram os "estúdios do eixo beira-mar".

**Americana/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Americana — "na Av. Brasil" | confirmada sem mudança (nº 1955, Jardim São Paulo) | página oficial (`opened:true`) |
| Panobianco Americana — "Av. Campos Sales, Jardim Girassol" | **detalhe removido**: o nome existe no Wellhub ("Americana I") e no TotalPass ("Panobianco Academia - Americana"), mas só o Wellhub dá o endereço (nº 1070). O site oficial não responde daqui. Fica só o nome | Wellhub + TotalPass (nome) |
| Panobianco Zanaga | confirmada só com o nome, como já estava: Wellhub (Av. Cecília Meireles, 150, Antonio Zanaga) e página no TotalPass | Wellhub + TotalPass (nome) |

Saldo da leva: 6 entradas → 5 mantidas (2 corrigidas e 1 reduzida ao nome) e 1 removida. 96 cidades seguem na fila.

### 14/11/2026 — leva 40 (rotina, Parte B: Mogi das Cruzes e Camaçari)

**Mogi das Cruzes/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades na Vila Mogilar, no Centro Cívico e no Alto Ipiranga" | confirmada sem mudança: Max Muffato (Vila Mogilar), Av. Vereador Narciso (Centro Cívico) e Av. Fernando Costa (Alto Ipiranga) | página oficial (`opened:true`) |
| Boxes de crossfit — "vários boxes espalhados pela cidade" | **removida**: entrada genérica, sem nome de box nem fonte | — |
| Academias ao ar livre — "nos parques Centenário da Imigração Japonesa e Leon Feffer" | **corrigida**: só a do Parque Centenário tem fonte (a prefeitura cita a Academia da Terceira Idade do parque). Nada sustenta academia no Leon Feffer | turismo.mogidascruzes.sp.gov.br + folder municipal |

O destaque "academia ao ar livre (Centenário, Leon Feffer)" passou a citar só o Centenário.

**Camaçari/BA** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Camaçari — "no Boulevard Shopping, na BA-535" | **corrigida**: Rodovia BA-535, Via Parafuso, bairro Industrial. "Boulevard Shopping" não aparece na página da unidade nem em outra fonte | página oficial (`opened:true`) |

Camaçari continua com 1 entrada. Saldo da leva: 4 entradas → 3 mantidas (2 corrigidas) e 1 removida. 94 cidades seguem na fila.

### 15/11/2026 — leva 41 (rotina, Parte B: Marília e Franca)

**Marília/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Marília — "Av. Tiradentes, no Fragata" | confirmada sem mudança (nº 1048) | página oficial (`opened:true`) |
| Bluefit Marília — "Av. Tancredo Neves, no Centro" | confirmada (a rede grafa "Av. Tancredo de Almeida Neves", nº 270) | página oficial |
| Panobianco Nova Marília — "Av. João Ramalho, Parque São Jorge" | **removida**: nenhuma fonte acha essa unidade. A única Panobianco de Marília no Wellhub é a do Somenzari (Rua Castro Alves, 875), e o site da rede não responde daqui | — |

**Franca/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Franca — "Av. Dr. Ismael Alonso y Alonso, Jardim Veneza" | confirmada sem mudança | página oficial (`opened:true`) |
| Smart Fit Franca II — "Rua São Paulo, Vila Aparecida" | confirmada sem mudança | página oficial (`opened:true`) |
| Panobianco Estação — "Rua Frei Germano, na Estação" | **removida**: só o Wellhub sustenta a unidade (Av. Frei Germano, 2290). A página "Panobianco Estação" do TotalPass não diz a cidade, e o site da rede não responde | — |
| Bluefit Franca — "Av. Alonso y Alonso, no Centro" | confirmada (nº 1231) | página oficial |
| Bluefit Franca Estação — "Av. Rio Branco, na Estação" | confirmada (nº 620) | página oficial |

A Selfit tem unidade em Franca e no Marília Shopping (sitemap oficial), mas a Parte B não acrescenta. Saldo da leva: 8 entradas → 6 mantidas e 2 removidas. 92 cidades seguem na fila.

### 16/11/2026 — leva 42 (rotina, Parte B: Duque de Caxias e Jaboatão dos Guararapes)

**Duque de Caxias/RJ** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Duque de Caxias 2 — "Rua José de Alvarenga, no Centro" | confirmada sem mudança (nº 95) | página oficial (`opened:true`) |
| Smart Fit Caxias Shopping — "Rodovia Washington Luiz, dentro do Caxias Shopping" | confirmada (nº 2895, Parque Duque) | página oficial (`opened:true`) |
| Smart Fit Jardim Vinte e Cinco de Agosto — "Rua Professor José de Souza, atendendo o bairro" | **corrigida**: a rede chama a unidade de "Duque de Caxias" (R. Professor José de Souza, 1216, Jardim Vinte e Cinco de Agosto). Nome e detalhe passaram a seguir a página | página oficial (`opened:true`) |

**Jaboatão dos Guararapes/PE** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Jaboatão — "Av. Ayrton Senna da Silva, em Piedade" | confirmada sem mudança (nº 242) | página oficial (`opened:true`) |
| Smart Fit Shopping Guararapes — "Av. General Barreto de Menezes, dentro do shopping" | confirmada (nº 800, Piedade) | página oficial (`opened:true`) |
| Starfit Academia — "academia local em Piedade, com musculação e aulas, atendendo também Candeias" | **corrigida**: Wellhub e TotalPass dão o mesmo endereço (Rua São Sebastião, 800, Piedade). "Atendendo também Candeias" não tem fonte e saiu | Wellhub + TotalPass |

O texto corrido cita "Smart Fit, Starfit, Skyfit": a Skyfit Candeias (Rua do Jangadeiro, 844, Candeias, Jaboatão/PE) está no TotalPass e no Wellhub, então a menção fica. Saldo da leva: 6 entradas → 6 mantidas (2 corrigidas), nenhuma removida. 90 cidades seguem na fila.

### 17/11/2026 — leva 43 (rotina, Parte B: Foz do Iguaçu e Dourados)

**Foz do Iguaçu/PR** — tudo confirmado, página sem mudança (só `academiasVerificadasEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Foz do Iguaçu — "Av. Costa e Silva, no Jardim Polo Centro" | confirmada sem mudança (nº 185) | página oficial (`opened:true`) |
| Smart Fit Max Atacadista JK — "Av. Juscelino Kubitschek, no América" | confirmada sem mudança (nº 2404) | página oficial (`opened:true`) |
| Smart Fit República Argentina — "Av. República Argentina, no Jardim São Paulo" | confirmada sem mudança (nº 5044, Jardim São Paulo I) | página oficial (`opened:true`) |

O texto corrido cita "Smart Fit, Bluefit": a Bluefit Foz do Iguaçu tem página oficial "Inaugurada" (Av. Juscelino Kubitschek, 64, Centro, CEP 85864-000), então a menção fica.

**Dourados/MS** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Dourados (sem detalhe) | confirmada; **detalhe acrescentado** da página: "na Av. Joaquim Teixeira Alves, no Centro" (nº 1555) | página oficial (`opened:true`) |
| Bluefit Dourados — "Av. Marcelino Pires, no Jardim Caramuru" | confirmada sem mudança (nº 4130, loja 34, CEP 79830-000) | página oficial da Bluefit |

Saldo da leva: 5 entradas → 5 mantidas (1 com detalhe acrescentado), nenhuma removida. 88 cidades seguem na fila.

### 18/11/2026 — leva 44 (rotina, Parte B: Araraquara e Itajaí)

**Araraquara/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Av. Trinta e Seis — "Av. Padre Francisco Salles Culturato, no Centro" | confirmada sem mudança (nº 924) | página oficial (`opened:true`) |
| Smart Fit Maurício Galli (sem detalhe) | confirmada; **detalhe acrescentado** da página: "na Rua Maurício Galli, na Vila Sedenho" (nº 555) | página oficial (`opened:true`) |
| Bluefit Vila Sedenho — "Rua Maurício Galli, na Vila Sedenho" | confirmada sem mudança (nº 564, CEP 14806-155) | página oficial da Bluefit |

**Itajaí/SC** — página mudou; a cidade fica com 1 entrada.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidade no Centro, na Travessa Edmundo Heusi" | confirmada; nome passou a "Smart Fit Itajaí", como a rede chama (nº 49, Centro) | página oficial (`opened:true`) |
| "Academias e estúdios da Praia Brava e Fazenda" | **removida**: não é academia com nome; "eixo mais valorizado" sem fonte | — |
| "Estrutura pública da Beira-Rio" (academia ao ar livre e quadra no Saco da Fazenda) | **removida**: nenhuma fonte oficial confirma o equipamento; o Parque Ecológico e Náutico, que terá academias ao ar livre, estava em fase final de obras (NSC Total) | — |

A FAQ "Onde o personal costuma atender em Itajaí?" foi reescrita para não citar "academia pública" nem o parque em obras. **Pendência fora do escopo:** a lista de parques ainda descreve a Beira-Rio "com academia ao ar livre e quadra" e o Parque Ecológico e Náutico como "novo espaço"; conferir na próxima revisão da cidade. Completar a lista de Itajaí vira tarefa à parte.

Saldo da leva: 6 entradas → 4 mantidas (2 com nome ou detalhe corrigido), 2 removidas. 86 cidades seguem na fila.

### 19/11/2026 — leva 45 (rotina, Parte B: Rio Branco e Serra)

**Rio Branco/AC** — página mudou; a cidade fica com 1 entrada.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "com unidade na cidade (Village)" | confirmada; **detalhe corrigido**: a rede tem seis unidades abertas na cidade (Santa Inês, Isaura Parente, Floresta, Village, Via Verde, Conjunto Mariana) → "com seis unidades na cidade, entre elas a do Village" | página oficial (`/academias/ac/rio-branco`, `opened:true` nas seis) |
| "Academias de bairro e redes nos shoppings" — "boa cobertura no Bosque e no Centro" | **removida**: não é academia com nome; "boa cobertura" sem fonte | — |
| "Estrutura pública" — "gratuita, no Parque do Tucumã e no Horto Florestal" | **removida**: nenhuma fonte confirma academia ao ar livre no Parque do Tucumã | — |

Texto corrido ajustado: o `mercado` deixou de citar "redes nos shoppings" e o `academias` passou a citar as unidades da Smart Fit. **Pendência fora do escopo:** a lista de parques descreve o Horto Florestal com "academia ao ar livre"; conferir na próxima revisão da cidade.

**Serra/ES** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Laranjeiras — "na Av. BNH, no Parque Residencial Laranjeiras" | **nome e detalhe corrigidos**: a única unidade da rede na Serra é a Shopping Aldeia da Serra, no Civit II (R. Um A, 572, CEP 29165-610); nenhuma na Av. BNH | página oficial (`/academias/es/serra`, `opened:true`); TotalPass lista "Smart Fit Laranjeiras" também no Civit II |
| Ph.D Sports Laranjeiras — "também na Av. BNH" | **removida**: só o Wellhub (Av. BNH, 57); site oficial da rede bloqueado no ambiente e nenhuma segunda fonte | — |
| Engenharia do Corpo — "no Shopping Montserrat, na Colina de Laranjeiras" | confirmada sem mudança (Av. Eldes Scherrer Souza, 2162) | Wellhub + ABRASCE (abertura no Shopping Montserrat, 2022) |
| Prime Academias Laranjeiras — "unidade local na Primeira Avenida" | confirmada; detalhe completado: "na Primeira Avenida, no Parque Residencial Laranjeiras" (nº 231) | Wellhub + TotalPass, mesmo endereço |

Saldo da leva: 7 entradas → 4 mantidas (3 com nome ou detalhe corrigido), 3 removidas. 84 cidades seguem na fila.

### 20/11/2026 — leva 46 (rotina, Parte B: São Caetano do Sul e Anápolis)

**São Caetano do Sul/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades Santa Paula, Fundação e Assaí SCS (Av. Goiás)" | confirmada; **detalhe corrigido** para os nomes da rede: "Santa Paula, Carrefour Fundação e Assaí SCS – Av. Goiás" | página oficial (`/academias/sp/sao-caetano-do-sul`, `opened:true` nas três) |
| Bluefit São Caetano — "na Rua Alegre, bairro Barcelona" | confirmada sem mudança (nº 1289, loja 34, CEP 09551-070) | página oficial da Bluefit |
| Skyfit — "unidade no Centro, na Av. Conde Francisco Matarazzo" | nome confirmado; **detalhe retirado**: TotalPass dá Av. Conde Francisco Matarazzo, 43, **Fundação**; Wellhub diz **Centro** e não traz a rua. Bairro diverge e a rua tem fonte única → só o nome | TotalPass + Wellhub (nome) |
| Pistas cobertas do Espaço Verde Chico Mendes — "cooper gratuito mesmo em dia de chuva" | confirmada; detalhe reescrito para o que as fontes dizem: "pista de cooper coberta e descoberta, em parque público" | São Paulo para Crianças + QuintoAndar (guias), mesma informação |

**Anápolis/GO** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Anápolis — "na Rua 1060, no Cidade Jardim" | **detalhe corrigido**: a unidade fica na **Av. Brasil Norte**, 1080, Cidade Jardim (não na Rua 1060) | página oficial (`/academias/go/anapolis`, `opened:true`) |
| Bluefit Jundiaí — "na Av. Pinheiro Chagas, no bairro Jundiaí" | confirmada; **nome corrigido** para "Bluefit Anápolis", como a rede chama a unidade (nº 584, loja 34) | página oficial da Bluefit (`/academia/anapolis`) |
| Bluefit Av. Universitária — "no Parque dos Eucaliptos" | confirmada sem mudança (nº 1335) | página oficial da Bluefit |

Saldo da leva: 7 entradas → 7 mantidas (5 com nome ou detalhe corrigido), nenhuma removida. 82 cidades seguem na fila.

### 21/11/2026 — leva 47 (rotina, Parte B: Tibau do Sul e Várzea Grande)

**Tibau do Sul/RN** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Estúdios e espaços de treino de Pipa" — "funcional e treino ao ar livre voltados a moradores e turistas" | **removida**: não é academia com nome | — |
| "Trilhas e praias como estrutura natural" — "falésias, Madeiro e Lagoa de Guaraíras" | **removida**: não é academia; o treino ao ar livre já está nos parques e nas FAQs da página | — |

Sem Smart Fit em Tibau do Sul (página oficial da rede vazia). Completar a lista com academias de Pipa vira tarefa à parte.

**Várzea Grande/MT** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Várzea Grande Shopping — "na Av. Presidente Arthur Bernardes" | confirmada; **detalhe corrigido**: é **Rua** Presidente Arthur Bernardes, no Jardim Aeroporto | página oficial (`/academias/mt/varzea-grande`, `opened:true`) |
| Bluefit Várzea Grande — "na Av. Filinto Müller" | confirmada; detalhe completado: "na Av. Senador Filinto Müller, no Centro Norte" (nº 986) | página oficial da Bluefit |

Saldo da leva: 4 entradas → 2 mantidas (as 2 com detalhe corrigido), 2 removidas. 80 cidades seguem na fila.

### 22/11/2026 — leva 48 (rotina, Parte B: Rondonópolis e Gravataí)

**Rondonópolis/MT** — página sem mudança (não sobe `atualizadoEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Rondonópolis — "na Av. Lions Internacional, no Residencial Sagrada Família" | confirmada sem mudança (nº 1950, CEP 78735-330) | página oficial (`/academias/mt/rondonopolis`, `opened:true`) |

**Gravataí/RS** — página sem mudança (não sobe `atualizadoEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Atacadão Gravataí — "na Av. Dorival Cândido Luz de Oliveira, na Cohab C" | confirmada sem mudança (nº 2660, CEP 94030-000) | página oficial (`/academias/rs/gravatai`, `opened:true`) |

Saldo da leva: 2 entradas → 2 mantidas, nenhuma corrigida ou removida. As duas cidades seguem com 1 entrada só; completar a lista vira tarefa à parte. 78 cidades seguem na fila.

### 23/11/2026 — leva 49 (rotina, Parte B: Volta Redonda e Guarujá)

**Volta Redonda/RJ** — página sem mudança (não sobe `atualizadoEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Volta Redonda — "na Av. Amaral Peixoto, no Centro" | confirmada sem mudança (nº 555, CEP 27253-223) | página oficial (`/academias/rj/volta-redonda`, `opened:true`) |

**Guarujá/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Pão de Açúcar Enseada — "na Av. Dom Pedro I, no Jardim Tejereba" | confirmada sem mudança (nº 195) | página oficial (`/academias/sp/guaruja`, `opened:true`) |
| Smart Fit Vicente de Carvalho — "na Rua Cristóvão Gil Lopes, em Vicente de Carvalho" | confirmada sem mudança (nº 195) | página oficial |
| Smart Fit Pitangueiras — "no bairro de Pitangueiras" | confirmada; **detalhe corrigido**: a unidade fica na **Av. Puglisi, 40, no Centro** (a rede usa "Pitangueiras" só no nome) | página oficial |

Os calçadões de Pitangueiras citados no texto corrido falam da praia, não da academia: nada a ajustar.

Saldo da leva: 4 entradas → 4 mantidas (1 com detalhe corrigido), nenhuma removida. 76 cidades seguem na fila.

### 24/11/2026 — leva 50 (rotina, Parte B: Itacoatiara e Cotia)

**Itacoatiara/AM** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Estrutura pública da Orla" — "espaço de caminhada e treino com vista para o Amazonas" | **removida**: não é academia com nome; a orla já está nos parques e destaques da página | — |
| "Academias locais" — "musculação no Centro e bairros próximos" | **removida**: não é academia com nome | — |

Sem Smart Fit em Itacoatiara (página oficial da rede vazia). Completar a lista vira tarefa à parte.

**Cotia/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades na Granja Viana (km 21 e km 25 da Raposo) e na Vila Monte Serrat" | confirmada; **detalhe corrigido**: em Cotia a rede tem duas unidades, **Cotia** (Av. Nossa Senhora de Fátima, 833, Vila Monte Serrat) e **Granja Viana Km 25** (Rua Mesopotâmia, 109, Jardim Passargada). Não existe "km 21"; a Granja Viana – São Camilo fica em **Carapicuíba** | página oficial (`/academias/sp/cotia`, `opened:true`) |
| Bluefit Granja Viana — "duas unidades no bairro, na Av. São Camilo e na Estrada da Aldeia" | confirmada; **detalhe corrigido**: uma unidade só, na **Av. São Camilo, 1066**, Granja Viana; nenhuma na Estrada da Aldeia | página oficial da Bluefit (`/academia/granja-viana`) |
| "Estúdios boutique da Granja Viana" | **removida**: não é academia com nome | — |
| "Academia ao ar livre do Parque Teresa Maia" — "gratuita" | **removida**: nenhuma fonte confirma o equipamento no parque | busca sem resultado |

Texto corrido ajustado: a descrição do Parque Teresa Maia e o destaque deixaram de citar a academia ao ar livre.

Saldo da leva: 6 entradas → 2 mantidas (as 2 com detalhe corrigido), 4 removidas. 74 cidades seguem na fila.

### 25/11/2026 — leva 51 (rotina, Parte B: Carapicuíba e Macapá)

**Carapicuíba/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades no Centro (Av. Governador Mário Covas), na Vila Dirce e no Parque Santa Teresa" | confirmada; **detalhe corrigido**: a rede lista em Carapicuíba as unidades **Centro** (Av. Governador Mário Covas, 282, Jardim Pignatary), **Parque Santa Teresa** (Rua Eduardo Augusto Mesquita, 1147) e **Granja Viana – São Camilo** (Av. São Camilo, 1081, Chácara São João). Não há unidade "Vila Dirce" | página oficial (`/academias/sp/carapicuiba` e `/academias/granja-viana-sao-camilo`, `opened:true`) |
| "Academias ao ar livre municipais" — "nos parques dos Paturis, Gabriel Chucre (Parque da Lagoa) e Planalto" | **removida**: as páginas da prefeitura abrem só uma tela intermediária no ambiente; resumo de busca não é fonte | — |

Texto corrido ajustado: as descrições dos três parques, a programação da Secretaria, o mercado, o destaque e a FAQ deixaram de afirmar academia ou equipamento de ginástica nos parques.

**Macapá/AP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "com presença na cidade" | confirmada; **nome e detalhe corrigidos**: Smart Fit Macapá, na Rua Leopoldo Machado, 2334, bairro Central | página oficial (`/academias/ap/macapa`, `opened:true`) |
| "Academias locais" — "nos bairros da Zona Sul, do Trem e do Buritizal" | **removida**: não é academia com nome | — |
| "Academias ao ar livre" — "no Parque do Jandiá e na Praça Isaac Zagury" | **removida**: só um veículo (Portal Amazônia) cita os equipamentos; o critério pede fonte oficial ou dois veículos | busca |
| "Calçadão da Beira-Rio" | **removida**: não é academia; a orla já está nos parques e destaques da página | — |

Texto corrido ajustado: Parque do Jandiá, mercado, destaque e FAQ deixaram de citar academia ao ar livre.

Saldo da leva: 6 entradas → 2 mantidas (as 2 com detalhe corrigido), 4 removidas. As duas cidades ficam com 1 entrada (só a Smart Fit); completar vira tarefa à parte. 72 cidades seguem na fila.

### 26/11/2026 — leva 52 (rotina, Parte B: Itaquaquecetuba e Anchieta)

**Itaquaquecetuba/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidade no Shopping Pateo Itaquá" | confirmada; **detalhe corrigido**: são duas unidades na cidade, **Shopping Pateo Itaquá** (Av. Ítalo Adami, 1809, Vila Zeferina) e **KM 35 Center Mall** (Estrada Alberto Hinoto, 3135, Jardim dos Ipês) | página oficial (`/academias/sp/itaquaquecetuba`, as duas com `opened:true`) |
| Skyfit Itaquá — "unidade da rede de baixo custo na cidade" | **removida**: fonte única. Só o TotalPass lista a unidade (Rod. João Afonso de Souza Castellano, 705, Vila Monte Belo); a página do Wellhub com "skyfit" no endereço abre como "Academia Power Physic", em outro bairro. O site da rede segue recusando acesso | TotalPass (uma fonte só) |
| Allp Fit — "unidade no Monte Belo" | **removida**: nenhuma fonte mostra Allp Fit em Itaquaquecetuba; a rede aparece em Poá, Suzano, Ferraz e Itaim Paulista. O site da rede não abre no ambiente | busca sem resultado |

O texto corrido não cita Skyfit nem Allp Fit pelo nome; nada a ajustar.

**Anchieta/ES** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Estrutura pública das orlas" — "calçadões de Iriri, Ubu e Castelhanos para treino ao ar livre" | **removida**: não é academia com nome; as praias já estão nos parques e destaques da página | — |
| "Academias locais" — "musculação no Centro e em Iriri" | **removida**: não é academia com nome | — |

Sem Smart Fit em Anchieta (página oficial da rede vazia). O texto corrido fala de academias no Centro e em Iriri sem citar nomes, e há listagens nos dois lugares (Wellhub e TotalPass); fica como está. Completar a lista vira tarefa à parte.

Saldo da leva: 5 entradas → 1 mantida (com detalhe corrigido), 4 removidas. Itaquaquecetuba fica com 1 entrada e Anchieta com nenhuma. 70 cidades seguem na fila.

### 27/11/2026 — leva 53 (rotina, Parte B: Diadema e São Gonçalo)

**Diadema/SP** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "unidades na Serraria (Av. Afonso Monteiro da Cruz) e no Shopping Diadema" | confirmada; **detalhe corrigido**: a Serraria e o Shopping Diadema são a mesma unidade (Av. Afonso Monteiro da Cruz, 1150). A rede tem três em Diadema: **Shopping Diadema**, **Shopping Praça da Moça** (Rua Manoel da Nóbrega, 712, Centro) e **Diadema** (Av. Nossa Senhora das Vitórias, 188, Jardim Conceição) | página oficial (`/academias/sp/diadema`, as três com `opened:true`) |
| Bluefit — "unidade no Centro, na Av. Sete de Setembro" | confirmada (Av. Sete de Setembro, 97, Centro); nome passa a "Bluefit Diadema" | página oficial da Bluefit (`/academia/diadema`) |
| "Parque do Paço" — "aulas públicas gratuitas (zumba, capoeira, tai chi) e pista de caminhada" | **removida da lista**: é parque, não academia; segue descrito nos parques da página | — |
| "Academia ao ar livre do Parque Takebe" — "gratuita, polo de treino de bairro" | **removida**: nenhuma fonte cita equipamento de ginástica no parque | busca sem resultado |

Texto corrido ajustado: o destaque "Academia ao ar livre no Parque Takebe" saiu, e a FAQ e o mercado deixaram de afirmar academia ou área de treino no Takebe.

**São Gonçalo/RJ** — página mudou.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit São Gonçalo Centro — "com área ampla de musculação" | confirmada; **detalhe corrigido** para o endereço: Av. Presidente Kennedy, 311, Centro ("área ampla" não tem fonte) | página oficial (`/academias/rj/sao-goncalo`, `opened:true`) |
| Smart Fit Jardim Alcântara — "segunda unidade da rede, atendendo a região de Alcântara" | confirmada; **detalhe corrigido**: a rede tem cinco unidades na cidade, não duas; esta fica na Rua Capitão Juvenal Figueiredo, 482, bairro Almerinda | página oficial (`opened:true`) |
| Total Gym — "academia local com endereços no Centro e em Alcântara" | **removida**: a única Total Gym achada fica na Tijuca, no Rio de Janeiro | Wellhub (Tijuca) |

Saldo da leva: 7 entradas → 4 mantidas (as 4 com detalhe corrigido), 3 removidas. Diadema fica com 2 entradas e São Gonçalo com 2. 68 cidades seguem na fila.

Parte A do dia (sem tabela de reverificação): **Santa Cruz do Capibaribe/PE** e **Barra do Corda/MA** ficam sem entradas. Em Santa Cruz, Republic Academia e Selfit Santa Cruz do Capibaribe só aparecem no Wellhub (fonte única; o site da Selfit não lista as unidades no HTML); em Barra do Corda, a "Fitness Club" só aparece num perfil profissional sem endereço, e a listagem do Wellhub com esse nome é de Açailândia.

### 28/11/2026 — leva 54 (rotina, Parte B: Horizontina e Santarém)

**Horizontina/RS** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Academias locais" — "musculação e funcional no Centro" | **removida**: não é academia com nome | — |
| "Estrutura do Parque Logemann e praças" — "espaços públicos para caminhada e treino ao ar livre" | **removida**: não é academia; o parque já está nos parques e destaques da página | — |

O texto corrido fala de academias do Centro sem citar nomes; fica como está.

**Santarém/PA** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| Selfit Santarém — "na Av. Mendonça Furtado, no Santa Clara" | **removida**: fonte única. Só o Wellhub lista (Av. Mendonça Furtado, 1474, Santa Clara); o site da Selfit não mostra as unidades no HTML, não há página no TotalPass nem notícia local | Wellhub (uma fonte só) |
| 26fit Santarém — "na Rua Rosa Vermelha, no Aeroporto Velho" | **removida**: fonte única, e o bairro estava errado. O Wellhub dá Rua Rosa Vermelha, 788, **Interventória**; o site da rede não abre no ambiente | Wellhub (uma fonte só) |

Nenhuma menção no texto corrido. Completar a lista vira tarefa à parte: as duas podem voltar com uma segunda fonte.

Saldo da leva: 4 entradas → 0 mantidas, 4 removidas. 66 cidades seguem na fila.

Parte A do dia: **Lins/SP** com 2 (Skyfit Academia Lins, Rua José Pacheco, 380, Residencial Fortaleza — Wellhub e TotalPass com o mesmo endereço e CEP; Academia Bioforma de Lins, Rua Guaiçara, 460 — Wellhub e TotalPass com mesmo número e CEP, bairro diverge entre "Jardim" e "Vila" Mafalda, então entra sem bairro). **Lapa/PR** com 1 (Academia Braço Forte, Rua Joaquim Linhares de Lacerda, 317 — Wellhub e TotalPass). Recusadas por fonte única (só Wellhub): em Lins, Power Fitness, Box Fitness, Sport Vida, Top Fit, F3, Mega Fit, Stronger Gym, Nadlins; em Lapa, Extreme, Corpo em Ação, M1 Fitness, Intensidade.

### 03/12/2026 — leva 55 (rotina, Parte B: Pelotas e Ribeirão das Neves)

**Pelotas/RS** — página mudou; a cidade fica com **1 entrada**.

| entrada | resultado | fonte |
|---|---|---|
| Skyfit Pelotas — "no bairro Fragata" | **corrigida**: o endereço nas duas fontes é Praça 20 de Setembro, 590, **Centro** (CEP 96015-360), não Fragata | Wellhub + TotalPass |
| Skyfit Três Vendas — "na Av. Fernando Osório" | **removida**: fonte única. Só o Wellhub lista a unidade (Av. Fernando Osório, 2014, CEP 96055-030, que ele mesmo marca como "Centro"); não há página no TotalPass, e o site da rede recusa acesso | Wellhub (uma fonte só) |

Texto corrido ("26Fit, SkyFit e +FIT", em `mercado` e `academias`): as três marcas existem na cidade por duas fontes — 26Fit (Wellhub: Santa Cruz e Ferreira Viana; TotalPass: Andrade Neves), +FIT (Wellhub e TotalPass, Rua Almirante Barroso, 2226, Centro) e Skyfit. Fica como está.

**Ribeirão das Neves/MG** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| Pratique Fitness Centro — "na Rua Ari Teixeira da Costa, no Centro" | **removida**: fonte única (só Wellhub, que dá só "Centro", sem rua), e a rua não se sustenta: a Rua Ari Teixeira da Costa aparece no cadastro de outra academia (Tribus Fit). O site da rede não abre no ambiente, nem há página no TotalPass | Wellhub (uma fonte só) |
| Pratique Fitness Veneza — "na Av. Osvaldo Alves Araújo, no Veneza" | **removida**: fonte única, e a própria listagem diverge (o endereço cadastrado é Rua Alberto Galdêncio de Melo, 599; o texto de apresentação diz Av. Osvaldo Alves Araújo, 599). Mesmo caso da Pratique em Joinville (leva anterior): só Wellhub, site oficial bloqueado | Wellhub (uma fonte só) |

O texto corrido fala de academias de bairro no Centro, em Justinópolis e no Veneza, sem nomes; fica como está. A Pratique pode voltar com uma segunda fonte.

Saldo da leva: 4 entradas → 0 mantidas sem mudança, 1 corrigida, 3 removidas. 64 cidades seguem na fila.

Parte A do dia: **Cerquilho/SP** com 2 (Perfect Shape Gym, Rua Humaitá, 810, Jardim Esplanada — Wellhub e TotalPass com o mesmo endereço; Studio Fitness Fábio Rosin, Rua Ângelo Módolo, 256, Nosso Teto — Wellhub e TotalPass, mesmo número e bairro). Recusadas: Starke Gym (só TotalPass), Gold's Classic Gym, Physical Fitness, Studio Vida e Upfit (só Wellhub). **Coxim/MS** fica sem entradas: nenhuma academia em Wellhub ou TotalPass; os nomes achados (Space Fitness, Maximus, Corpo e Saúde, Pro Sport, Korppus, Aqua Center) vêm só de consulta de CNPJ e diretórios que copiam esse cadastro, que não provam que a academia está aberta — e o endereço da Space Fitness e o da Corpo e Saúde divergem entre eles.

### 04/12/2026 — leva 56 (rotina, Parte B: Jacareí e São Bernardo do Campo)

**Jacareí/SP** — página mudou (um detalhe); **3 entradas mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Jacareí — "na Av. Joaquim Miguel Martins de Siqueira, no Jardim Pereira do Amparo" | **mantida**: página oficial dá Av. Sen. Joaquim Miguel M. de Siqueira, 207, Jardim Pereira do Amparo (aberta) | smartfit.com.br/academias/jacarei |
| Bluefit Jacareí Centro — "na mesma avenida, algumas quadras adiante" | **detalhe corrigido** para "na mesma avenida, também no Jardim Pereira do Amparo": a página oficial dá Av. Sen. Joaquim Miguel Martins de Siqueira, 400, Jardim Pereira do Amparo; "algumas quadras adiante" não tem fonte | bluefit.com.br/unidade/jacarei-centro |
| Smart Fit Villa Branca — "no Villa Branca" | **mantida**: Avenida das Letras, 659, Villa Branca (aberta) | smartfit.com.br/academias/villa-branca |

**São Bernardo do Campo/SP** — página mudou (um detalhe); **3 entradas mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit — "várias unidades — Plaza Shopping, Shopping Metrópole, Rua João Pessoa, Vianas e Av. Taboão" | **detalhe corrigido**: Plaza Shopping, Shopping Metrópole, Rua João Pessoa e Vianas estão na página oficial da cidade (abertas, com Av. Prestes Maia, Av. Castelo Branco e Assaí Anchieta); **"Av. Taboão" não aparece** e saiu | smartfit.com.br/academias/sao-bernardo-do-campo |
| Bluefit — "unidades no Centro (Rua Marechal Deodoro) e no Demarchi" | **mantida**: Rua Marechal Deodoro, 1078, Centro, e Av. Maria Servidei Demarchi, 1231, Demarchi | bluefit.com.br/unidade/marechal e /unidade/demarchi |
| Academia ao ar livre do Parque Chácara Silvestre — "gratuita, com pista de caminhada e trilha de ~900 m" | **mantida**: academia ao ar livre, pista de caminhada e trilha com circuito de 900 m citadas em dois veículos | ABC do ABC ("Conheça 9 parques em São Bernardo") + QuintoAndar (guia de parques de São Bernardo) |

Saldo da leva: 6 entradas → 4 mantidas sem mudança, 2 detalhes corrigidos, 0 removidas. 62 cidades seguem na fila.

Parte A do dia: **Carmo do Paranaíba/MG** com 1 (Academia Stylo Fit, Av. João Batista da Silva — Wellhub e TotalPass na mesma avenida, com o mesmo telefone; o bairro diverge entre "Juscelino Kubitschek" e "Village Veth", então entra sem bairro). Recusadas por fonte única (só Wellhub): Marção Academia, Academia Vida Saudável, Corpus Moviment. O texto corrido da página citava a Marção "na Avenida Tancredo Neves (bairro Alvorada)" — o Wellhub dá Rua Augusto Branquinho, e a Tancredo Neves é o endereço da Vida Saudável; o texto passou a não citar nomes. **Sarandi/RS** fica sem entradas: as buscas só trazem o bairro Sarandi, de Porto Alegre (CEP 91…, não 99560), e nenhuma academia da cidade gaúcha aparece no Wellhub ou no TotalPass.

### 05/12/2026 — leva 57 (rotina, Parte B: Chapecó e Assis Chateaubriand)

**Chapecó/SC** — página mudou (texto corrido); **1 entrada mantida**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Chapecó — "na Av. Fernando Machado, junto ao Pátio Chapecó" | **mantida**: página oficial dá Avenida Fernando Machado, 4000, Líder (CEP 89805-203); o Pátio Chapecó tem o mesmo número e CEP (Kupi e listagem da loja iPlace no shopping) | smartfit.com.br/academias/chapeco |

Texto corrido (`mercado`): citava "redes nacionais (Smart Fit, Pratique, Tecfit)". Pratique (Chapecó e Presidente Médici) e Tecfit (Av. Fernando Machado, 900) só aparecem no Wellhub; o site da Pratique não abre aqui e não há página no TotalPass. O texto passou a citar só a Smart Fit.

**Assis Chateaubriand/PR** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Academias locais" — "musculação e funcional no Centro" | **removida**: não é academia com nome | — |
| "Parque São Francisco (Horto)" — "área verde tradicional para caminhada e corrida" | **removida**: não é academia; o parque já está nos parques e destaques da página | — |
| "Praças com academia ao ar livre" — "estrutura pública gratuita nos bairros" | **removida**: não tem nome nem fonte; as praças já estão nos parques da página | — |

Saldo da leva: 4 entradas → 1 mantida, 3 removidas (nenhuma era academia com nome), 1 texto corrido corrigido. 60 cidades seguem na fila.

Parte A do dia: **Teixeira de Freitas/BA** com 1 (Academia GeoFitness, Av. João Paulo II, Vila Caraipe — Wellhub dá o nº 578 e o TotalPass o 588, em frente ao Hospital Costa das Baleias; entra sem número). Recusadas por fonte única: Seven Fitness, Império Fit, TH Prime, Gil Academia Prime, Studio Duarte e Planet Fitness (só Wellhub); EM Fit e Arena Multtreino (só TotalPass). **Rio Paranaíba/MG** fica sem entradas: a Academia Stylo Fit (Rua Matutina, 230, Progresso) só aparece no Wellhub; as demais da busca são de Carmo do Paranaíba/MG e de Paranaíba/MS.

### 06/12/2026 — leva 58 (rotina, Parte B: Salinópolis e Marabá)

**Salinópolis/PA** — página mudou; a cidade fica **sem entradas**.

| entrada | resultado | fonte |
|---|---|---|
| "Estrutura pública da Orla do Maçarico" — "calçadão usado para caminhada, corrida e funcional" | **removida**: não é academia; a orla já está nos destaques da página | — |
| "Academias locais" — "musculação no Centro, reforçadas na alta temporada" | **removida**: não é academia com nome | — |

Texto corrido (`mercado`, `academias` e FAQ "onde treinar"): dizia que as academias se concentram "no Centro e no entorno da orla do Maçarico", sem fonte. Passou a falar só em "academias da cidade", sem localizar.

**Marabá/PA** — página mudou (detalhe corrigido); **2 entradas mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Marabá Cidade Nova — "na Av. Hiléia, na Cidade Nova" | **mantida com detalhe corrigido**: a página oficial da unidade "Marabá - Cidade Nova" dá Avenida Hiléia, 6638, bairro **Amapá**, aberta. O nome passa ao da rede e o detalhe a "na Av. Hiléia, no bairro Amapá" | smartfit.com.br/academias/maraba-cidade-nova |
| Selfit Shopping Partage Marabá — "na Transamazônica, na Nova Marabá" | **mantida**: a página oficial dá Rod. Transamazônica, Folha 30, Quadra 15, Lote 10, Nova Marabá, CEP 68507-445, com `under_construction: false`. O Wellhub dá o mesmo endereço | selfitacademias.com.br/matricula/shopping-partage-maraba |

Saldo da leva: 4 entradas → 2 mantidas (1 com detalhe corrigido), 2 removidas (nenhuma era academia com nome), 1 texto corrido corrigido. 58 cidades seguem na fila.

Parte A do dia: **Iguatu/CE** com 1 (InovaFit Iguatu, Rua José de Alencar, 01, Areias I — Wellhub e TotalPass com o mesmo endereço). Recusadas: InovaFit unidade II e O2 Academia (só Wellhub); Degraufit (o TotalPass dá R. Cel. José Jucá, 16, Alto do Juca, mas a página do Wellhub já não existe — fonte única); Lion Fit (só Wellhub). Smart Fit não tem unidade em Iguatu (a busca da rede leva a Juazeiro do Norte e a Mossoró). **Maranguape/CE** fica sem entradas: Greenlife Maranguape (R. Chicó Anísio, 200, Centro) e Academia Power Core 2 (Rod. Sen. Almir Pinto, 2229) só aparecem no Wellhub, e o site da Greenlife não abre aqui. O TotalPass não tem academia em Maranguape/CE: os resultados com esse nome são do bairro Maranguape, em Paulista/PE (A2 Fitness, Sou Top, Meta Fit, 7FIT). Smart Fit não tem unidade na cidade (a mais próxima é a do Shopping Pitaguary, em Maracanaú).

### 07/12/2026 — leva 59 (rotina, Parte B: São José dos Pinhais e Campina Grande)

**São José dos Pinhais/PR** — página mudou (2 detalhes corrigidos); **3 entradas mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Shopping São José — "na Rua Dona Izabel a Redentora, no Centro" | **mantida**: R. Dona Izabel A Redentora, 1434, Centro, aberta | smartfit.com.br/academias/shopping-sao-jose |
| Smart Fit Rua Joinville — "na Rua Joinville" | **mantida com detalhe corrigido**: a unidade se chama "Rua Joinville", mas o endereço é Rua Rafael Puchetti, 70, Jardim Itália (aberta) → "na Rua Rafael Puchetti, no Jardim Itália" | smartfit.com.br/academias/sao-jose-dos-pinhais-rua-joinville |
| Smart Fit Afonso Pena — "no bairro Afonso Pena" | **mantida com detalhe corrigido**: Avenida Rui Barbosa, 5225, bairro **Iná** (aberta) → "na Av. Rui Barbosa, no bairro Iná" | smartfit.com.br/academias/afonso-pena |

**Campina Grande/PB** — página mudou (4 detalhes corrigidos); **4 entradas mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Catolé — "na Av. Prefeito Severino Bezerra Cabral" | **mantida com detalhe corrigido**: Rua Basílio Araújo, 1190, Catolé (aberta) | smartfit.com.br/academias/campina-grande-catole |
| Smart Fit Cruzeiro — "segunda unidade da rede na cidade" | **mantida com detalhe corrigido**: Rua Almirante Barroso, 2150, bairro Santa Cruz (aberta) | smartfit.com.br/academias/campina-grande-cruzeiro |
| Selfit Campina Grande — "na Rua Dr. Severino Cruz, no Centro: musculação, funcional e lutas" | **mantida, detalhe reduzido**: a rua e o Centro conferem (`under_construction: false`); o número diverge na própria página (155 e 771) e as modalidades não foram conferidas → "na Rua Dr. Severino Cruz, no Centro" | selfitacademias.com.br/academias/paraiba/campina-grande/campina-grande |
| Bluefit Campina Grande — "unidade da rede na cidade" | **mantida com detalhe**: Rua Miguel Couto, 227, Loja 34, Centro, na página oficial; a página tem o botão de "inauguração" em todo o site (ligado por API que o ambiente bloqueia), então a abertura foi confirmada pela página de parceiro ativo do Wellhub, no mesmo endereço | bluefit.com.br/academia/campina-grande + Wellhub |

Saldo da leva: 7 entradas → 7 mantidas, 6 detalhes corrigidos, nenhuma removida. 56 cidades seguem na fila.

Parte A do dia: **Japeri/RJ** com 4 (Wellhub e TotalPass concordando): Academia Mega Fit (Estrada Santo Antônio, Engenheiro Pedreira), Academia Boa Forma (Rua L, Chacrinha), Centro de Aptidão Física (Rua José Palatnik — o bairro diverge entre Vila Japeri e Nova Belém, entra sem bairro) e Academia Primefit (Estrada Ary Schiavo — bairro diverge, entra sem bairro). Recusadas por fonte única (só Wellhub): Extreme Fit, Groppo Fitness, Domênica, Grupo Leal Gym, Kratos Performance. Smart Fit não tem unidade em Japeri (as mais próximas são de Queimados). **Barra do Piraí/RJ** com 2: Infinity Fit Academia (Rua Aureliano Garcia, Centro — número 202 no Wellhub e 196 no TotalPass, entra sem número) e Studio Nem Pedroza (Rua Paulo de Frontin, 305, Centro). Recusadas: Fênix Academia, Arena Fitness e Arena Royal (só Wellhub); Academia Firjan SESI (só TotalPass; site da Firjan não abre aqui). Smart Fit não tem unidade na cidade (as mais próximas são de Volta Redonda e Barra Mansa).

### 08/12/2026 — leva 60 (rotina, Parte B: Betim e Lorena)

**Lorena/SP** — página mudou; **3 entradas removidas, 0 mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Academias locais — "musculação e funcional no Centro e bairros" | **removida**: não é academia com nome | — |
| Orla do Rio Paraíba do Sul — "percurso plano tradicional de caminhada e corrida" | **removida**: não é academia (espaço público; a lista é de academias) | — |
| Centros esportivos de bairro — "estrutura pública para treino orientado" | **removida**: não é academia com nome | — |

Lorena fica com 0 entradas (`academiasProximas: []`, verificada em 08/12): completar com academias conferidas é tarefa à parte. Texto corrido sem menção a academia com nome (nada a ajustar).

**Betim/MG** — página mudou; **1 entrada mantida (detalhe corrigido), 4 removidas**, texto corrido corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Betim Shopping — "unidade da rede dentro do shopping" | **mantida com detalhe corrigido**: Avenida Edméia Mattos Lazzarotti, 1655, Angola, aberta → "no Betim Shopping, na Av. Edméia Mattos Lazzarotti, no bairro Angola" | smartfit.com.br/academias/betim-shopping (e TotalPass, mesmo endereço) |
| Pratique Fitness São Caetano — "na Av. Tapajós: maior rede da RMBH" | **removida**: nenhuma fonte acha essa unidade (o Wellhub lista 5 Pratique em Betim, nenhuma São Caetano); "maior rede da RMBH" sem fonte | wellhub.com/pt-br/search/mg/betim/ |
| Pratique Fitness Chácaras — "na Av. Bandeirantes" | **removida**: só o Wellhub ("Pratique Chácara Betim", Av. Bandeirantes, 275); a Pratique não está no TotalPass e o site oficial (pratiquefitness.com.br) dá 403 no ambiente — fonte única | Wellhub |
| Pratique Fitness Decamão — "na Av. Edmeia Matos Lazzarotti" | **removida**: só o Wellhub, e com outro endereço (R. Duque de Caxias, 495, Decamão) — o detalhe publicado era o da avenida do shopping | Wellhub |
| Pratique Fitness Senhora das Graças — "na Rua do Acre" | **removida**: só o Wellhub (R. do Acre, 680), fonte única | Wellhub |

Texto corrido: "a Smart Fit (Betim Shopping e bairro Angola)" contava a mesma unidade duas vezes — a lista oficial de Betim tem uma só, no Betim Shopping, que fica no Angola → "a Smart Fit (no Betim Shopping, bairro Angola)". **Para voltar com a Pratique** (5 unidades no Wellhub: Centro, Chácara, Decamão, Jardim Alterosa, Senhora das Graças), basta abrir a página oficial da rede: liberar pratiquefitness.com.br no ambiente ou um print do Renato.

Saldo da leva: 8 entradas → 1 mantida (detalhe corrigido), 7 removidas, 1 texto corrido corrigido. 54 cidades seguem na fila.

### 09/12/2026 — leva 61 (rotina, Parte B: São João de Meriti e Vargem Grande Paulista)

**São João de Meriti/RJ** — página mudou; **2 mantidas (1 detalhe corrigido, 1 detalhe completado), 1 removida**, texto corrido corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Vilar dos Teles — "na Av. Automóvel Clube" | **mantida**, detalhe completado: Av. Automóvel Clube, 2487, Vilar dos Teles, aberta → "na Av. Automóvel Clube, em Vilar dos Teles" | smartfit.com.br/academias/vilar-dos-teles |
| Smart Fit Shopping Grande Rio — "na Rua Maria Soares Sendas, no Parque Barreto" | **mantida com detalhe corrigido**: a página oficial dá Rua Maria Soares Sendas, 111, **Venda Velha** → "na Rua Maria Soares Sendas, em Venda Velha" | smartfit.com.br/academias/shopping-grande-rio |
| Life Fit São João de Meriti — "rede fluminense com duas unidades na cidade" | **removida**: só o Wellhub (Lifefit Centro e Lifefit Slim, ambas no Centro); sem TotalPass, e os sites da rede (lifefit.com.br) não abrem no ambiente — fonte única | wellhub.com/pt-br/search/rj/sao-joao-de-meriti/ |

Texto corrido: "boa presença de redes, boxes de crossfit" (mercado), "redes consolidadas e boxes de crossfit em vários bairros" (academias e destaques) não tinham fonte → reescritos com as duas Smart Fit oficiais. **Para voltar com a Lifefit:** abrir o site da rede (liberar no ambiente ou print).

**Vargem Grande Paulista/SP** — página mudou; **3 mantidas (2 detalhes corrigidos, 1 nome atualizado), 1 removida**, texto corrido corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Academia Gaviões 24h — "unidades no Centro, com musculação 24 horas" | **mantida só com o nome**: há uma unidade só, no Jardim Helena Maria (R. Serra da Mantiqueira), e o endereço tem fonte única; o blog do TotalPass cita a unidade Vargem Grande sem endereço | Wellhub; totalpass.com/br/blog/?p=13975 |
| Skyfit — "rede de baixo custo com unidade na cidade" | **mantida com detalhe corrigido**: R. José Manoel de Almeida, 791, Jardim Europa, nas duas fontes → "na Rua José Manuel de Almeida, no Jardim Europa" ("baixo custo" sem fonte, saiu) | Wellhub + totalpass.com/br/academias/skyfit-academia-vargem-grande-paulista/ |
| Academia PHI — "estrutura ampla, com musculação, pilates e natação" | **removida**: não aparece no Wellhub, no TotalPass nem em outra fonte | — |
| CrossFit Saúde — "box com unidade em Vargem Grande Paulista" | **mantida com nome atualizado**: o mesmo negócio (o endereço do TotalPass ainda é `crossfit-saude-vgp`) hoje se chama Saúde Training Club VGP, na Rod. Bunjiro Nakao, Jardim Margarida, nas duas fontes | Wellhub + totalpass.com/br/academias/crossfit-saude-vgp/ |

Texto corrido: "opções com musculação 24 horas e boxes de treino funcional" → "academias de rede, como Gaviões e Skyfit, e um centro de treinamento funcional".

Saldo da leva: 7 entradas → 5 mantidas (3 detalhes corrigidos, 1 completado, 1 nome atualizado), 2 removidas, 2 textos corridos corrigidos. 52 cidades seguem na fila.

Parte A do dia: **Cosmópolis/SP** com 5 (Wellhub e TotalPass concordando): Academia Physius (R. Dr. Moacir do Amaral, Vila Nova), King Academy (Av. Nelson Alves Aranha, Parque Residencial das Andorinhas), Atlantis Centro de Treinamento (Av. da Saudade, Jardim Chico Mendes), Skyfit Academia Cosmópolis (Rua Santa Gertrudes — bairro diverge, entra sem bairro) e Queens Academia Feminina (R. André Madsen — bairro diverge, entra sem bairro). Recusadas: FX1 Training (o TotalPass a põe em Paulínia), Panobianco Cosmópolis e Rosamélia (só Wellhub; a Panobianco é exclusiva do Wellhub e o site da rede não abre aqui), Triax Gym, Aquarius, EstaçãoFit, Stética e CrossFit Cosmópolis (só Wellhub), Power Life e Bioplay (ficam em Americana). **Jaguariúna/SP** com 7: Oxfit (R. Thomaz Jasso, Jardim Dona Irma), Skyfit (R. Thomaz Jasso — bairro diverge, entra sem bairro), BLKOUT Gym (Praça Emílio Marconato, Chácara Primavera), Hossri Action (R. Itapema, Nova Jaguariúna), UnionX Force (R. Bruna Laurita Masotti de Almeida, Parque Florianópolis), Companhia do Corpo (R. Francisco Bodini Neto, Vila Jorge Zambom) e Tribos Gym (Av. Antônio Pinto Catão — número só no TotalPass, entra só a rua). Recusadas: Panobianco Jaguariúna, A4studioGym, Physio Wellness e Studio Emílio Marconato (só Wellhub); Up Fit (TotalPass sem endereço). Smart Fit não tem unidade nas duas cidades (a mais próxima é a de Paulínia, página oficial).

### 10/12/2026 — leva 62 (rotina, Parte B: Campos dos Goytacazes e Altos)

**Campos dos Goytacazes/RJ** — tudo confirmado; página sem mudança visível (`atualizadoEm` mantido).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Campos dos Goytacazes — "na Rua Barão de Miracema, no Centro" | **mantida**: Rua Barão de Miracema, 287, Centro, aberta | smartfit.com.br/academias/campos-dos-goytacazes |

**Altos/PI** — página mudou; **3 entradas removidas, 0 mantidas**.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro — "musculação e funcional com horários de quem trabalha em Teresina" | **removida**: não é academia com nome | — |
| Praças e avenidas centrais — "o circuito de caminhada do fim de tarde" | **removida**: não é academia (espaço público; os parques já estão na página) | — |
| Quadras públicas dos bairros — "esporte comunitário e treino ao ar livre" | **removida**: não é academia com nome | — |

Altos fica com 0 entradas (`academiasProximas: []`, verificada em 10/12): completar com academias conferidas é tarefa à parte. Texto corrido sem menção a academia com nome (nada a ajustar).

Saldo da leva: 4 entradas → 1 mantida, 3 removidas (descrições genéricas). 50 cidades seguem na fila.

Parte A do dia: **Extrema/MG** com 5 (Wellhub e TotalPass com a mesma rua e número; bairro só no TotalPass, por isso entram sem bairro): Evoque Academia Extrema (Av. Vereador José Ferreira), Extrema Fitness (Av. Alcebíades Gilli), Academia Fit Strong House (R. Alexandre Bertolotti), CT Pro-Fit (R. João Mendes) e Espaço São Judas (R. São Judas Tadeu). O texto corrido citava Sport Academia, Academia R4 e Studio LF Fitness, que não passaram (só Wellhub ou não achadas) — reescrito com a lista conferida. Recusadas: Speed's Gym (endereços diferentes), CTProfit Morbidelli (endereço confuso no TotalPass), Arena Beach (bairro diverge; não é academia), Panobianco Extrema (só Wellhub; site da rede bloqueado), Sport Academia, G2 Fitness, CT Porto MT e Trinity (só Wellhub); estúdios de funcional, luta e dança ficaram fora por não serem academias. Smart Fit não tem unidade (a mais próxima é a de Bragança Paulista/SP, página oficial). **Buíque/PE** com 1: Ágil Fitness Buíque (Tancredo de Almeida Neves, 379, Centro — "rua" no Wellhub e "avenida" no TotalPass, entra sem o tipo). Smart Fit de Garanhuns em pré-venda (não conta); a aberta mais próxima é a de Caruaru.

### 11/12/2026 — leva 63 (rotina, Parte B: Sumaré e São José)

**Sumaré/SP** — página mudou; **1 mantida (detalhe ajustado), 1 removida**.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Sumaré — "na Praça da República, no Centro" | **removida**: a página oficial da rede para Sumaré (smartfit.com.br/academias/sumare) só lista unidades de cidades vizinhas (Paulínia, Hortolândia, Campinas, Americana, Santa Bárbara d'Oeste); o Wellhub também não tem Smart Fit em Sumaré | smartfit.com.br/academias/sumare; wellhub.com/pt-br/search/sp/sumare/ |
| Bluefit Sumaré — "na Praça Manoel de Vasconcelos, também no Centro" | **mantida**, detalhe ajustado ("também" saiu com a remoção da Smart Fit): página oficial da unidade (bluefit.com.br/unidade/sumare) e Wellhub ativo, com horário, na Praça Manoel de Vasconcelos, Centro (número 580 no site da rede e 568 no Wellhub — fica sem número) | bluefit.com.br/unidade/sumare; Wellhub |

Texto corrido sem menção às redes (nada a ajustar).

**São José/SC** — tudo confirmado; página sem mudança visível (`atualizadoEm` mantido).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Shopping Itaguaçu — "na Rua Gerôncio Thives, em Barreiros" | **mantida**: Rua Gerôncio Thives, 1079, Barreiros, São José/SC, aberta | smartfit.com.br/academias/shopping-itaguacu |

Saldo da leva: 3 entradas → 2 mantidas (1 detalhe ajustado), 1 removida. 48 cidades seguem na fila.

Parte A do dia: **Nova Venécia/ES** com 4 (Wellhub e TotalPass com o mesmo endereço, CEP 29830-000): Spartan Sports (R. Amazonas, Beira Rio), Status Fitness (Av. Vitória, Centro), T-Moov Estúdio de Treinamento Integrado (R. Alfa 2, São Cristóvão) e Iza Fitness Studio (Av. Belo Horizonte — bairro Centro no Wellhub e Filomena no TotalPass, entra sem bairro). Recusadas: Impactus Crosstraining (mesmo número, ruas e bairros diferentes nas duas fontes) e Binow Studio (só Wellhub). Smart Fit não tem unidade (a aberta mais próxima é a de Linhares, página oficial). **Simão Dias/SE**: nenhuma academia passou — as 4 do Wellhub na busca da cidade ficam em Paripiranga/BA, e nenhuma das 227 de SE no TotalPass é de Simão Dias; a cidade fica sem lista (`academiasVerificadasEm` registrado, página sem mudança visível). Smart Fit aberta mais próxima: CentroSul Lagarto.

### 13/12/2026 — leva 64 (rotina, Parte B: Paulista/PE e Parnamirim/RN)

**Paulista/PE**: a página mudou. **2 mantidas** (1 com nome e detalhe corrigidos).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Janga, "na Av. João Fonseca de Albuquerque, no Janga" | **mantida**. A página oficial dá Av. João Fonseca de Albuquerque, 1949, Janga, Paulista/PE, e a unidade está aberta. | smartfit.com.br/academias/paulista-pe (unidade `janga`) |
| Selfit Paulista, "no Paulista North Way Shopping, na PE-15" | **mantida, com o nome corrigido para "Selfit Northway"**. "Selfit Paulista" era ambíguo, porque a rede também tem a unidade Paulista Centro. O detalhe ficou "na Rodovia PE-15, no Centro": a página oficial dá Rodovia PE-15, km 16,5, Centro, e não cita shopping. | selfitacademias.com.br/academias/pernambuco/paulista/northway |

Não há menção às redes em texto corrido.

**Parnamirim/RN**: a página mudou. **4 mantidas** (3 detalhes corrigidos, 1 nome corrigido).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Parnamirim Centro, "na Av. Brigadeiro Everaldo Breves" | **mantida**. Av. Brigadeiro Everaldo Breves, 780, Centro, aberta. | smartfit.com.br/academias/parnamirim (`parnamirim-centro`) |
| Smart Fit Av. Ayrton Senna, "na Av. Ayrton Senna" | **mantida**, com o bairro acrescentado. Av. Ayrton Senna, 3700, Nova Parnamirim, aberta. | idem (`av-ayrton-senna`) |
| Smart Fit Cidade Atacadão Parnamirim, "junto ao Atacadão" | **mantida, detalhe corrigido**. "Atacadão" é outra rede, e a fonte só sustenta o endereço: Av. Doutor Mário Negócio, 601, Vale do Sol, aberta. | idem (`cidade-atacadao-parnamirim`) |
| Selfit Parnamirim, "na Nova Parnamirim" | **mantida, com o nome corrigido para "Selfit Nova Parnamirim"**. A rede tem três unidades nesse bairro (Nova Parnamirim, Nova Parnamirim II e Abel Cabral) e mais a Coophab. Ficou a unidade que leva o nome do bairro: R. Anibal Brandão, 334. | selfitacademias.com.br/academias/rio-grande-do-norte/parnamirim/nova-parnamirim (sitemap oficial) |

Não há menção às redes em texto corrido.

Saldo da leva: 6 entradas, todas mantidas. 4 foram corrigidas (2 nomes ambíguos e 2 detalhes) e nenhuma foi removida. 46 cidades seguem na fila.

Parte A do dia:

- **Torres/RS**, com 3. O critério foi o mesmo endereço no Wellhub e no TotalPass, com CEP 95560-000:
  - CrossFit Torres: R. Amazonas, 320.
  - Red Lion Cross Training: R. Joaquim Pôrto, 982.
  - Prime Fit Torres: Av. José Bonifácio, Centro. O número é 741 no Wellhub e 793 no TotalPass, então entra sem número.
- Recusadas em Torres:
  - Academia Kona: ruas diferentes nas duas fontes (Egídio Michaelsen × Kalil Sehbe).
  - Panobianco Torres: só aparece no Wellhub, e o site da rede não abriu a página da unidade (404).
  - Sublime Fitness: só aparece no TotalPass.
  - Kirra, Yep, Topfitness, Evolution e Saúde e Movimento: só aparecem no Wellhub.
  - A Smart Fit não tem unidade na cidade; as mais próximas abertas ficam em Novo Hamburgo e Gravataí.
- **Currais Novos/RN**, com 3. O critério foi o mesmo endereço no Wellhub e no TotalPass, com CEP 59380-000:
  - Noova Store Fitness: R. José Carlos Ferreira, 230, Manoel Salustino.
  - Cross Experience: R. Abílio Chacon, 349, JK.
  - Academia Top Gym: Av. Dr. Sílvio Bezerra de Melo. O número é 460 no Wellhub e 461 no TotalPass, então entra sem número.
- Recusadas em Currais Novos:
  - EmesFit: endereços diferentes (Av. Sílvio Bezerra de Melo, 190 × R. Tomaz Silveira, 52).
  - FORTFIT: só aparece no Wellhub.
  - A Smart Fit não tem unidade na cidade.

### 14/12/2026 — leva 65 (rotina, Parte B: Olinda e Suzano)

**Olinda/PE**: a página mudou. **3 mantidas**: 1 com nome corrigido e 2 com detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Patteo Olinda Shopping, "na Rua Carmelita Muniz de Araújo, em Casa Caiada" | **mantida**. O detalhe ganha o nome completo da rua: Rua Carmelita Soares Muniz de Araújo, 225, Casa Caiada. A unidade está aberta. | smartfit.com.br/academias/olinda (`patteo-olinda-shopping`) |
| Smart Fit Mix Mateus Peixinhos | **mantida com o nome corrigido para "Smart Fit Novo Atacarejo Peixinhos"**, que é o nome oficial da unidade. O endereço é o mesmo: Av. Presidente Kennedy, 3092, Santa Tereza. A unidade está aberta. | idem (`novo-atacarejo-peixinhos`) |
| Selfit Casa Caiada, "na Av. Carlos de Lima Cavalcante" | **mantida**. O detalhe passa a usar a grafia oficial, Av. Gov. Carlos de Lima Cavalcante. | selfitacademias.com.br/academias/pernambuco/olinda/casa-caiada (sitemap oficial) |

O texto corrido da página não menciona as redes.

**Suzano/SP**: a página mudou. **3 mantidas**, 1 com detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades no Suzano Shopping e no Docelar Supermercado" | **mantida**. A unidade `suzano` fica na R. Sete de Setembro, 555, e a página oficial a descreve como "Suzano Shopping / Em frente ao Poupatempo". A unidade `suzano-docelar-supermercado` fica na Av. Jaguari, 72. As duas estão abertas. | smartfit.com.br/academias/suzano-sp |
| Bluefit Suzano Centro, "na Rua José Correia Gonçalves, Vila São Jorge" | **mantida**. Endereço oficial: R. José Correia Gonçalves, 57, Vila São Jorge, CEP 08675-130. | bluefit.com.br/unidade/suzano-centro |
| Skyfit Suzano, "unidade da rede de baixo custo na cidade" | **mantida, com o detalhe corrigido para "na Av. Francisco Marengo"**. O trecho "de baixo custo" saiu porque nenhuma fonte o sustenta. Três fontes dão o mesmo número, 1925, e o mesmo CEP, 08696-665: a página oficial da rede (lida pelo resumo da busca, porque o site não abre aqui), o Wellhub e o TotalPass. O bairro diverge entre elas (Jardim Revista ou Dona Benta), por isso entra sem bairro. | skyfitacademia.com/unidade/suzano-sp; Wellhub; TotalPass |

O texto corrido fala em "unidades de rede de baixo custo no Centro e no Suzano Shopping". A frase é genérica, foi revista em 09/12 e não contradiz a lista, então ficou como estava.

Saldo da leva: 6 entradas, todas mantidas, sendo 1 com nome corrigido e 3 com detalhe corrigido. 44 cidades seguem na fila.

Parte A do dia:

- **Paranaíba/MS** ficou com 4 academias. Todas aparecem no Wellhub e no TotalPass com a mesma rua, CEP 79500-000:
  - Academia Boa Forma, na R. Comendador Garcia, 115, Centro. É a única com o número igual nas duas fontes.
  - Academia Corpo Livre, na R. Ana Gomes. As fontes dão 1260 e 1270 e bairros diferentes, então entra só a rua.
  - VitaCore, na Av. Major Francisco Faustino Dias, 440. O bairro diverge (Jardim América ou Centro), então entra só a rua.
  - Body Culture, na Av. Coronel Augusto Correia da Costa. O bairro diverge entre as fontes.
- **Recusada em Paranaíba:** Life Gym, que aparece só no Wellhub (listada duas vezes). Box Hangar 67, CT Xucrute, CTS Paranaíba e OM Studio Yoga também têm só uma fonte. A Smart Fit não tem unidade na cidade.
- **Bonito/MS** ficou sem lista. A Macro Fit do Wellhub e a MacroFit do TotalPass ficam em **Bonito/BA**, uma armadilha de UF. O Estúdio de Lutas Dragon Fight tem só o TotalPass. A Smart Fit aberta mais próxima fica em Campo Grande. A data de verificação foi registrada, e a página não tem mudança visível.

### 15/12/2026 — leva 66 (rotina, Parte B: Juazeiro do Norte e Caruaru)

**Juazeiro do Norte/CE**: as 2 entradas se confirmaram. A página não teve mudança visível e `atualizadoEm` foi mantido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Juazeiro do Norte, "na Av. Padre Cícero, no Triângulo" | **mantida**: Av. Padre Cícero, 2241, Triângulo, CE; unidade aberta | smartfit.com.br/academias/juazeiro-do-norte-ce |
| Selfit Juazeiro do Norte, "também na Av. Padre Cícero, no Antônio Vieira" | **mantida**: Av. Padre Cícero, 2470, Antônio Vieira, CEP 63022-010 | selfitacademias.com.br/academias/ceara/juazeiro-do-norte/juazeiro-do-norte |

**Caruaru/PE**: a página mudou. As 5 entradas foram mantidas: 1 com nome corrigido e 3 com detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Caruaru, "na Rua Adjar da Silva Casé, em Indianópolis" | **mantida**; unidade aberta | smartfit.com.br/academias/caruaru-pe |
| Smart Fit Shopping Difusora, "unidade da rede dentro do shopping" | **mantida**, com o detalhe trocado pelo endereço oficial: R. Padre Antônio Tomaz, 444, Maurício de Nassau; unidade aberta | idem |
| Selfit Maurício de Nassau, "na Av. Oswaldo Cruz" | **mantida**, com o nome corrigido para **"Selfit Caruaru"**, que é o nome oficial da unidade. Endereço: Av. Oswaldo Cruz, 217, Empresarial Maurício de Nassau Trade Center, CEP 55012-040 | selfitacademias.com.br/academias/pernambuco/caruaru/selfit-caruaru |
| Selfit Indianópolis, "na Av. José Rodrigues de Jesus" | **mantida**: nº 120, Indianópolis | selfitacademias.com.br/academias/pernambuco/caruaru/indianopolis |
| Skyfit Caruaru, "unidade da rede na cidade" | **mantida**, com o detalhe trocado pelo endereço: Av. Leão Dourado, 2599, Caiuca, CEP 55036-000, igual no Wellhub e no TotalPass | Wellhub; TotalPass |

O texto corrido fala em "grandes redes (Smart Fit, Skyfit)", e as duas estão confirmadas. A frase não contradiz a lista e ficou como estava.

Saldo da leva: 7 entradas, todas mantidas, com 1 nome e 3 detalhes corrigidos e nenhuma removida. 42 cidades seguem na fila.

Parte A do dia: **Tocantinópolis/TO** e **Itapaci/GO** ficaram sem lista.

- **Tocantinópolis/TO:** o Wellhub não tem nenhuma academia na cidade, e o TotalPass não trouxe nenhuma unidade de lá. O site da prefeitura só fala de um projeto de zumba, que não é academia. A Smart Fit aberta mais próxima fica em Imperatriz/MA.
- **Itapaci/GO:** o Wellhub lista ClubFitness Academia, CouthFit Itapaci e Furia Academia, mas o TotalPass não tem nenhuma unidade na cidade. Com uma fonte só, ninguém entrou.

Nas duas, a data de verificação foi registrada e a página não teve mudança visível.

### 16/12/2026 — leva 67 (rotina, Parte B: João Câmara e Juazeiro)

**João Câmara/RN**: a página mudou. Nenhuma das 2 entradas é nome de academia: ficam como descrição genérica, no padrão da leva 2. Uma delas teve o detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Calçadões e praças do Centro | genérica (espaço público), mantida como descrição | — |
| Academias locais, "musculação com bom custo-benefício no Centro" | genérica. **O detalhe foi corrigido**: "bom custo-benefício" saiu porque nenhuma fonte sustenta. Ficou "musculação e treino funcional no Centro", em linha com o texto do campo `academias` | — |

A cidade continua sem nenhuma academia com nome confirmado. Completar a lista é tarefa à parte, pela Parte A, se a cidade entrar nessa fila.

**Juazeiro/BA**: a página mudou. 1 entrada mantida, com o detalhe acrescentado.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Juazeiro (sem detalhe) | **mantida, com o endereço oficial acrescentado**: Av. Adolfo Viana, 62, Centro, Juazeiro/**BA**, CEP 48903-580. A unidade está aberta. Conferi a UF: Juazeiro do Norte/CE é outra unidade | smartfit.com.br/academias/juazeiro-ba |

Saldo da leva: 3 entradas. Juazeiro tem 1 mantida, com detalhe acrescentado. João Câmara tem 2 genéricas, 1 delas com detalhe corrigido. Nenhuma foi removida. Restam 40 cidades na fila.

Parte A do dia:

- **Hortolândia/SP** ficou com 1 academia: Smart Fit Hortolândia, na R. José Camilo de Camargo, 05, Loteamento Remanso Campineiro. A unidade está aberta e a fonte é a página oficial (smartfit.com.br/academias/hortolandia-sp). A Bluefit não tem página de unidade em Hortolândia (404).
- **Magé/RJ** ficou com 1 academia: Smart Fit Magé, na R. Doutor Siqueira, 110, Centro. A unidade está aberta e a fonte é a página oficial (smartfit.com.br/academias/mage-rj).
- As independentes das duas cidades ficam para outra checagem: hoje entrou só a página oficial.

### 17/12/2026 — leva 68 (rotina, Parte B: Não-Me-Toque e Macaé)

**Não-Me-Toque/RS**: as 2 entradas são genéricas (descrevem a oferta, não nomeiam academia) e ficam como descrição, no padrão da leva 2. A página não mudou e `atualizadoEm` foi mantido.

| entrada | resultado | fonte |
|---|---|---|
| Academias locais, "musculação e funcional no Centro" | genérica, mantida como descrição | — |
| Praças e avenidas centrais, "percursos tradicionais de caminhada" | genérica (espaço público), mantida como descrição | — |

Não-Me-Toque segue sem nenhuma academia com nome confirmado.

**Macaé/RJ**: a página mudou. A entrada foi mantida e ganhou detalhe.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Dom Atacadista Macaé (sem detalhe) | **mantida, com o endereço oficial acrescentado**: RJ-106, 2885, Barra de Macaé, Macaé/**RJ**, CEP 27961-214. A unidade está aberta. A UF foi conferida, porque Maceió/AL tem nome parecido | smartfit.com.br/academias/macae-rj |

Saldo da leva: 3 entradas. Nenhuma removida, 1 detalhe acrescentado e 2 genéricas. 38 cidades seguem na fila.

**5º dia seguido da Parte B sem remoção (levas 64 a 68).** A regra da rotina manda propor ao Renato subir para 3 cidades por dia. A proposta vai na resposta de 17/12.

Parte A do dia (fonte: página oficial da Smart Fit; as unidades estão abertas):

- **Jequié/BA**, 1 academia: Smart Fit Jequié, na Av. César Borges, 1270, São Judas Tadeu, CEP 45203-834.
- **Paranaguá/PR**, 1 academia: Smart Fit Paranaguá, na R. Desembargador Hugo Simas, 216, Centro Histórico, CEP 83203-250.
- As academias independentes das duas cidades ficam para outra checagem.

### 18/12/2026 — leva 69 (rotina, Parte B: Novo Hamburgo e Petrópolis)

**Novo Hamburgo/RS**: a página mudou. 2 entradas mantidas, ambas com detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Novo Hamburgo, "na Rua Primeiro de Março, no Centro" | **mantida, detalhe corrigido**. A fonte oficial diz *Avenida* Primeiro de Março, nº 555, Centro. A unidade está aberta | smartfit.com.br/academias/novo-hamburgo-rs |
| Smart Fit Stok Center Novo Hamburgo (sem detalhe) | **mantida, endereço acrescentado**: Av. Primeiro de Março, 5151, Liberdade. A unidade está aberta | idem |

**Petrópolis/RJ**: a página mudou. 2 entradas mantidas; uma delas teve nome e detalhe reduzidos ao que as fontes sustentam.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Petrópolis, "na Rua do Imperador, no Centro" | **mantida**. Endereço oficial: R. do Imperador, 1085, Centro. A unidade está aberta. A unidade Itamarati aparece como fechada (pré-venda) e não entra | smartfit.com.br/academias/petropolis-rj |
| Körper Pátio Petrópolis, "na Rua Marechal Deodoro, dentro do Pátio Petrópolis Shopping" | **mantida como "Körper", com detalhe reduzido**. A rede existe na cidade: o Wellhub lista 5 unidades, entre elas a Körper Centro, na R. Mal. Deodoro, 181. Mas "dentro do Pátio Petrópolis" não se sustenta: o calendário esportivo da prefeitura dá o Pátio no nº 153, e a Körper Centro só aparece no Wellhub. O detalhe ficou na unidade confirmada em duas fontes: Körper Itamarati, na R. Bernardo Proença (nº 156 no Wellhub, 154 no TotalPass, por isso sem número) | Wellhub; TotalPass (korper-academia) |

No texto corrido da página não há menção às redes.

Saldo da leva: 4 entradas → 4 mantidas, 3 com detalhe corrigido e 1 com o nome reduzido; nenhuma removida. 36 cidades seguem na fila.

Parte A do dia (fontes: páginas oficiais das redes):
- **Garanhuns/PE**, 1 academia: Selfit Garanhuns, na Av. Júlio Brasileiro, Heliópolis (selfitacademias.com.br, unidade `garanhuns`). Recusas:
  - Smart Fit Garanhuns: a página oficial marca a unidade como **não aberta**, e pré-venda não entra.
  - As cerca de 20 independentes do Wellhub ficam para outra checagem, porque precisam de segunda fonte.
- **Patos/PB**, 1 academia: Bluefit Patos, na R. Horácio Nóbrega, 199, Bela Vista (bluefit.com.br/unidade/patos). A Smart Fit não tem unidade na cidade.

### 19/12/2026 — leva 70 (rotina, Parte B: Governador Valadares e Imperatriz)

**Governador Valadares/MG**: a página mudou. 2 entradas mantidas; 1 com o detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit GV Shopping, "na Rua 7 de Setembro, no Centro" | **mantida**. Endereço oficial: R. Sete de Setembro, 3500, Centro. A unidade está aberta | smartfit.com.br/academias/gv-shopping |
| Smart Fit Esplanadinha, "no bairro Esplanadinha" | **mantida, detalhe corrigido**: o nome da unidade é Esplanadinha, mas o endereço oficial é R. Israel Pinheiro, 1128, bairro São Pedro. A unidade está aberta | smartfit.com.br/academias/esplanadinha |

**Imperatriz/MA**: a lista não mudou. 2 entradas mantidas; `atualizadoEm` não sobe.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Imperatriz, "no Imperial Shopping, na BR-010" | **mantida**. Endereço oficial: Rodovia BR-010, Jardim São Luís; a ficha da unidade cita o Imperial Shopping. A unidade está aberta | smartfit.com.br/academias/imperatriz |
| Smart Fit Centro Imperatriz, "no Centro" | **mantida**. Endereço oficial: R. Rui Barbosa, s/nº, Centro. A unidade está aberta | smartfit.com.br/academias/centro-imperatriz |

No texto corrido das duas páginas não há menção às unidades.

Saldo da leva: 4 entradas → 4 mantidas, 1 com detalhe corrigido; nenhuma removida. 34 cidades seguem na fila. Sétimo dia seguido sem remoção.

Parte A do dia:
- **Mairiporã/SP**, 3 academias. Nenhuma rede com página oficial na cidade (Smart Fit não tem unidade; a página da Panobianco não abre). Cada nome tem duas fontes independentes, Wellhub e TotalPass, com o mesmo endereço e a UF SP:
  - Happy Fit Academia, R. Ipiranga, 371, Centro (CEP 07600-252 nas duas).
  - 7K Fitness, Alameda Tibiriçá, 1133. O bairro diverge (Vila Ipanema × Centro), então entra só a rua.
  - Pro Fitness, R. Ari da Silva, 67. Os nomes variam ("Profitness Mairiporã" × "Academia Pro Fitness") e o bairro diverge (Terra Preta × Centro), então entra só a rua.
  - Recusas:
    - Panobianco Terra Preta: só o Wellhub, e o site oficial não abre.
    - Lonewar Gym, Academia Alpha, GT Fitness, Esquadrão F e demais: uma fonte só.
    - Casa Domina: é estúdio de pilates.
- **Cascavel/CE**, 0 academias (data de verificação gravada).
  - Engenharia do Corpo, R. Francisco Galdino de Souza, 2319, Centro: só o Wellhub. A busca devolveu as unidades homônimas de Cascavel/PR.
  - Arena Multisports: só o TotalPass, e é arena esportiva.
  - Fica para nova checagem quando houver segunda fonte.

### 20/12/2026 — leva 71 (rotina, Parte B: Cajamar e Guanambi)

**Cajamar/SP**: a página mudou. As 3 entradas foram mantidas, e 1 teve o detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "na Av. Tenente Marques, no bairro dos Ipês (Polvilho)" | **mantida**. Endereço oficial: Av. Tenente Marques, 5700, Ipês (Polvilho). A unidade está aberta | smartfit.com.br/academias/cajamar |
| Skyfit, "unidade da rede de baixo custo em Polvilho" | **mantida, detalhe corrigido**: as duas fontes dão o mesmo endereço, R. Waldemar Meira, 305, no Guaturinho, e nenhuma sustenta "em Polvilho" nem "baixo custo" | Wellhub + TotalPass |
| Power Live Academia, "na Av. Jordano Mendes, em Jordanésia" | **mantida**: as duas fontes dão Av. Jordano Mendes, 736, em Jordanésia | Wellhub + TotalPass |

**Guanambi/BA**: a página mudou. Nenhuma das 3 entradas é nome de academia, então ficam como descrição genérica, no padrão da leva 2. As 3 tiveram o detalhe reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Equipamentos do Parque da Cidade, "academia ao ar livre gratuita, junto à pista de caminhada" | genérica. **Reduzida** a "Parque da Cidade, espaço público para caminhada ao ar livre". A busca acha o parque (Av. Pref. José Neves Teixeira), mas nenhuma fonte descreve academia ao ar livre nem pista | — |
| Academias de bairro do Centro, "musculação e funcional com bom custo-benefício" | genérica. **Detalhe corrigido**: sai "bom custo-benefício", que nenhuma fonte sustenta | — |
| Estrutura do Estádio Municipal, "pista usada para corrida e treinos orientados" | genérica. **Reduzida** a "Estádio Municipal, estrutura esportiva municipal": nenhuma fonte fala de pista nem de treino orientado | — |

O texto corrido (`ondeTreinar`) repetia a academia ao ar livre e os "treinos de corrida" no estádio. Ajustei para não contradizer a lista. A cidade continua sem academia com nome confirmado; completar a lista é tarefa à parte.

Saldo da leva: 6 entradas. 3 mantidas em Cajamar, 1 delas com detalhe corrigido; 3 genéricas em Guanambi com detalhe reduzido. Nenhuma removida. Restam 32 cidades na fila. É o oitavo dia seguido sem remoção.

Parte A do dia:
- **Araranguá/SC**, 1 academia: Academia AD3, só com o bairro Urussanguinha. Fontes:
  - Wellhub: R. Isabel Flôres Hube, 123, Urussanguinha.
  - Site oficial da rede: o endereço da unidade, `academiaad3.com.br/unidade/ararangua-urussanguinha/`, apareceu na busca. A página não abre no ambiente (403), então não contornei.
  - Pela busca, o número da rua diverge entre fontes (123 × 154). Por isso entra só o bairro.
  - Recusas:
    - Panobianco Araranguá, Feat Up e Box Bravus: só o Wellhub.
    - AD3 Cidade Alta: só o Wellhub.
- **Benevides/PA**, 0 academias (data gravada).
  - Academia Body Health (Av. Visconde de Maracaju, 82): só o TotalPass.
  - Elite Box e LF Crosstraining: só o Wellhub, e são boxes de cross.

### 21/12/2026 — leva 72 (rotina, Parte B: Campo Bom e Pedro II)

**Campo Bom/RS**: a página mudou. As 3 entradas eram genéricas, sem nome de academia: 1 foi removida e 2 ficaram com o detalhe reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro e bairros, "musculação e funcional com horários de turno industrial" | genérica. **Detalhe corrigido** para "musculação e treino funcional no Centro e nos bairros": nenhuma fonte liga as academias ao turno da indústria | — |
| Ciclovia pioneira, "cerca de 21 km de malha para pedal, corrida e caminhada" | genérica. **Reduzida** a "Ciclovia de Campo Bom, malha usada para pedal, corrida e caminhada". Os 21 km e o pioneirismo de 1977 só apareceram num resumo de busca de uma reportagem de 2013 (IHU/Unisinos), que não abri | — |
| Parcão (Parque Arno Kunz), "área verde de referência integrada à ciclovia" | **removida**. Nenhuma fonte achada com o nome "Parque Municipal da Integração Arno Kunz" nem "Parcão" em Campo Bom. A busca só traz o Parcão de Novo Hamburgo, Canoas, Taquara e outros | — |

O Parcão também saiu do texto corrido da página, para não contradizer a lista: dos parques, da cultura esportiva, dos destaques, da conclusão e de duas FAQs. **Fica para a próxima revisão da cidade:** "primeira ciclovia da América Latina", "21 km" e "anel de 6 km" seguem em outros campos, sustentados só pela reportagem de 2013, e a reportagem fala em anel de 7,2 km. A cidade segue sem academia com nome confirmado.

**Pedro II/PI**: a página mudou. As 3 entradas são genéricas e ficaram com o detalhe reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro, "musculação e funcional no coração da cidade histórica" | genérica. **Detalhe corrigido** para "musculação e treino funcional no Centro" | — |
| Morro do Gritador, "subidas e mirante para treino de resistência" | mantido como "mirante na Serra dos Matões". O mirante aparece em roteiros de turismo, e o Desafio Serra dos Matões larga e chega ali | busca (vários roteiros) |
| Trilhas da Serra dos Matões, "treino outdoor com o clima ameno da altitude" | mantidas como "trilhas pela serra, para treino ao ar livre". Sai "clima ameno da altitude" da lista. O dado continua em outros campos e fica para a revisão da cidade | busca |

Saldo da leva: 6 entradas, todas genéricas. 5 mantidas com o detalhe reduzido e 1 removida (Parcão de Campo Bom, sem fonte). Restam 30 cidades na fila.

Parte A do dia (cada nome com duas fontes independentes, Wellhub e TotalPass, com o mesmo endereço e a UF conferida):
- **Campo Belo/MG**, 3 academias:
  - Biofit Academia, R. Cardosão, 115, Centro.
  - A+ Fit Academia, R. Artur Bernardes, 68. O bairro está em só uma das fontes, então entra só a rua.
  - Bio Tech Prime, R. Inconfidentes, 240. Idem.
  - Atenção à homônima: a "Bio Ritmo Campo Belo" que aparece no TotalPass é do bairro Campo Belo, em São Paulo, e não entrou.
  - Recusadas:
    - Espaço e Saúde Forlife: é espaço multimodal, e só uma fonte dá o número.
    - CBCrossfit, Arena Combate e as outras: só o Wellhub.
- **Artur Nogueira/SP**, 3 academias:
  - Skyfit Artur Nogueira, R. João Bombo, 348, Parque Industrial Itamaraty.
  - Corpo Informa, R. Francisco Cabrino, 598, Centro.
  - RN Sport, no Jardim Arrivabene (nº 1079). A grafia da rua diverge entre as fontes (José Bervint × José Bervinde), então entra só o bairro.
  - Recusadas:
    - Panobianco: só o Wellhub.
    - Treine Mais: o nome varia entre as fontes ("Academia Treine" × "Treine Mais"), e o Wellhub dá dois endereços.
    - Mar Fit: o endereço diverge entre as fontes.

### 22/12/2026 — leva 73 (rotina, Parte B: Taboão da Serra e Alegrete)

**Taboão da Serra/SP**: a página mudou. 1 entrada mantida, 1 removida e 1 genérica reduzida.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades no Shopping Taboão, no Largo do Taboão e no Taboão Outlet" | **mantida**. As 3 unidades estão no site oficial e abertas: Rod. Régis Bittencourt, 2643; Praça Nicola Vivilechio, 103; Av. Vida Nova, 28. A rede tem ainda uma quarta unidade, na Estrada Kizaemon Takeuti, que não foi acrescentada (Parte B não acrescenta) | smartfit.com.br/academias/taboao-da-serra-sp |
| Bluefit Taboão da Serra, "unidade da rede de baixo custo na cidade" | **removida**. Nenhuma unidade em Taboão da Serra no site da Bluefit (`/unidade/taboao-da-serra` dá 404) nem no Wellhub; a Bluefit mais próxima no Wellhub fica em São Paulo (Portal do Morumbi, Saúde) | bluefit.com.br, Wellhub |
| Academias ao ar livre municipais, "gratuitas, nos parques das Hortênsias, Francisco Rizzo e Linear Ponte Alta" | genérica, **detalhe reduzido** a "equipamentos gratuitos em parques da cidade". A imprensa local (Gazeta SP) mostra academia ao ar livre no Parque São Joaquim; nenhuma fonte achada para os três parques citados | busca |

O texto corrido (`ondeTreinar` e um destaque) dizia que os três parques têm pista e equipamentos de ginástica, e foi reduzido. O campo `parques` ainda descreve o Francisco Rizzo com academia: **fica para a revisão da cidade**.

**Alegrete/RS**: a página mudou. 1 entrada removida e 2 genéricas reduzidas.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro, "musculação e funcional com bom custo-benefício" | genérica. **Detalhe corrigido**: sai "bom custo-benefício" | — |
| Estrutura do Parque Nehyta Ramos, "espaço público para corrida e esportes de areia" | mantida como "Parque Nehyta Ramos, espaço público para caminhada e corrida". O parque aparece no Komoot e em legenda de foto; "esportes de areia" não tem fonte | busca |
| Orla do Ibirapuitã, "percurso plano e gratuito para caminhada e corrida" | **removida**. Nenhuma fonte achada para uma orla de caminhada no Rio Ibirapuitã; a busca só traz o bairro e a reserva biológica | busca |

A orla também saiu do texto, para não contradizer a lista: do campo `parques`, da cultura de corrida e do `ondeTreinar`. O "futebol de areia e vôlei" do Parque Nehyta Ramos continua no campo `parques`: **fica para a revisão da cidade**. Alegrete segue sem academia com nome confirmado.

Saldo da leva: 6 entradas. 1 mantida, 3 genéricas com o detalhe reduzido e 2 removidas (Bluefit Taboão e orla do Ibirapuitã, sem fonte). Restam 28 cidades na fila.

Parte A do dia:
- **Guaxupé/MG**, 3 academias. Cada uma tem duas fontes, Wellhub e TotalPass, com o mesmo endereço e UF MG.
  - Skyfit Guaxupé, Av. Conde Ribeiro do Valle, 825, Centro.
  - Guaxufitness Academia, R. Dona Delfina, 50. O bairro diverge (Parque Imigrantes × Angola), então entra só a rua.
  - Comunidade Fitness Wolf, R. Dr. Jeremias Zerbini, 120.
  - Recusas:
    - Panobianco, Academia Vip, Maximus e Olimpo's Gym: só o Wellhub.
    - "Pulsação Fitness": a busca a ligou a Guaxupé, mas a unidade é de Betim.
- **Marau/RS**, 1 academia: 26 Fit, na Av. Júlio Borella. O número diverge entre as fontes (Wellhub 1919, TotalPass 1903), assim como o bairro (Centro × São Cristóvão), então entra só a rua.
  - Recusas:
    - CT Gabriel Coelho 2: a página do TotalPass abre sem endereço.
    - Box Marau / Protein Box: o endereço é o mesmo (R. Gilda Fialho, 361), mas o nome muda entre as fontes.
    - Baze e os estúdios de pilates: só o Wellhub.

### 23/12/2026 — leva 74 (rotina, Parte B: Itapevi e Mauá)

**Itapevi/SP**: a página mudou. 3 entradas mantidas; as 3 tiveram o detalhe corrigido ou reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades no Centro e no Ita Shopping Vila Nova" | **mantida, detalhe corrigido**: o site oficial lista unidades abertas no Centro (R. Joaquim Nunes), na Cidade da Saúde (R. José Michelotti) e na Cohab. Nenhuma no "Ita Shopping Vila Nova". A Bella Cidade aparece sem marcação de aberta e não entrou | smartfit.com.br/academias/itapevi-sp |
| Academias ao ar livre, "gratuitas no Parque da Cidade (com espaço de crossfit), no Parque da Cohab e em bairros como Jardim Dona Elvira e Cidade da Saúde" | genérica, **reduzida** a "gratuitas no Parque da Cidade e no Parque da Cohab". Um requerimento da Câmara de Itapevi (2026) trata dos aparelhos das academias ao ar livre desses dois parques. Nenhuma fonte para o crossfit nem para os bairros | siave.camaraitapevi.sp.gov.br |
| Ginásio de Esportes João Salvarani, "equipamento público com aulas e modalidades de quadra" | **mantido, detalhe reduzido** a "equipamento esportivo municipal". Um documento da Câmara o lista entre os grandes equipamentos esportivos da cidade; as aulas não têm fonte | siave.camaraitapevi.sp.gov.br |

O texto corrido (`academias` e uma FAQ) também perdeu os bairros e o crossfit. O campo `parques` ainda cita o espaço de crossfit do Parque da Cidade: **fica para a revisão da cidade**.

**Mauá/SP**: a página mudou. 3 entradas mantidas; 2 tiveram o detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades no Centro (Av. Gov. Mário Covas Jr.) e na Av. Barão de Mauá" | **mantida**: as duas unidades estão abertas no site oficial (Av. Gov. Mário Covas Júnior, 287; Av. Barão de Mauá, 2975) | smartfit.com.br/academias/maua-sp |
| Do Is Fit, "rede local com unidade no Jardim Zaíra" | **mantida, detalhe corrigido** para "na Av. Presidente Castelo Branco, no Jardim Zaíra". As duas fontes dão o nº 1589; "rede local" só se apoia no Wellhub | Wellhub + TotalPass |
| CMECs e academias ao ar livre municipais, "gratuitos, distribuídos pelos bairros" | genérica, **reduzida** a "equipamentos públicos gratuitos". A imprensa regional (ABCdoABC) noticia CMEC e academias ao ar livre na cidade; "distribuídos pelos bairros" não tem fonte | busca |

Saldo da leva: 6 entradas. 6 mantidas, 5 com o detalhe corrigido ou reduzido, nenhuma removida. Restam 26 cidades na fila.

Parte A do dia:
- **Uruaçu/GO**, 2 academias. As duas aparecem no Wellhub e no TotalPass com o mesmo endereço e UF GO:
  - World Academia, R. 200, Setor Sul.
  - Studio Personal Dias Castro, Av. Tocantins, Centro.
  - Recusas:
    - Academia Power, Top Fitness, Impacto e Alto Giro: só o Wellhub, e a Power e a Top Fitness aparecem lá com dois endereços cada.
- **Conde/PB**, 0 academias (data gravada).
  - Força e Forma e L & L Aquafit: só o Wellhub, sem rua.
  - Império Gym e Olympia Gym ficam na "Avenida Conde", em Santa Rita/PB, e não em Conde.

### 24/12/2026 — leva 75 (rotina, Parte B: José de Freitas e São José de Ribamar)

**José de Freitas/PI**: a página mudou. As 3 entradas são genéricas; todas ficaram, com o detalhe reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro, "musculação e funcional com horários de quem trabalha em Teresina" | genérica. **Detalhe corrigido** para "musculação e treino funcional no Centro" | — |
| Praças centrais, "o circuito de caminhada do fim de tarde" | genérica. **Reduzida** a "espaço público para caminhada" | — |
| Entorno dos açudes, "caminhada e treino ao ar livre nos horários frescos" | **reduzida** a "Açudes do município, espelhos-d’água como o Açude Pitombeira". O perfil municipal do IBGE cita o Açude Pitombeira, no Riacho Contendas; nenhuma fonte fala de caminhada no entorno | biblioteca.ibge.gov.br |

**Fica para a revisão da cidade:** o campo `parques` e uma FAQ ainda tratam os açudes como cenário de caminhada e corrida. Isso não contradiz a lista, mas não tem fonte.

**São José de Ribamar/MA**: a página mudou. 2 mantidas com o detalhe corrigido, 1 removida.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Maiobão, "no Maiobão" | **mantida, detalhe corrigido**. O nome da unidade é Maiobão, mas o endereço oficial é Estrada de Ribamar (MA-201), no Kiola, em São José de Ribamar; o bairro Maiobão fica em Paço do Lumiar. A unidade está aberta | smartfit.com.br/academias/maiobao |
| Selfit Ribamar Moropóia, "na Av. Clodomir Cardoso" | **mantida como "Selfit Ribamar", detalhe corrigido**: a unidade oficial \"Ribamar\" fica na MA-201, 2024, em Moropóia, e não na Av. Clodomir Cardoso | selfitacademias.com.br, unidade `ribamar` |
| Selfit Vila Sarney Filho, "na Estrada de Ribamar" | **removida**. A Selfit não tem unidade com esse nome; as três da cidade no site oficial são Ribamar, Pátio Norte e Saramanta. A Saramanta fica na Estrada de Ribamar, mas não foi acrescentada, porque a Parte B não acrescenta | selfitacademias.com.br (sitemap) |

O texto corrido falava em \"Smart Fit no Maiobão\" e passou a \"Smart Fit Maiobão\" (o nome da unidade), com a Selfit citada junto.

Saldo da leva: 6 entradas. 5 mantidas, todas com o detalhe corrigido ou reduzido, e 1 removida (a Selfit Vila Sarney Filho, unidade que não existe). Restam 24 cidades na fila.

Parte A do dia (Wellhub + TotalPass, mesmo endereço, UF conferida):
- **Balneário Piçarras/SC**, 1 academia: Thom Academia, na R. Itajaí, 162, Centro. Recusas:
  - Academia Esparta e República Fight: só o Wellhub.
  - Estúdios de pilates e fisioterapia: não são academia.
- **Canarana/MT**, 1 academia: Academia Bio Ritmo, na Av. Mato Grosso, 96, Centro. É academia local e não tem relação com a rede paulista de mesmo nome. Recusas:
  - FlexFit e Studio NB Dance: só o Wellhub.

### 25/12/2026 — leva 76 (rotina, Parte B: Crateús e Embu das Artes)

**Crateús/CE**: a página mudou. 1 entrada genérica mantida e 1 removida.

| entrada | resultado | fonte |
|---|---|---|
| Academias locais, "musculação e funcional no Centro" | genérica, mantida | — |
| Açudes Realejo e Carnaubal, "percursos tradicionais de caminhada e corrida" | **removida**. O Açude Realejo existe: é barragem do DNOCS de 1980, no distrito de Realejo, zona rural, citada em boletins do DNOCS e no Diário do Nordeste. Nenhuma fonte o liga a caminhada ou corrida. O Carnaubal não apareceu em fonte nenhuma | busca (DNOCS, Diário do Nordeste) |

Os açudes saíram também do texto corrido como lugar de treino: da cultura esportiva, do campo `academias`, de um destaque e de duas FAQs. O campo `parques` ainda descreve os dois açudes: **fica para a revisão da cidade**. Crateús fica com 1 entrada, genérica, e sem nenhuma academia com nome confirmado.

**Embu das Artes/SP**: a página mudou. 3 entradas mantidas; 2 tiveram o detalhe corrigido ou reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades na Av. Rotary e na Av. João Paulo II" | **mantida**: as duas unidades estão abertas no site oficial (Av. Rotary, 3245; Av. João Paulo II, 1431). A rede tem mais duas na cidade, que não foram acrescentadas | smartfit.com.br/academias/embu-das-artes-sp |
| Skyfit, "unidade da rede de baixo custo na cidade" | **mantida, detalhe corrigido** para "na Rua Augusto de Almeida Batista, nas Chácaras São Marcos" (nº 336, o mesmo nas duas fontes); "baixo custo" não tem fonte | Wellhub + TotalPass |
| Academia ao ar livre do Parque Francisco Rizzo, "gratuita, junto à pista de caminhada e corrida do principal parque da cidade" | **mantida, detalhe reduzido** a "gratuita, junto à pista de caminhada do parque". Dois guias de turismo citam pista de cooper e academia de ginástica ao ar livre no parque (R. Alberto Giosa, Centro de Embu); "principal parque" não tem fonte | busca (Buser, São Paulo Secreto) |

**Achado para outra página:** o Parque Francisco Rizzo fica em **Embu das Artes**, mas a página de **Taboão da Serra** o lista entre os parques dela (campo `parques`, `ondeTreinar` e destaques). Na leva 73 (22/12) só reduzi o detalhe da lista. A correção do texto de Taboão fica anotada para a revisão daquela cidade.

Saldo da leva: 5 entradas. 4 mantidas (2 com o detalhe corrigido ou reduzido) e 1 removida (os açudes de Crateús, sem fonte de uso para treino). Restam 22 cidades na fila.

Parte A do dia:
- **Barra Mansa/RJ**, 2 academias:
  - Smart Fit Barra Mansa, na Av. Joaquim Leite, 640, Centro. Fonte: página oficial; a unidade está aberta.
  - Academia Best Training, na Av. Argemiro de Paula Coutinho, 880, Centro. Fonte: Wellhub + TotalPass, com o mesmo endereço.
  - Recusas: o CT Pro Fit tem endereços diferentes em cada fonte (R. São João, 26 × R. São Pedro, 510). As outras só aparecem no Wellhub.
- **Guabiruba/SC**, 0 academias (data gravada):
  - GM Academia: só aparece no regulamento de uma corrida de 2020.
  - JL Academia: só aparece no Wellhub, sem endereço conferido.

### 26/12/2026 — leva 77 (rotina, Parte B: Ferraz de Vasconcelos e Jaraguá)

**Ferraz de Vasconcelos/SP** — 2 mantidas, 1 removida.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades Avenida Brasil, Cidade Kemel e Estação Gianetti" | **mantida**: as três unidades abertas no site oficial (Av. Brasil, 62, Vila Corrêa; Av. Tancredo Neves, 3105, Jardim Alice; Av. Gov. Jânio Quadros, 552, Parque Dourado) | smartfit.com.br/academias/ferraz-de-vasconcelos-sp |
| Allp Fit, "na Avenida Brasil, Vila Romanópolis" | **removida**: só o Wellhub (Av. Brasil, 1800, Vila Romanópolis); TotalPass não lista e o site da rede é bloqueado no ambiente (não contornado). Fonte única | Wellhub |
| Academias de bairro (genérica) | mantida | — |

**Jaraguá/GO** — 3 mantidas, 2 com detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro (genérica) | mantida | — |
| Serra de Jaraguá, "trilhas e subidas do parque ecológico" | **mantida, detalhe corrigido** para "trilhas do Parque Estadual da Serra de Jaraguá, de entrada livre": é parque estadual (não "ecológico"), com trilhas e visitação sem cobrança | goias.gov.br/parquesdegoias (PESJ) |
| Praças do centro histórico, "caminhada e estrutura pública" | **mantida, detalhe reduzido** a "caminhada entre as igrejas do período colonial"; "estrutura pública de exercício" sem fonte, tirada também do campo `parques` | goias.gov.br/turismo/jaragua |

Saldo da leva: 6 entradas — 5 mantidas (2 com detalhe corrigido), 1 removida (Allp Fit, fonte única). Fila: 20 cidades.

Parte A do dia:
- **São Mateus/ES**, 4 academias, cada uma com Wellhub + TotalPass no mesmo endereço:
  - Academia Corpo e Mente (R. Dr. Arlindo Sodré, 713, Centro);
  - Academia Boa Forma (R. Cel. Mateus Cunha, Sernamby);
  - Academia Movimentação Plus (Rod. Othovarino Duarte Santos, 162, Carapina);
  - Academia Titan Fit (Av. Oceano Atlântico, 702, Guriri Sul).
  - Sem Smart Fit na cidade.
- **Guaratinguetá/SP**, 2 academias:
  - Smart Fit Buriti Shopping (página oficial, aberta: Av. JK, 351, Campo do Galvão);
  - Academia Biofisic, 2 unidades com Wellhub + TotalPass no mesmo endereço (R. Prof. Silvio José Marcondes Coelho, 3, Chácaras Selles; Av. Claudio Vilela Santos, 36, Portal das Colinas).
  - Os outros candidatos só tinham uma fonte nesta rodada.

### 27/12/2026 — leva 78 (rotina, Parte B: São Caitano e Presidente Dutra)

**São Caitano/PE** — 2 entradas genéricas mantidas, 1 detalhe reduzido.

| entrada | resultado | fonte |
|---|---|---|
| Academias locais, "musculação no Centro" | mantida (genérica) | — |
| Percursos do agreste, "estradas e ladeiras da serra" | **detalhe reduzido** a "estradas e ladeiras": "da serra" sem fonte | — |

**Presidente Dutra/MA** — 3 entradas genéricas, todas mantidas sem mudança (nenhum nome de negócio a conferir).

Saldo da leva: 5 entradas mantidas, 0 removida, 1 detalhe reduzido. As duas cidades seguem só com entradas genéricas; completar com academias de nome confirmado vira tarefa à parte. Fila: 18 cidades.

Parte A do dia:
- **Várzea Paulista/SP**, 3 academias, cada uma com Wellhub + TotalPass:
  - Academia CGE (Av. Fernão Dias Paes Leme, 1345). As fontes divergem no bairro (Jardim Maria de Fátima × Centro), por isso entra só a avenida.
  - JM Vida Ativa Academia (Av. Pacaembu, 2500, Jardim Paulista).
  - Academia WA Sports, no Shopping Araguaia (Av. Duque de Caxias, 2225). Na TotalPass o nome é "WA 4 Shopping Alegria".
  - Recusadas por terem uma fonte só (Wellhub): Academia RS, Buiu Rodrigues, Force Fit, StartFit e Performa Fit.
  - Não há Smart Fit na cidade.
- **Santana/AP**, 1 academia: Smart Fit Santana, na Rodovia Duca Serra, 1500.
  - Fontes: página oficial, com a unidade aberta, e TotalPass com o mesmo endereço.
  - A página oficial traz "Alto Paraná, MT" na linha da cidade, mas o CEP é 68925-000, que é de Santana/AP; a TotalPass diz Santana/AP.
  - Recusada: Caveira Hardcore, que aparece no Wellhub e no Gympass, a mesma empresa e portanto uma fonte só, e ainda com dois endereços diferentes.

### 28/12/2026 — leva 79 (rotina, Parte B: Quixadá e Abaetetuba)

**Quixadá/CE** — 2 entradas genéricas mantidas, 2 detalhes reescritos.

| entrada | resultado | fonte |
|---|---|---|
| Academias locais, "musculação e funcional no Centro" | mantida (genérica); **detalhe ampliado** para "no Centro, no Alto São Francisco e no Jardim Monólitos": as academias listadas ficam nesses bairros, não só no Centro | Wellhub (busca CE/Quixadá) |
| Açude do Cedro, "cenário clássico para corrida e caminhada aos pés dos monólitos" | mantida; **detalhe reescrito** para "trilhas e caminhada entre os monólitos, saindo da Pedra da Faladeira" ("corrida" e "clássico" sem fonte) | O Povo (reportagem especial "Açude Cedro", nov/2026) e Diário do Nordeste ("Monólitos conferem um charme especial a Quixadá") |

O texto do `mercado` e de `academias` dizia "centro e bairros de maior renda": passou a citar os mesmos bairros.

**Abaetetuba/PA** — 1 entrada removida, 2 mantidas com detalhe reescrito.

| entrada | resultado | fonte |
|---|---|---|
| Academias ao ar livre das praças, "estrutura pública gratuita espalhada pela cidade" | **removida**: nenhuma fonte achada sobre equipamentos de ginástica em praças da cidade (a Usina da Paz prevista tem academia ao ar livre, mas sem local nem data de abertura) | — |
| Academias locais, "musculação no Centro e bairros" | mantida (genérica); **detalhe reescrito** para "nos bairros São Lourenço, Cristo Redentor e Aviação": nenhuma academia listada fica no Centro | Wellhub (busca PA/Abaetetuba) |
| Orla do Maratauíra, "calçadão ribeirinho para caminhada e corrida" | mantida; **detalhe reduzido** a "a beira do rio no Centro, para caminhada" ("calçadão" e "corrida" sem fonte) | dissertação da UFPA sobre a orla de Abaetetuba (repositório UFPA) |

Também saíram as menções a academias ao ar livre em `destaquesFitness`, no texto de `academias`, na FAQ de onde treinar e no parque "Praças e academias ao ar livre" (agora "Praças do Centro", sem a frase dos equipamentos); o `mercado` deixou de dizer "academias do Centro".

Saldo da leva: 4 entradas mantidas, 1 removida, 4 detalhes reescritos. As duas cidades seguem só com entradas genéricas; completar com academias de nome confirmado vira tarefa à parte. Fila: 16 cidades.

Parte A do dia:
- **Erechim/RS**, 3 academias, cada uma com Wellhub + TotalPass no mesmo endereço: 26 Fit (R. Andradas, 122, Centro), AIR Performance (Av. Amintas Maciel, 236, Centro) e Studio Move (R. Dr. Sidney Guerra, 54, José Bonifácio). Recusadas: TREMA Casa de Artes (endereços diferentes nas duas fontes) e as demais do Wellhub, que só tinham essa fonte. Barão de Cotegipe aparece na busca e é outra cidade.
- **Nova Serrana/MG**, 2 academias com Wellhub + TotalPass: Academia Fênix (Rua Antônio Ferreira do Amaral, Centro; número diverge, 149 × 139, então entra sem número) e Extrema Academia (R. Geraldo Pinto do Amaral, 877, Romeu Duarte). Recusadas: Mutação / Be Strong (mesmo endereço, mas nome e bairro diferentes nas fontes) e Skyfit Academia Serrana, que é de Serrana/SP.

### 29/12/2026 — leva 80 (rotina, Parte B: Belford Roxo e Jandira)

**Belford Roxo/RJ** — 2 entradas mantidas, 1 detalhe removido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Belford Roxo, "na Rua Alberto Rocha, no Centro" | mantida | página oficial (smartfit.com.br/academias/belford-roxo: Rua Alberto Rocha, 1130, Centro, CEP 26130-170) |
| Life Fit Belford Roxo, "unidade da rede fluminense na cidade" | mantida **só com o nome**: "rede fluminense" sem fonte; o endereço (Av. Florípes da Rocha, 333, Centro) só foi lido no Wellhub; a página da TotalPass confirma o nome na cidade, mas não traz o endereço no HTML; o site da rede está fora da rede do ambiente | Wellhub + TotalPass (nome) |

A Smart Fit Belford Roxo II (Av. Joaquim da Costa Lima, São Bernardo) aparece como pré-inauguração: não entra (e a Parte B não acrescenta).

**Jandira/SP** — 3 entradas mantidas, 1 detalhe corrigido.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades no Centro e no Jardim Ouro Verde" | mantida; **detalhe corrigido**: a unidade "Ouro Verde" fica no Jardim São Luiz (Rua Manoel Alves Garcia, 35); a do Centro, na Av. Carmine Gragnano, 20 | páginas oficiais (jandira-centro e jandira-ouro-verde) |
| Academia ao ar livre da Praça do Figueirão, "gratuita, dez estações, duas adaptadas" | mantida | Prefeitura de Jandira (notícia id 505: 10 aparelhos, 2 para cadeirantes) |
| Área de Lazer do Trabalhador, "polo esportivo público, com inscrições para as modalidades" | mantida | Prefeitura de Jandira (notícias 1176 e 1494: inscrições na Secretaria de Esporte, na Área de Lazer do Trabalhador, Via de Acesso João de Góes) |

Saldo da leva: 5 entradas mantidas, 0 removidas, 2 detalhes corrigidos. Fila: 14 cidades.

Parte A do dia:
- **Bacabal/MA**, 3 academias: Smart Fit Bacabal (Rua da Forquilha, 300, Centro: página oficial, aberta), Selfit Bacabal (BR-316, 77E, Centro: página oficial) e Skyfit Academia Bacabal (Wellhub "Rod. Cap. Pedro Teixeira, Centro" × TotalPass "BR 316 km 371, Centro": só o bairro bate, entra "no Centro"). Recusadas: Focus Academia (só TotalPass), Academia JP Fitness e Academia Popular (só Wellhub).
- **Lucas do Rio Verde/MT**, 4 academias: BlueFit (Av. Mato Grosso, 1636, Alvorada: página oficial), e com Wellhub + TotalPass no mesmo endereço Oficial Fit Academia (Rua Iraí, 212, Menino Deus), Olímpica Academia de Ginástica (Rua dos Tangarás, 2781, Parque das Emas II) e Academia Boa Forma (Av. Brasil, 1425, Veneza IV). Recusada: **Smart Fit Lucas do Rio Verde** (Av. Brasil, 885), em pré-inauguração na página oficial. As demais do Wellhub (estúdios, clínicas e academias só com essa fonte) ficaram de fora.
- Textos de `academias` ajustados nas duas: Bacabal cita as três redes; Lucas deixou de dizer "a oferta tende ao premium" (sem fonte) e cita a BlueFit e as academias de bairro.

### 30/12/2026 — leva 81 (rotina, Parte B: São Vicente e Caucaia)

**São Vicente/SP** — 3 entradas mantidas, nada alterado (sem mudança de `atualizadoEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit, "unidades na Av. Presidente Wilson (Itararé) e na Rua Frei Gaspar" | mantida | páginas oficiais (avenida-presidente-wilson: Av. Presidente Wilson, 1333, Itararé, CEP 11320-001; rua-frei-gaspar: Rua Frei Gaspar, 1677, Parque São Vicente). A rede tem ainda Roldão e Assaí na cidade; a Parte B não acrescenta |
| Academias de bairro, "boa cobertura no Centro e na área continental" | genérica — fica como descrição | — |
| Estrutura pública das orlas, "calçadões do Itararé e do Gonzaguinha, gratuitos" | genérica — fica como descrição | — |

**Caucaia/CE** — 3 entradas mantidas, 2 detalhes corrigidos.

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Iandê Shopping Caucaia, "na Av. Edson da Mota Correia, no Centro" | mantida | página oficial (Av. Edson da Mota Correia, 620, Centro, CEP 61600-040) |
| Bluefit Iandê Shopping, "no piso inferior do mesmo shopping" | mantida; **detalhe reduzido** a "no mesmo shopping": "piso inferior/subsolo" só numa fonte. A página da rede não lista unidades sem JavaScript; o site do shopping está fora da rede do ambiente | Tiendeo e cadastro do CNPJ 32.711.916/0001-46 (Diário Cidade), ambos Av. Edson da Mota Correia, 620 |
| Smart Fit Rotatória Estruturante, "na rodovia CE-085, na saída para o litoral" | mantida; **detalhe corrigido** para "na Rodovia Estruturante (CE-085), no Curicaca": "saída para o litoral" sem fonte | página oficial (Rod. Estruturante – CE 085, s/n, Curicaca, CEP 61601-605) |

A Smart Fit Jurema Caucaia (Av. Dom Almeida Lustosa, 1300) aparece em pré-inauguração: não entra.

Saldo da leva: 6 entradas mantidas, 0 removidas, 2 detalhes corrigidos. Fila: 12 cidades.

Parte A do dia:
- **Chapadinha/MA**, 1 academia: Academia Wellness (Av. Presidente Vargas, 397, Centro: Wellhub + TotalPass). Recusadas: Extreme Academia, Outset Academia e Ferreira Academia (só cadastro de CNPJ, sem prova de funcionamento) e Academia da Saúde (marcada como fechada).
- **Gaspar/SC**, 2 academias da rede UFit, ambas com Wellhub + TotalPass: UFit Gaspar Centro (Rua São Pedro, 89; o bairro diverge, Centro × Sete de Setembro, então entra só a rua) e UFit Gaspar Santa Terezinha (Av. Frei Godofredo, 689, Santa Terezinha). Recusadas: Orsi Academia (só Wellhub legível; o site da Página Amarela está fora da rede) e as demais do Wellhub (BluLive e Courtz Arena ficam no bairro Figueira, mas só com essa fonte). Smart Fit não tem unidade em Gaspar. O site da UFit e o portal de turismo da prefeitura não abriram (fora da rede / 403 do próprio site).
- Textos de `academias` ajustados nas duas para citar as academias da lista.

### 31/12/2026 — leva 82 (rotina, Parte B: Parauapebas e Petrolina)

**Parauapebas/PA** — 3 entradas → 1 mantida, 1 corrigida, 1 removida.

| entrada | resultado | fonte |
|---|---|---|
| Fit Mania Beira Rio, "na Av. Sônia Côrtes, no Beira Rio" | mantida | TotalPass (Av. Sonia Cortes, 02, Quadra 56, Beira Rio) + Wellhub "Fit Mania Beira Rio 2" (Av. Sônia Côrtes, 2, Quadra 56, Beira Rio) |
| Fit Mania Rua 10, "na Rua 10, na Cidade Nova" | **nome e detalhe corrigidos** para "Fit Mania União", "na Rua 10, no bairro União": as duas fontes põem a unidade no bairro União, não na Cidade Nova (número diverge: 282 × 592, fica sem número) | TotalPass "Fit Mania Academia União" + Wellhub "Fit Mania - União" |
| Fit Mania Cidade Jardim, "na Av. dos Ipês, no Cidade Jardim" | **removida**: só o Wellhub tem o nome, com endereço incoerente ("Apoena", CEP 65907-230, que é do Maranhão); nenhuma fonte cita a Av. dos Ipês; a TotalPass não tem a unidade; o site da rede está fora da rede do ambiente | — |

Cidade fica com 2 entradas.

**Petrolina/PE** — 3 entradas mantidas, nada alterado (sem mudança de `atualizadoEm`).

| entrada | resultado | fonte |
|---|---|---|
| Smart Fit Petrolina, "na Av. da Integração, na Vila Eduardo" | mantida | página oficial (Avenida da Integração, 550, Vila Eduardo) |
| Selfit Tancredo Neves, "na Av. Presidente Tancredo Neves, no Centro" | mantida | página oficial (selfitacademias.com.br/academias/pernambuco/petrolina/tancredo-neves: Av. Presidente Tancredo Neves, 1079, Centro) |
| Selfit Antônio Cassimiro, "na Av. Fernando Farias" | mantida | página oficial (Av. Fernando Farias, 380, Antonio Cassimiro) |

Saldo da leva: 4 mantidas, 1 removida, 1 detalhe corrigido. Fila: 10 cidades.

Parte A do dia:
- **Frutal/MG**, 3 academias, cada uma com Wellhub + TotalPass: SkyFit Academia Frutal (Av. Pres. Juscelino Kubitschek, Progresso; número diverge, 1161 × 1169, entra sem número), Akona Fit Cross Training (Av. Campos Sales, 1017, Alto da Boa Vista) e Cross Life Frutal (Av. Goiás, 1766; bairro "Nova" × "Nova Frutal", entra só a rua). Recusadas: Uai Fit (só Wellhub), Territorio Academia e Connection Trainning DR (só TotalPass), e o estúdio de dança e o de pilates (não são academia).
- **Canguçu/RS**, 0 academia: o Wellhub lista DC Fitness, Red Fit, Academia Bem Estar, Academia Fitness Center Canguçu e Box 95, mas nenhuma aparece numa segunda fonte (TotalPass sem unidade na cidade; busca aberta só trouxe diretórios de escola). Data registrada; a cidade sai da fila sem lista.

### 01/01/2027 — leva 83 (rotina, Parte B: Sapiranga e São Roque)

As duas cidades vieram da importação com entradas descritivas, não nomes de
academia. Critério dos casos anteriores: genérica fica como descrição, mas o
detalhe só fica se alguma fonte sustenta.

**Sapiranga/RS** — 3 entradas → 1 genérica reduzida, 1 corrigida, 1 removida.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro e bairros, "musculação e funcional com horários de turno industrial" | genérica; detalhe reduzido a "musculação e funcional" (o horário de turno não tem fonte) | — |
| Trilha do Morro Ferrabraz, "subida clássica para treino de resistência e trail" | **corrigida** para "Trilhas do Morro Ferrabraz", "usadas em prova de trail running (TRS Sapiranga)" | página da prova TRS Sapiranga no GoTrail (trilhas do morro, percursos de 8, 13 e 21 km) + ((o))eco (morro usado para voo livre) |
| Academias ao ar livre das praças, "estrutura pública gratuita no Centro" | **removida**: nenhuma fonte; a única menção achada foi uma proposta de campanha no TSE ("implantar academias ao ar livre"), que não prova que existam. Saíram também as duas menções no texto (parques e FAQ "onde treinar") | — |

Observação para a revisão da cidade (fora do escopo): a página diz 779 m para o
Ferrabraz; a ((o))eco fala em "até 634 metros". Conferir antes de mexer.

**São Roque/SP** — 3 entradas → 1 genérica reduzida, 2 detalhes corrigidos.

| entrada | resultado | fonte |
|---|---|---|
| Academias do Centro, "musculação e funcional para a rotina local" | genérica; detalhe reduzido a "musculação e funcional" | — |
| Estradas do Roteiro do Vinho, "percursos de pedal e corrida em meio à Mata Atlântica" | **detalhe corrigido**: "cerca de 10 km de estradas rurais, percorridas também de bicicleta" (corrida e Mata Atlântica sem fonte) | DCI (Roteiro do Vinho: Estrada do Vinho, Estrada dos Venâncios e Rod. Quintino de Lima, ~10 km, de carro, moto ou bicicleta) + Catraca Livre (Rota do Vinho) |
| Trilhas do Morro do Saboó, "caminhada e treino de subida com vista para a região" | **detalhe corrigido**: "caminhada com vista panorâmica" | Gazeta SP (parque municipal criado em 2022; pôr do sol) + Guia da Semana (ponto turístico de serra) |

Saldo da leva: 0 academias nomeadas (as duas cidades só tinham descrições);
1 removida, 3 detalhes corrigidos, 2 genéricas reduzidas. As duas cidades
seguem sem nenhuma academia com nome: completar vira tarefa à parte (Parte A).
Fila: 8 cidades.

Parte A do dia:
- **Barras/PI**, 0 academia: só o Wellhub tem uma (Academia Performance, R. Projetada Quarenta, Palestina); nenhuma segunda fonte (TotalPass sem unidade na cidade). Data registrada.
- **Juína/MT**, 0 academia: o Wellhub tem Academia Power Fit (Av. Nove de Maio, Módulo 01) e Power FiT M5 (Av. Londrina, Módulo 05), mais um estúdio de pilates e um espaço de saúde; nenhuma aparece numa segunda fonte (TotalPass sem unidade em Juína; a busca aberta só trouxe Power Fit de outras cidades de MT). Data registrada.

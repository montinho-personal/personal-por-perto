# Calculadora de proteína (`/ferramentas/calculadora-de-proteina/`)
## Parte 2 da pauta, 17/12/2026

- FAQ "Quanto de proteína por dia para 70 kg?": as faixas saem do próprio motor (`proteina()`), com o peso padrão de 70 kg. Origem: PAA da rotina mensal de visão de IA (16/12).
- FAQ "Como chegar a 100 g (ou 200 g) de proteína por dia?": dia de exemplo com cerca de 101 g. As porções e os gramas vêm de `src/lib/nutricao/alimentos.ts`, que tem a fonte TACO 4ª edição. Diz também a partir de que peso 200 g cabem na faixa de 1,6 a 2,2 g/kg (cerca de 91 kg).

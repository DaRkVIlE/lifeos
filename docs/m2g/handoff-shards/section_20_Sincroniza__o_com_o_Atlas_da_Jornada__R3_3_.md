## 20. Sincronização com o Atlas da Jornada (R3.3)

Esta seção incorpora o *GABE OS — Atlas da Jornada* (R3.3, 28/10/2026) como **camada narrativa e de conteúdo**, na posição 3,5 da precedência (seção 2), junto do Prólogo. O Atlas **cede** ao Kernel, à economia e às fases da doutrina em qualquer conflito (INV-30). Tudo \[H\]. Ele não cria fórmula, piso, métrica nem fase.

### 20.1 O que o Atlas traz e como entra no backlog

Nada abaixo é requisito antes da decisão correspondente (seção 20.3). Todo item é **opcional** e fica atrás da flag `m2g`.

| Item do Atlas | Tratamento | Onde entra | Restrições |
| --- | --- | --- | --- |
| Aba **Questlines** com 3 tipos de linha (Rotina Kairos, Questlines de Campo, Core Questlines) | Rótulo e filtro sobre dados existentes (Pisos, missões do Earthrealm, questlines) | E2.x (nova, Fase 2) | Rotina Kairos = Pisos: **sem XP** (INV-04). Sem coluna nova de XP |
| **Badge Money Rush** | Rótulo ligado por condição de caixa (Gate financeiro ativo e caixa abaixo da reserva). **Sem multiplicador de XP** | E6.5 (junto da Austeridade) | Não liga a Austeridade antes da loja (GATE-H3). Freio de 6 missões D ≥ 60% já existe (item 23) |
| **CQ-3 · Ofício do Operador de IA** | Terceira Core Questline: 7 escolas, 6 camadas, Gate de Honestidade e Dados | Epic 4 (nova story, depois de CQ-1 e CQ-2) | Segue 55 e 56; precisa de D-52. Dado de cliente e dado sensível **não** vão ao Companion (INV-12, INV-29) |
| **Boss Room** em quatro abas (Financeiro, Físico, Casa, Mental) | Visão sobre as mesmas fichas; só rótulo | E6.4 | Generais mentais **sem HP** (nunca eliminados) |
| **War Chest** e **Dívida Mensal Ativa** | Campos da ficha do Boss Real financeiro. A barra é depositado ÷ alvo, **sem regressão por atraso** (INV-24) | E6.4 e E6.9 | Valores e credores **locais**, fora do Companion e da exportação padrão (INV-12). Sem métrica nova de XP |
| **Season** e marcos com **Recompensa Prometida** | Janela de tempo com marcos de evidência. A recompensa é escolhida antes, uma por marco, sem RP | Após E3.2 (loja) | Previsível, sem aleatoriedade (INV-19). Sem trilha de XP e sem expiração (INV-24). Precisa de D-53 |
| **Agenda** no Command Center e **pop-ups** matinal e noturno | Janela de **disponibilidade**, nunca prazo | E1.12 ou E2.x | Registro tardio sem penalidade (INV-24, INV-11). Janelas em D-55 |
| **Afirmação dinâmica** e **Estado Dinâmico** | Chaves de texto por modo × hora (pacote narrativo). Estado = leitura de Clima + hora + atividade | E1.12 | **Sem fórmula e sem armazenamento novo.** Nenhum XP, D/U/F ou atributo muda por causa do estado |
| **Radar dos 4 pilares** | Leitura derivada de marcos, selos e Pisos | E3.x, junto do radar de atributos | **Sem cálculo novo** (INV-30, item 1.2). Só na Fase 3 |
| **Itens sensíveis ao Forno** (quarentena) | Regra de conteúdo do Arsenal: só Recompensa Planejada; 3 registros de perda de controle põem o item em quarentena | E3.2 | Respeita a regra de boss ativo (INV-05). **5 episódios em 14 dias é G3** (Kernel) |
| **SKYROS** | Nome narrativo do Companion (Bloco E, tom) e da camada cognitiva (Epic 7, Bloco F, só propostas) | Glossário 19.2 | Não é componente novo. Nunca fala pelo Kernel (INV-27) |

### 20.2 Colisões resolvidas na sincronia

| # | Ponto | Resolução |
| --- | --- | --- |
| N9 | Atlas (R3.2) ativava Earthrealm, Austeridade e Forja na Fase 1 | **Corrigido no R3.3.** Doutrina 52 e 86.2: nada de regiões, Austeridade ou Forja nas Fases 0–1. Gates reais ficam em papel (A.13) e como missões comuns com evidência. Austeridade só depois do GATE-H3 (seção 6) |
| N10 | RP de H0 e V0 (Atlas dava 5) | Padrão provisório da D-23 (`intrinsicRpMode = 'conservative'`): **0 RP** para atividade intrínseca não diária. A Alternativa B (`part12`) devolve 5 RP |
| N11 | Passeio de lazer a 3 RP por hora | Regra 26.2: **1 RP por 10 minutos**, ou seja, 6 por hora. O passeio gratuito é item sem custo da Austeridade (item 79) |
| N12 | Radar dos 4 pilares × proibição de métrica nova a partir da narrativa (1.2) | Só como leitura derivada, sem função nem tabela. Se exigir cálculo novo, vira decisão e passa pelo Teste dos 5 Pilares (E1.11) |
| N13 | Gate do chat com o SKYROS no Atlas omitia D-42, D-43 e E0.5 | **Corrigido no R3.3.** O GATE-H7 da seção 6 prevalece |
| N14 | Tarefas repetidas entre Ato 0 (sem XP) e Ato I (com XP) | Sem XP retroativo. A missão só credita XP se concluída na Fase 1 (item 52, Fase 0 sem XP) |
| N15 | Versão da doutrina citada como «6.0 + Adendo R2» (cabeçalho) e como «6.1.0 (R2)» (arquivo) | Mesma coisa: 6.0.0 (22/10) mais a revisão R2 (28/10) resulta em 6.1.0 (R2). **Atualização v1.6:** a revisão R3 (28/10, Parte 0.5) não mudou a numeração. Citar sempre **M2G-I 6.1.0 (R3)** |
| N16 | O cabeçalho da doutrina R2/R3 citava o LifeOS-Harness em «handoff, seção 20», mas a seção 20 trata do Atlas | **Corrigido na v1.6.** A nomenclatura LifeOS-App × LifeOS-Harness mora em **18.10**; a doutrina passa a citar 18.3, 18.7 e 18.10 |
| N17 | Prólogo descrito como «Proposta R3, não integrado» (v1.4 e v1.5) | **Corrigido na v1.6.** Parte 0.5 integrada à doutrina 6.1.0 (R3); o texto normativo foi reconstruído a partir deste handoff e do Atlas, e **vale o Prólogo original do usuário** se houver divergência |

### 20.3 Decisões novas (Atlas, numeração D-52 a D-63)

As decisões são do usuário. O handoff registra o impacto e o default provisório.

| ID | (no Atlas) | Decisão | Default provisório | Bloqueia |
| --- | --- | --- | --- | --- |
| D-52 | D-N1 | Aprovar a **CQ-3** (Ofício do Operador de IA) | Aprovada como proposta \[H\] | Epic 4, story da CQ-3 |
| D-53 | D-N2 | **Recompensa Prometida** (uma por marco, sem RP) | Uma por marco, custo zero sob Austeridade | Season e marcos |
| D-54 | D-N3 | Boss Room em **quatro abas** | Como descrito | E6.4 |
| D-55 | D-N4 | Janelas dos pop-ups | 07:00–11:00 e 22:00–00:00 | Agenda e pop-ups |
| D-56 | D-N5 | Itens sensíveis ao Forno e quarentena | Recompensa Planejada, sem resgate | E3.2 |
| D-57 | D-N6 | Meta de caixa da Season e **valor da reserva** | War Chest R$ 15 mil é o Gate; R$ 40 mil é meta de estica, **nunca Prova** | E6.4, E6.9 |
| D-58 | D-N7 | **Idioma-alvo** (Q-9) | A definir pelo usuário | Conteúdo |
| D-59 | D-N8 | Definição da **Santa Tríade** (*Galaxy Levelling.md* não veio) e do radar dos 4 pilares | 4 pilares provisórios, leitura derivada | Radar (E3.x) |
| D-60 | D-N9 | **D1 da Fase 0** | 29/10/2026 | Datas dos Atos |
| D-61 | D-N10 | Validação profissional do plano nutricional e de treino antes da carga | Recomendada no Gate de Avaliação (item 80.3) | E6.6 |
| D-62 | D-N11 | **SKYROS** como nome narrativo do Companion e da camada cognitiva | Como descrito em 20.1 | Glossário 19.2 |
| D-63 | D-N12 | Relação entre o **LifeOS-Harness** (`danielmiessler/LifeOS`, 18.10) e o **Harness Pessoal** (OQ3) e o **HERMES** do Atlas | Independentes: o LifeOS-Harness segue como referência de padrão e complemento opcional (D-42); o Harness Pessoal e o HERMES são Sombras Externas do Arquiteto (D-51). Nenhum é pré-requisito do outro | Epic 7 (E7.x), OQ3 |

**Continua aberta:** D-04 (valor-limite de compra), que bloqueia a loja e o Arsenal digital (E3.2 e E3.3).

### 20.4 Novas incógnitas para o Epic 0 (acrescentar a U1–U51)

| ID | Pergunta | Relaciona-se a |
| --- | --- | --- |
| U52 | O LifeOS tem **agenda ou calendário** dentro do painel, ou só páginas separadas? Dá para mostrar missões na ordem do relógio sem mexer no núcleo? | Agenda (20.1) |
| U53 | O LifeOS tem **pop-up ou notificação por janela de horário** (PWA)? Funciona offline? | Pop-ups, D-55 |
| U54 | Existe **aba ou estrutura de questlines/hábitos** que possa receber os 3 tipos de linha sem colidir com o nativo? | Aba Questlines, D-16 |
| U55 | Onde ficam **valores financeiros e comprovantes** (War Chest, dívidas)? Há risco de irem para sync ou para o Companion? | INV-12, INV-29, E0.5 |

### 20.5 Rastreio do Atlas

| Seção do Atlas | Onde ficou |
| --- | --- |
| 0, 1 (premissas, premissa, elenco, Inerte) | 19.1 a 19.2; INV-30 |
| 2 (Ficha, atributos, 4 pilares, estado dinâmico) | 8.7.1; 20.1 (radar e estado) |
| 3 e 4 (Atos e datas) | 19.5; seção 6 |
| 5 (Questlines, Money Rush, Q-1 a Q-9, CQ-3) | 20.1; Epic 4; Epic 6 |
| 6 (Skill Tree, Maestria) | Epic 3 e Epic 4; Maestria sem XP extra (INV-08, item 25) |
| 7 (Bestiário, Gates) | E2.3; E6.4; D-25 |
| 8 (Season, Treasury, Arsenal, War Chest) | 20.1; E3.2; E6.4; D-04, D-53, D-56, D-57 |
| 9 (Exército de Sombras) | Epic 8; INV-33; D-36, D-37, D-51 |
| 10 (Command Center, Agenda, rituais) | 20.1; E1.12; D-54, D-55 |
| 11 (SKYROS, HERMES, God Pool) | Epic 7; INV-26 a INV-29; D-51; D-62; 18.10 e D-63 |
| 12 a 14 | 20.3; seção 14 |

---


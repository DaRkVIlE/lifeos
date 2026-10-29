## 6. Roadmap, fases e gates

O desenvolvimento acompanha as fases da doutrina (item 52). **Construir não é ativar** (INV-18): o código de uma fase pode ser desenvolvido antes, mas só é ligado depois do gate.

| Epic | Escopo | Fase da doutrina | Gate para **ativar** |
| --- | --- | --- | --- |
| **E0** | Descoberta e decisões de dados | antes da Fase 0 | **\[GATE-H0\]** aprovação do relatório |
| **E1** | Fundação: flag, motor de XP, Pisos, Clima, modos, Kernel, Companion, export | Fase 0 e 1 | **\[GATE-H1\]** baseline de 14 dias concluído (XP só liga no dia 15) |
| **E2** | Cidadela: Estradas, distritos iniciais, XP de Engenharia, Conselho semanal, contadores do Boss Rush | Fase 2 | **\[GATE-H2\]** Revisão de 30 dias com resultado "Continuar" |
| **E3** | Expansão: atributos e skills, Loja e RP, Mercado, Terras Externas, radar | Fase 3 | **\[GATE-H3\]** conclusão da Fase 2 e valor-limite de compra definido |
| **E4** | Core Questlines (Transe e Voz) e skill tree | Fase 3 (uma questline por vez) | **\[GATE-H4\]** Gate de Segurança H0 concluído e questline escolhida |
| **E5** | Operação contínua: revisão cartográfica, Patente, mapa visual, endurecimento | Fase 4 | **\[GATE-H5\]** decisão do usuário |
| **E6** | **Earthrealm:** regiões, Boss Real, Ground Check, Austeridade, Forja Corporal, Altar, campanhas | Fase 3 (uma região a cada 2 semanas) | **\[GATE-H6\]**: Fase 2 concluída; Altar e Boss Real core podem abrir antes da Loja; **Austeridade só depois do \[GATE-H3\]** (depende da Loja) |
| **E7** | **Camada cognitiva (opcional):** snapshot minimizado, propostas, revisão semanal assistida, lacuna atual→ideal, sugestões de hábitos e prompts de reflexão | Fase 3 em diante (depois do Conselho existir) | **\[GATE-H7\]**: GATE-H2 concluído, pelo menos 30 dias de dados reais, D-42 e D-43 resolvidos e E0.5 decidido |
| **E8** | **Sombras (Exército de Sombras):** ficha, ritual, Extração a partir de boss Contido, Ressurreição com autópsia, teto e Arquivo | Fase 3 (Ato IV: «A Forja e os Portões») | **\[GATE-H8\]**: GATE-H2 concluído, E2.3 e E2.4 em uso, e **D-36, D-37 e D-51** resolvidos |

**Regras de gate.** Em cada gate, o agente entrega: o que foi construído, o que está ligado, o que continua desligado, evidências de teste e a pergunta objetiva ao usuário. Sem resposta, **não avança**.

**Epic P (paridade de UX com a versão live)** é opcional, corre à parte e só começa depois do \[GATE-H1\]. Ver seção 16.

**Stories novas nos Epics existentes:**

- **E1.11** (processo, sem ativação): Teste dos 5 Pilares no fluxo de PR.
- **E2.7** (Fase 2): Dificuldade adaptativa como sugestão.
- **E2.8** (Fase 2–3): Barra de HP para Épicos e campanhas.
- **E0.9** (Epic 0): verificação do onboarding nativo e do repositório conceitual. Entra no relatório do \[GATE-H0\].
- **E2.9** (Fase 2, opcional): entrevista de fundação M2G, **depois** do \[GATE-H1\] e de D-40 e D-41.
- **E1.12** (opcional, **não bloqueia o \[GATE-H1\]**): pacote narrativo, interruptor de tom e rótulos de Ato. Só depois da E1.6.

**Ordem recomendada dentro do E6** (por urgência real, **D-26**): Boss Real core (E6.1–E6.4) → região da urgência mais alta → Austeridade (E6.5) → Forja (E6.6) → Altar (E6.7, independente) → Campanhas (E6.8).

**Epic 7 não substitui o Conselho.** A revisão semanal manual (E2.5), a Revisão de 30 dias (E2.6) e a dificuldade adaptativa (E2.7) existem primeiro. O Epic 7 só acrescenta uma **camada de sugestão** por cima delas; se o Conselho manual não estiver em uso, o Epic 7 não inicia (INV-18).

**Rank e Atos não são Epics.** O Rank entra na **E5.2** (Revisão de Patente) e os rótulos de Ato na **E1.12**. As Sombras (Epic 8) dependem do Boss Rush (E2.3) e da Engenharia (E2.4); se o Boss Rush não estiver em uso, o Epic 8 não inicia (INV-18).

**Regra de cuidado urgente:** problemas de saúde de nível 5 **não esperam o E6**. Até lá, o usuário usa a **Ficha A.13 em papel/Markdown** (doutrina, item 86). O app **não** precisa dela no Epic 1.

---


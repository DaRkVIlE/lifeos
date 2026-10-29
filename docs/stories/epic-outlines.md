# Esboço Arquitetural dos Épicos 2 a 8 e P (M2G-I 6.1)

**Documento:** `docs/stories/epic-outlines.md`  
**Story Vinculada:** E0.6 (Conversão do Backlog)  
**Responsável:** @sm e @po (revisado por @architect)  
**Data:** 28/10/2026  
**Status Geral:** ESBOÇO PRELIMINAR / DESLIGADO (Atrás de Gates Humano-Dependentes)

---

## 1. Epics da Cidadela e Expansão (Epics 2 a 5)

> ⚠️ **DIRETRIZ DE DETALHAMENTO (Handoff 15.2):** O @sm e @po devem realizar a leitura aprofundada dos itens correspondentes da Doutrina antes de detalhar as stories individuais destes épicos. Marcados como **"detalhar antes de iniciar"**.

### EPIC 2 — Cidadela (Fase 2 da Doutrina)
- **Gate de Ativação:** **[GATE-H2]** — Revisão de 30 dias com resultado "Continuar".
- **Status:** Esboço (Não iniciado).
- **Escopo Geral:** Estradas de hábitos, distritos iniciais da Cidadela (Forno, Jardim, Câmara dos Ecos), Boss Rush com contadores, XP de Engenharia (teto 25%), Conselho Semanal e Dificuldade Adaptativa como sugestão.
- **Stories em Esboço:**
  - `E2.1`: Estradas (cadeias de hábitos consolidados) — Doutrina 17, A.5.
  - `E2.2`: Distritos iniciais (Forno, Jardim e Câmara dos Ecos) — Doutrina 15, A.2.
  - `E2.3`: Boss Rush: fichas, encontros e contadores (tags `boss:`) — Doutrina 28-31, A.3, A.4.
  - `E2.4`: XP de Engenharia ativo (teto 25%, 2 por dia com evidência) — Doutrina 25.
  - `E2.5`: Conselho Semanal completo e radar semanal manual — Doutrina 38, A.10.
  - `E2.6`: Ferramenta de decisão da Revisão de 30 dias — Doutrina 46, A.11.
  - `E2.7`: Dificuldade Adaptativa como sugestão (sem auto-escalada, INV-25) — Doutrina 74.2.
  - `E2.8`: Barra de HP para épicos e campanhas (sem regeneração punitiva, INV-24) — Doutrina 74.3.
  - `E2.9`: Entrevista de Fundação M2G (formulário local próprio, D-40, D-41, ADR-17) — Handoff 18.5.

---

### EPIC 3 — Expansão (Fase 3 da Doutrina)
- **Gate de Ativação:** **[GATE-H3]** — Conclusão da Fase 2 e definição do valor-limite de compra (D-04).
- **Status:** Esboço (Não iniciado).
- **Escopo Geral:** Árvore de habilidades, loja e resgate de RP, mercado e distritos avançados.
- **Stories em Esboço:**
  - `E3.1`: Atributos e skills: progressão de níveis, arquivo após 60 dias sem uso, teto de 8 skills ativas — Doutrina 19 e 20.
  - `E3.2`: Loja e RP: itens Tipos I-IV, categorias proibidas, custo em tempo — Doutrina 26 (bloqueada por D-04).
  - `E3.3`: Mercado: integração com dashboard financeiro e espera obrigatória de 48h — Doutrina 15.7.
  - `E3.4`: Terras Externas e Clima como biomas — Doutrina 16 e 18.
  - `E3.5`: Demais distritos da Fase 3 (Salão dos Espelhos, Vínculos, Linguistic Archive) — Doutrina 52.

---

### EPIC 4 — Core Questlines (Fase 3 da Doutrina)
- **Gate de Ativação:** **[GATE-H4]** — Gate de Segurança H0 concluído e questline escolhida pelo Arquiteto.
- **Status:** Esboço (Não iniciado).
- **Escopo Geral:** Importação de conteúdo estático das três grandes questlines doutrinárias como dado imutável com selo `[H]`.
- **Stories em Esboço:**
  - `E4.1`: Core Questline 1 — Transe e Foco Profundo.
  - `E4.2`: Core Questline 2 — Voz e Presença.
  - `E4.3`: Core Questline 3 — Ofício do Operador de IA (CQ-3, Atlas Seção 5, D-52).

---

### EPIC 5 — Operação Contínua (Fase 4 da Doutrina)
- **Gate de Ativação:** **[GATE-H5]** — Decisão humana do Arquiteto após estabilização da Fase 3.
- **Status:** Esboço (Não iniciado).
- **Escopo Geral:** Revisão cartográfica, formalização de Patente e mapa mental definitivo.
- **Stories em Esboço:**
  - `E5.1`: Ferramenta de Revisão Cartográfica Anual.
  - `E5.2`: Sistema de Patente/Rank (S, A, B, C, D) — Doutrina Parte 0.5.
  - `E5.3`: Visualização em mapa interativo dos biomas mentais.

---

## 2. Épicos Desligados (Behind Specialized Gates)

Os quatro épicos abaixo estão formalmente registrados como **DESLIGADOS** no código e no backlog. Nenhuma linha de desenvolvimento deve ser alocada a eles antes de seus portões:

| Épico | Escopo | Gate de Liberação | Condições Prévias Obrigatórias |
| :--- | :--- | :--- | :--- |
| **EPIC 6** | **Earthrealm:** Regiões físicas, Boss Real (saúde/finanças), Ground Check, Austeridade, Forja Corporal, Altar. | **[GATE-H6]** | Fase 2 concluída; Austeridade exige [GATE-H3] (Loja ativa). Ficha A.13 manual em uso. |
| **EPIC 7** | **Camada Cognitiva:** Planejamento assistido, lacuna atual→ideal, reflexões socráticas. | **[GATE-H7]** | [GATE-H2] concluído, 30 dias de dados reais, D-42 e D-43 decididos, ADR-00 cumprido. |
| **EPIC 8** | **Exército de Sombras:** Automação, ficha de Sombra, extração de boss contido, ressurreição. | **[GATE-H8]** | [GATE-H2] concluído, E2.3 (Boss Rush) e E2.4 em uso ativo, salvaguardas D-51 travadas em código. |
| **EPIC P** | **Paridade de UX:** Alinhamento de interface com a versão live (app.runlifeos.com). | **[GATE-HP]** | [GATE-H1] concluído, fornecimento de capturas e MANIFEST.md pelo Arquiteto. |

# Teste dos 5 Pilares — Auditoria de Regras (M2G-I 6.1)

**Documento:** `docs/m2g/PILLAR-TESTS.md`  
**Story Vinculada:** E0.6 (com base no Item 73 da Doutrina e E1.11)  
**Validador:** @qa  
**Data:** 28/10/2026  
**Status:** VALIDADO (Zero violações permitidas)

---

## 1. Os 5 Pilares da Doutrina (Item 73)

Qualquer regra, mecânica, story ou proposta de gamificação DEVE passar obrigatoriamente pelo Teste dos 5 Pilares antes de ser aprovada:

1. **Pilar 1 — Determinismo e Soberania do Kernel:** Toda decisão crítica de estado é puramente algorítmica, local e sem dependência de LLM (INV-03).
2. **Pilar 2 — Sem Escassez nem Perda Artificial:** Zero contagens regressivas punitivas, zero expiração por horário em quests, zero perda de XP, zero perda de streak por esquecimento de registro tardio (INV-11, INV-24).
3. **Pilar 3 — Previsibilidade e Escolha:** Zero recompensas variáveis, zero sorteios, caixas, loot boxes, drops aleatórios ou taxas de drop probabilísticas (INV-19).
4. **Pilar 4 — Soberania Pessoal e Zero Comparação:** Zero rankings, zero leaderboards, zero guildas competitivas, zero exposição de notas ou métricas a terceiros (INV-10, INV-32).
5. **Pilar 5 — Tradução Real (Regra do Espelho):** Toda figura narrativa (Ato, Sombra, Bestiário, Patente) deve apontar estritamente para uma regra ou métrica real do mundo físico. Figura sem correspondente real é rejeitada (INV-30).

---

## 2. Matriz de Auditoria dos 5 Pilares sobre o Backlog

| Épico / Componente | P1 (Kernel) | P2 (Sem Perda) | P3 (Previsível) | P4 (Individual) | P5 (Realidade) | Veredito QA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Epic 1 (Fundação)** | APROVADO | APROVADO | APROVADO | APROVADO | APROVADO | **PASS** |
| **E1.2 (Motor de XP)** | Determinístico | Monotônico | Sem drops | 100% individual | D × U × F real | **PASS** |
| **E1.4 (Missão M2G)** | Trava de Piso | Sem expiração | XP exato | Privado | Missão Mínima | **PASS** |
| **E1.6 (Kernel Realidade)** | Algorítmico | Sem punição | Textos fixos | Soberano | G7 real | **PASS** |
| **E1.12 (Camada Narrativa)** | Subordinada | Sem perda | Previsível | Sem ranking | Espelho da regra | **PASS** |
| **Epic 2 (Cidadela)** | APROVADO | APROVADO | APROVADO | APROVADO | APROVADO | **PASS** |
| **E2.3 (Boss Rush)** | Fichas reais | Sem HP regen | Bônus fixo | Privado | Problemas reais | **PASS** |
| **E2.7 (Dificuldade)** | Sugestão | Nunca sobe só | Previsível | Sem cobrança | Baseado em fatos | **PASS** |
| **Epic 3 (Expansão)** | APROVADO | APROVADO | APROVADO | APROVADO | APROVADO | **PASS** |
| **E3.2 (Loja e RP)** | Sem perda | Preços fixos | Sem gacha | Privado | Custo zero sob Austeridade | **PASS** |
| **Epic 6 (Earthrealm)** | APROVADO | APROVADO | APROVADO | APROVADO | APROVADO | **PASS** |
| **Epic 7 (Cognitivo)** | Subordinado | Propostas | Sem metas | Snapshot | Decisão humana | **PASS** |
| **Epic 8 (Sombras)** | APROVADO | Sem perda | Custo fixo | Sem impersonação | Prova dominada | **PASS** |

---

## 3. Veredito Final de QA

Todas as stories convertidas para o M2G-I 6.1 no LifeOS respeitam os 5 Pilares. Qualquer tentativa de reintroduzir drops aleatórios, streaks punitivos ou rankings sociais no Epic 1 ou fases posteriores resultará em **BLOCK** imediato pelo @qa.

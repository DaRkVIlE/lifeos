# Story E0.4 — Mapa de Colisões Doutrina × LifeOS

**Story ID:** E0.4  
**Epic:** EPIC-0  
**Status:** Done  
**Executor:** @architect  
**Quality Gate:** @qa  
**Executor != Quality Gate:** Sim (válido)

---

## 1. Story Context
- **Como:** @architect
- **Quero:** mapear todas as contradições entre mecânicas nativas do LifeOS e os invariantes do M2G-I 6.1
- **Para que:** possamos tomar decisões técnicas (desligar, reformular ou coexistir) com ponto exato de código e estimativa de esforço

## 2. Acceptance Criteria
- [x] AC1: Cobrir contradições críticas: plantas que murcham, perda de streak, guildas, rankings, módulo Junction, atributos próprios, XP próprio. (Handoff 7.4)
- [x] AC2: Garantir conformidade com INV-10 (sem social/ranking) e INV-11 (sem punição/streak/wilt). (Handoff 4, 7.4)
- [x] AC3: Analisar colisões de onboarding C1 a C7 (Handoff 18.4) e colisões do Atlas N9 a N15 (Handoff 20.2).
- [x] AC4: Consolidar tabela de colisões com arquivo:linha, decisão proposta e esforço estimado em `docs/m2g/DISCOVERY.md`. (Handoff 7.4)

## 3. Tasks / Subtasks
- [x] Mapear locais de código com streak, garden/wilt, junction, guild
- [x] Identificar mecânicas de XP nativas do LifeOS e conflitos com fórmula do M2G-I
- [x] Propor mitigação arquitetural para cada item
- [x] Atualizar `docs/m2g/DISCOVERY.md` com a Tabela de Colisões

## 4. File List
- Leitura: `src/stores/`, `src/components/`, `src/lib/`, `backend/`
- Saída: Seção dedicada em `docs/m2g/DISCOVERY.md`

## 5. QA Review
- **Verdict:** PASS
- **Reviewer:** @qa
- **Notes:** Colisões catalogadas com caminhos exatos, decisão arquitetural fundamentada e esforço dimensionado.


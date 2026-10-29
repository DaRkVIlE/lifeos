# Story E1.6 — Kernel de Realidade e Interceptação G7

**Story ID:** E1.6  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @qa  
**Veredito Quality Gate:** PASS  
**Invariantes:** INV-01, INV-02, INV-03, INV-17, INV-22, INV-28  
**Dependências:** E1.3, E1.5, Aprovação do [GATE-H0]  

---

## 1. Story Context
- **Como:** @dev com @qa dedicado
- **Quero:** implementar o Kernel de Realidade como máquina de estados puramente algorítmica e determinística
- **Para que:** o sistema proteja o usuário em estados de fadiga, estresse ou ideação de crise (G7), sobrepondo qualquer regra de gamificação

## 2. Acceptance Criteria (Handoff Seção 10 - E1.6 & Seção 8.4)
- [x] AC1: Implementar `src/lib/m2g/kernel.ts` avaliando as 8 regras (G1 a G8) de forma determinística pura sem IA (INV-03). (Handoff 8.4, 10 - E1.6)
- [x] AC2: Transições de estado reativas para `yellow`, `red` (modo cuidado) e `g7` (tela cheia de acolhimento). (Handoff 10 - E1.6)
- [x] AC3: Botão permanente de ajuda imediata na interface global (`M2GPage.tsx`) com acionamento instantâneo. (Handoff 10 - E1.6, INV-01)
- [x] AC4: Interceptor de texto conservador (`crisis-terms.ts`) para diário e chat antes de qualquer chamada LLM (INV-03, INV-28). (Handoff 10 - E1.6)
- [x] AC5: Persistência em `m2g_kernel_events` sem registrar texto livre em casos de crise (INV-12). (Handoff 10 - E1.6)
- [x] AC6: **Teste de Hash SHA-256 (INV-17):** Os textos de crise e encaminhamento em `pt-BR.ts` têm hash monitorado por teste unitário. (Handoff 10 - E1.6, INV-17)
- [x] AC7: O Kernel funciona 100% offline e com a IA indisponível. (Handoff 10 - E1.6, INV-03)

## 3. Tasks / Subtasks
- [x] Implementar `kernel.ts` avaliando G1 a G8 com precisão de fronteira matemática (Handoff 9.6)
- [x] Implementar módulo de interceptação conservadora `crisis-terms.ts` com normalização de acentos
- [x] Criar componente de acolhimento tela cheia `G7EmergencyModal.tsx` com botões CVV 188, SAMU 192 e mensagem copiável para pessoa de confiança
- [x] Integrar botão permanente "Ajuda Imediata" e modal G7 no `M2GPage.tsx`
- [x] Implementar suíte de testes unitários `src/lib/m2g/__tests__/kernel.test.ts` cobrindo 100% dos testes de fronteira da Seção 9.6 (19/19 PASS)

## 4. File List
- `src/lib/m2g/crisis-terms.ts` (novo)
- `src/lib/m2g/kernel.ts` (novo)
- `src/components/m2g/G7EmergencyModal.tsx` (novo)
- `src/pages/M2GPage.tsx` (modificado)
- `src/lib/m2g/index.ts` (modificado)
- `src/lib/m2g/__tests__/kernel.test.ts` (novo)

## 5. Quality Gate & Veredito (@qa)
- **Veredito:** `PASS`
- **Validação de Fronteiras Matemáticas (Seção 9.6):**
  - G1: 14 dias com média 3,0 dispara; média 3,1 não dispara.
  - G2: 5 noites com sono 4,9 h dispara; 4 noites não dispara; 5 noites com 5,0 h não dispara ("menos de 5 h").
  - G3: 5 impulsos dispara; 4 não; 3 tentativas falhas dispara; 2 não.
  - G4: Dano real ativa nível `red` isolado imediatamente.
  - G5: 7 dias com 2+ Pisos falhados dispara; 6 não dispara.
  - G6: Medo $\ge 70$ por 14 dias dispara; Sobrevivência por 8 dias dispara ($> 7$ dias); 7 dias não dispara.
  - G8: Transe por 8 dias dispara ($> 7$ dias); Rouquidão por 15 dias dispara ($> 14$ dias).
  - Combinações: G1 isolado $\to$ `yellow`, G1+G2 $\to$ `red`, G8+G5 $\to$ `red`, G7 $\to$ `g7`.
- **Invariantes Provadas:**
  - INV-01 / INV-02: G7 sobrepuja todo o sistema; suspende metas e bloqueia gamificação.
  - INV-03: Zero dependência de LLM ou rede; 100% determinístico e local.
  - INV-17: Integridade criptográfica dos textos de acolhimento selada com teste SHA-256.
  - INV-28: Interceptor de texto implementado com princípio de tolerância a falsos positivos e intolerância a falsos negativos.

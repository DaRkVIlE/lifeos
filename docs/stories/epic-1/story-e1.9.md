# Story E1.9 — Exportação Completa e Ferramenta de Backup

**Story ID:** E1.9  
**Epic:** EPIC-1  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @data-engineer  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-12, INV-20  
**Dependências:** E1.3, Aprovação do [GATE-H0]  
**Quality Gate Verdict:** PASS  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** integrar as tabelas satélites M2G ao motor de exportação de dados do LifeOS
- **Para que:** o Arquiteto possa gerar backups semanais completos em formato JSON/CSV e preservar a soberania sobre seus dados

## 2. Acceptance Criteria (Handoff Seção 10 - E1.9 & Seção 8.5)
- [x] AC1: Estender o exportador em `src/pages/Settings.tsx` (e `SettingsDataPrivacy.tsx`) para incluir `m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger`, `m2g_daily_log` e `m2g_kernel_events`. (Handoff 8.5, 10 - E1.9)
- [x] AC2: Exportação em arquivo consolidado `lifeos-m2g-backup-YYYY-MM-DD.json` contendo schema version e timestamp. (Handoff 10 - E1.9)
- [x] AC3: Exportação em CSV tabulado com formato legível. (Handoff 10 - E1.9)
- [x] AC4: Dados do Altar (INV-20) e evidências sensíveis do Earthrealm possuem higienização/exclusão e mascaramento de IDs no backup. (Handoff 10 - E1.9, INV-20)
- [x] AC5: O processo de exportação funciona 100% offline no navegador e no desktop com validação de payload. (Handoff 10 - E1.9)

## 3. Tasks / Subtasks
- [x] Implementar módulo de exportação e higienização em `src/lib/m2g/export.ts`
- [x] Atualizar função `exportData` e tipos de escopo em `src/lib/data-export.ts`
- [x] Integrar seletor de escopo em `src/pages/settings/SettingsDataPrivacy.tsx`
- [x] Adicionar botão de download direto "Backup M2G" na interface do `M2GPage.tsx`
- [x] Implementar validador de integridade do arquivo gerado (`validateM2GExportPayload`)
- [x] Criar testes unitários para o pipeline de exportação (`src/lib/m2g/__tests__/export.test.ts` - 5 testes)

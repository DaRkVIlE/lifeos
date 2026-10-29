# Story E1.9 — Exportação Completa e Ferramenta de Backup

**Story ID:** E1.9  
**Epic:** EPIC-1  
**Status:** Draft  
**Executor:** @dev  
**Quality Gate:** @data-engineer  
**Executor != Quality Gate:** Sim (válido)  
**Invariantes:** INV-12  
**Dependências:** E1.3, Aprovação do [GATE-H0]

---

> ⚠️ **BLOQUEIO DE SEGURANÇA:** Esta story está BLOQUEADA e não pode ser iniciada sem aprovação humana expressa do [GATE-H0].

## 1. Story Context
- **Como:** @dev
- **Quero:** integrar as tabelas satélites M2G ao motor de exportação de dados do LifeOS
- **Para que:** o Arquiteto possa gerar backups semanais completos em formato JSON/CSV e preservar a soberania sobre seus dados

## 2. Acceptance Criteria (Handoff Seção 10 - E1.9 & Seção 8.5)
- [ ] AC1: Estender o exportador em `src/pages/Settings.tsx` para incluir `m2g_settings`, `m2g_task_meta`, `m2g_xp_ledger` e `m2g_daily_log`. (Handoff 8.5, 10 - E1.9)
- [ ] AC2: Exportação em arquivo consolidado `lifeos-m2g-backup-YYYY-MM-DD.json` contendo schema version e timestamp. (Handoff 10 - E1.9)
- [ ] AC3: Exportação em CSV tabulado com formato legível. (Handoff 10 - E1.9)
- [ ] AC4: Dados do Altar (INV-20) e evidências sensíveis do Earthrealm devem possuir opção de exclusão ou senha no backup. (Handoff 10 - E1.9, INV-20)
- [ ] AC5: O processo de exportação deve funcionar 100% offline no navegador e no desktop. (Handoff 10 - E1.9)

## 3. Tasks / Subtasks
- [ ] Atualizar função `exportData` em `Settings.tsx`
- [ ] Implementar validador de integridade do arquivo gerado
- [ ] Criar testes unitários para o pipeline de exportação

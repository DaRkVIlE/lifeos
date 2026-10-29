# Baseline Técnico do Repositório LifeOS

**Documento:** `docs/m2g/BASELINE-TECNICO.md`  
**Story Vinculada:** E0.3  
**Executor:** @dev (revisado por @qa)  
**Data:** 28/10/2026  
**Ambiente:** Windows 11, Node v24+, PowerShell 5.1 / 7  
**Alvo:** `lifeos-app/lifeos` (`c:\Users\Usuario\Documents\My KAIROS\lifeos-hybrid\app`)  
**Status do Gate:** [GATE-H0] — Linha de Base Estática Estabelecida

---

## 1. Resumo Executivo do Baseline

O objetivo da Story E0.3 é catalogar formalmente os erros, alertas e comportamentos pré-existentes do repositório no momento zero, garantindo que nenhuma story futura do M2G-I seja incorretamente responsabilizada por débitos técnicos prévios.

| Portão / Ferramenta | Comando | Status | Resultado / Resumo |
| :--- | :--- | :--- | :--- |
| **Vite Production Build** | `npm run build` | **PASS (VERDE)** | Build concluído com sucesso em 1m 16s; bundle gerado em `dist/` |
| **Vitest Test Suite** | `npx vitest run` | **FAIL (PARCIAL)** | 4 suítes: **3 PASS**, **1 FAIL** (29 testes passaram, 2 falharam) |
| **TypeScript Typecheck** | `npm run typecheck` (`tsc -b`) | **FAIL (VERMELHO)** | Erros pré-existentes de tipagem (adaptador local vs Supabase) |
| **ESLint Linter** | `npm run lint` (`eslint .`) | **FAIL (VERMELHO)** | 1.023 problemas (942 erros, 81 warnings) pré-existentes |
| **Git Branches** | `git branch -a` | **CATALOGADO** | Branch local: `main`; Remote tracking: `origin/develop` |

---

## 2. Detalhamento dos Testes Unitários (Vitest)

Execução do comando `npx vitest run` (Vitest v3.2.4 com ambiente `jsdom`):

```
✓ src/stores/__tests__/useGoalsStore.test.ts (6 tests)
✓ src/stores/__tests__/useScheduleStore.test.ts (9 tests)
✓ src/stores/__tests__/useHabitsStore.test.ts (7 tests)
❯ src/lib/__tests__/intent-engine.test.ts (9 tests | 2 failed)
```

### Análise das 2 Falhas Pré-existentes em `intent-engine.test.ts`:
1. **Teste:** `getAISettings / saveAISettings > returns defaults when nothing is saved`
   - **Erro:** `AssertionError: expected 'groq' to be 'openrouter'`
   - **Causa Raiz:** A Story P0.1 (`docs/stories/lifeos-p0.1-llm-proxy/story.yaml`) alterou o provedor padrão para Groq no intent engine, mas a suíte de teste unitário não foi atualizada para refletir a nova configuração padrão.
2. **Teste:** `getAISettings / saveAISettings > round-trips settings via save/get`
   - **Erro:** `AssertionError: expected 'openai/gpt-oss-120b' to be 'google/gemini-2.0-flash-001'`
   - **Causa Raiz:** Dessincronização entre o modelo salvo no mock de `localStorage` e a expectativa herdada do teste legado.

**Veredito de QA:** Essas falhas não têm relação com o M2G-I e estão registradas como débito técnico pré-existente.

---

## 3. Detalhamento do Typecheck (`tsc -b`)

A checagem estrita de tipos do TypeScript 5.9 acusa erros estruturais no repositório open source decorrentes de:
1. **Incompatibilidade de Tipos no Adaptador Local:** O arquivo `src/lib/local-api.ts` substitui `@supabase/supabase-js`, mas seus tipos (`AuthUser`, `AuthSession`) omitem propriedades obrigatórias da SDK oficial (`aud`, `token_type`, `supabaseUrl`, `storage`).
2. **Variáveis Não Utilizadas com Flags Estritas (`TS6133`, `TS6196`):** Vários componentes importam tipos ou declaram variáveis auxiliares não consumidas.
3. **Falta de Assinatura de Índice (`TS2345`, `TS2344`):** Modelos como `UserProfile`, `IncomeEntry`, `ExpenseEntry` não estendem `Partial<BaseRecord>`.

**Recomendação para o M2G:** O código do M2G-I em `src/lib/m2g/` deve ser desenvolvido com tipagem estrita isolada, com typecheck focado via `tsconfig` dedicado ou sem rebaixar a segurança de tipos.

---

## 4. Detalhamento do Lint (`eslint .`)

O linter acusa **1.023 problemas** no repositório legador:
- 942 erros de tipagem explícita (`@typescript-eslint/no-explicit-any`) e variáveis não utilizadas (`@typescript-eslint/no-unused-vars`).
- Avisos de hooks do React (`react-hooks/set-state-in-effect`, `react-hooks/exhaustive-deps`).
- Imports em estilo CommonJS (`@typescript-eslint/no-require-imports`) em scripts legados.

---

## 5. Status do Build e Empacotamento

O Vite v7 constrói a aplicação para produção sem interrupções:
- 3.589 módulos transformados.
- Geração completa de assets em `dist/` (JavaScript, CSS, fonts, SVG).
- Chunks otimizados para `vendor-react`, `vendor-supabase`, `vendor-markdown`, `vendor-ui`.
- Tempo total de build: **1m 16s**.

---

## 6. Estado do Git e Próximos Passos

- O repositório local possui modificações de trabalho pré-existentes em `backend/app.py`, `src/components/Sidebar.css`, `src/lib/intent-engine.ts`, `src/lib/llm-proxy.ts` (modificações P0).
- Conforme a Seção 10 do Handoff e Artigo II da Constituição, nenhum commit com push remoto será realizado.
- Os arquivos do Epic 0 ficam isolados em `docs/m2g/` e `docs/stories/epic-0/`.

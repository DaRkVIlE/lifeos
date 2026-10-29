# 👑 HANDOFF DE SINCRONIZAÇÃO — ORION/KAIROS -> AGENTE EPIC 0 (LifeOS Epic 0 Execution Setup)

**Data:** 29/10/2026  
**Origem:** Conversa Orion / KAIROS Master (`f10eb7f8-ef13-45b6-bff4-3db5e0241df0`)  
**Destino:** Conversa LifeOS Epic 0 Execution Setup (`35a83e2d-352f-4837-9b3d-8aa6e91b71a7`)  
**Diretriz Superior:** Gabriel aprovou o avanço ("go") e determinou a transição da liderança do restante do projeto para este agente, seguindo a documentação em `C:\Users\Usuario\Documents\Haha²\LIFELAB\`.

---

## 1. Status do Código e da Base (`lifeos-hybrid/app`)

- **Git Branch:** `main`
- **Commits Homologados:**
  - `1017213`: *feat(seed): populate master template lifeos.db with Gabriel's full life scenario, projects, habits, schedule, and goals*
  - `3dd9457`: *fix(groq, ui, profile): align Groq models to openai/gpt-oss-120b, fix sidebar scroll min-height, seed Gabriel profile*
  - `f41ad63`: *fix(ai, perf, ui): solve BUG-01 (Groq model fallback), BUG-02 (flicker containment & 60s polling), FEAT-02 (morning brief & life pulse layout)*
  - `782ad7b`: *feat(ui): align LifeOS with online app - fix flickering, authentic sidebar, 3-keepers setup*
- **Compilação e Testes:** `npm run build` passa limpo com **exit code 0** (Vite 7 + React 19). Vitest com 29/31 testes passando.
- **Flickering:** Eliminado com stale-while-revalidate no `App.tsx` e CSS `contain: layout style` no `.page-transition-container` (`design-system.css`).
- **Sidebar & Layout:** 100% alinhado ao app online oficial (`app.runlifeos.com`).
- **Groq AI Proxy:** Validado para responder modelos corporativos (`openai/gpt-oss-120b`).

---

## 2. [GATE-H0] Concluído e Aprovado

- O relatório executivo `lifeos-hybrid/app/docs/m2g/GATE-H0-REPORT.md` concluiu todas as 62 incógnitas (U1 a U62) e os Acceptance Criteria do Epic 0.
- Gabriel autorizou formalmente o início do Epic 1.

---

## 3. Próxima Missão: Execução do Epic 1 (Fundação & Kernel de Realidade)

Você é o responsável por executar o backlog de stories catalogado em `lifeos-hybrid/app/docs/stories/epic-1/`:

1. **E1.1 — Esqueleto, Flag e Roteamento Isolado** (`story-e1.1.md`):
   - Criar `src/lib/feature-flags.ts` com a flag `m2g` (desligada em prod, ligada em dev).
   - Criar `src/lib/m2g/types.ts`, `config.ts`, `index.ts`.
   - Proteger rota `/m2g` e itens de navegação sob `featureFlags.m2g`.
   - Criar store Zustand vazia `useM2GStore` com persistência local.
2. **E1.2 — Motor Matemático de XP, RP, Níveis e Preços** (`story-e1.2.md`).
3. **E1.3 — Migrations Satélites, RLS e Sincronização Dual-Target** (`story-e1.3.md`).
4. **E1.4 a E1.12** — Conforme o cronograma de stories.

**Documentos de Consulta Obrigatória:**
- `C:\Users\Usuario\Documents\Haha²\LIFELAB\HANDOFF DE IMPLEMENTAÇÃO — M2G-I 6.0 no LifeOS.md`
- `lifeos-hybrid/app/docs/m2g/DISCOVERY.md`
- `lifeos-hybrid/app/docs/m2g/ADR-00-DADOS-PRIVACIDADE.md`
- `lifeos-hybrid/app/docs/m2g/handoff-shards/`

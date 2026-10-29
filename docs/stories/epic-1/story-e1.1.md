# Story E1.1 — Esqueleto, Flag e Roteamento Isolado

**Story ID:** E1.1  
**Epic:** EPIC-1 (Fundação)  
**Status:** Done  
**Executor:** @dev  
**Quality Gate:** @qa  
**Veredito QA:** PASS  
**Invariantes:** INV-16, INV-18  
**Dependências:** Aprovação explícita do [GATE-H0] (Aprovado pelo Arquiteto)  

---

## 1. Story Context
- **Como:** @dev
- **Quero:** criar a infraestrutura básica do módulo M2G atrás da feature flag `m2g`
- **Para que:** o desenvolvimento da Fundação ocorra em total isolamento sem afetar usuários ou rotas da produção

## 2. Acceptance Criteria (Handoff Seção 10 - E1.1)
- [x] AC1: Criar a flag `m2g` em `src/lib/feature-flags.ts` (desligada em produção, ligada em desenvolvimento). (Handoff 10 - E1.1, INV-16)
- [x] AC2: Criar os arquivos de tipos e parâmetros em `src/lib/m2g/{index,types,config}.ts` contendo os parâmetros do Item 51 da doutrina. (Handoff 10 - E1.1)
- [x] AC3: Criar rota `/m2g` e item de menu visíveis estritamente quando `featureFlags.m2g` for verdadeiro. (Handoff 10 - E1.1)
- [x] AC4: Criar store Zustand `useM2GStore` com persistência local. (Handoff 10 - E1.1)
- [x] AC5: Com a flag desligada, nenhuma requisição de rede, rota ou elemento de UI do M2G deve existir. Build e vitest devem permanecer sem regressão. (Handoff 10 - E1.1)

## 3. Tasks / Subtasks
- [x] Implementar `src/lib/feature-flags.ts` com suporte a `VITE_FEATURE_M2G` e fallback para `DEV`
- [x] Criar `src/lib/m2g/types.ts` com atributos (INT, SENSE, AGI, STR, VIT, WILL), réguas D/U/F (10 a 100), modos operacionais e ledger
- [x] Criar `src/lib/m2g/config.ts` com parâmetros exatos do Item 51 da doutrina e selo INV-17
- [x] Criar `src/lib/m2g/i18n/pt-BR.ts` com textos imutáveis de crise (INV-17) e descrições canônicas
- [x] Criar `src/lib/m2g/index.ts` com exportações públicas
- [x] Criar `src/stores/useM2GStore.ts` com persistência em `localStorage`
- [x] Criar `src/pages/M2GPage.tsx` com painel de baseline e guard rail de flag desligada
- [x] Configurar rotas em `src/App.tsx` com `lazyRetry`, `registerPreload` e renderização condicional por `isFeatureEnabled('m2g')`
- [x] Conectar registro de navegação em `src/lib/feature-registry.ts` e ícones `Compass` em `Sidebar.tsx` e `MobileNav.tsx`
- [x] Implementar testes automatizados em `src/lib/m2g/__tests__/feature-flags.test.ts` (9/9 PASS)
- [x] Validar compilação de produção com `npm run build` (3.804 módulos, zero erros, dist gerado)

## 4. File List
- `src/lib/feature-flags.ts` (novo)
- `src/lib/m2g/types.ts` (novo)
- `src/lib/m2g/config.ts` (novo)
- `src/lib/m2g/i18n/pt-BR.ts` (novo)
- `src/lib/m2g/index.ts` (novo)
- `src/stores/useM2GStore.ts` (novo)
- `src/pages/M2GPage.tsx` (novo)
- `src/components/Sidebar.tsx` (modificado)
- `src/components/MobileNav.tsx` (modificado)
- `src/lib/feature-registry.ts` (modificado)
- `src/App.tsx` (modificado)
- `src/lib/m2g/__tests__/feature-flags.test.ts` (novo)

## 5. Quality Gate & Veredito (@qa)
- **Veredito:** `PASS`
- **Isolamento de Flag:** AC5 comprovado via teste unitário (quando `m2g` é false, rota `/m2g` não é renderizada e item é removido do menu).
- **Compatibilidade do Build:** Build de produção (`vite build`) passou com sucesso (3.804 módulos, bundle PWA gerado em `dist/`).
- **Invariantes Respeitadas:** INV-16 (flag m2g default OFF em prod), INV-18 (isolamento estrito sem dependências de rede não autorizadas).

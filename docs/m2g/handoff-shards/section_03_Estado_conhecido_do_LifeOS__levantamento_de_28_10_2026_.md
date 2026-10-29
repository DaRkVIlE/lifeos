## 3. Estado conhecido do LifeOS (levantamento de 28/10/2026)

### 3.1 Fatos levantados (README, DEVELOPMENT.md e LOCAL\_MODE.md)

| Tema | Fato |
| --- | --- |
| Stack | React 19, TypeScript, Vite; CSS próprio (sem framework); Zustand (9 stores) |
| Dados | Supabase (Postgres, Auth, RLS); offline com IndexedDB e motor de sync em camadas |
| IA | OpenRouter, multimodelo, via proxy no servidor (`VITE_API_BASE_URL`) |
| Tamanho | README: 514 componentes, mais de 126 mil linhas de TypeScript |
| Estrutura | `src/{components,pages,stores,lib,hooks,utils,types}`, `backend/`, `electron/`, `src-tauri/`, `sql/`, `supabase/`, `scripts/`, `public/` |
| Processo | `master` = produção; `develop` = trabalho; flags em `src/lib/feature-flags.ts`; migrations `NNN_descricao.sql` com rollback correspondente |
| Local mode | `src/lib/local-api.ts` substitui o cliente Supabase por uma API Flask; **152 arquivos** referenciam Supabase; realtime, RLS, storage e edge functions **não** são migrados |
| Qualidade | Existe `vitest.config.ts`. Uma auditoria externa (março/2026) apontou ausência de testes e CI e service worker desativado. **Reconfirmar** |
| Maturidade | Poucos commits e pouca comunidade; última atualização pública do repositório em maio de 2026 |
| Documentação | O schema base completo **não está documentado** para self-hosting |
| Onboarding nativo (**relato secundário, não verificado**, commit `3009bf6`) | Entrevista conversacional por fases (`PHASES.life`, `health`, `finance`) em `SetupDialogue`, com prompt por fase, extração por LLM (`callLLMProxy`), checagem de cobertura, materialização em metas, hábitos, tarefas e registros, e progresso em `user_profiles.preferences`. Detalhes na seção 18.2 |

### 3.2 Incógnitas a resolver no Epic 0

| ID | Pergunta | Por que importa |
| --- | --- | --- |
| U1 | Onde o XP/nível do LifeOS é calculado e em quais tabelas é gravado? | Decide se o motor M2G convive ou substitui |
| U2 | Onde o prompt e o contexto do AI Companion são montados: front, `backend/` ou função no Supabase? | Define onde aplicar o Prompt Master R2 |
| U3 | Como `feature-flags.ts` é usado (padrão de leitura, defaults por ambiente)? | A flag `m2g` precisa seguir o padrão |
| U4 | Qual pasta de migrations vale (`sql/migrations/` ou `supabase/migrations/`) e qual é o próximo número? | O README e o DEVELOPMENT.md divergem |
| U5 | Tarefas e journal aceitam tags ou campos personalizados? | Define tabela satélite versus colunas |
| U6 | Como funciona o murchar das plantas e a perda de streak? Há XP negativo? | Conflito com INV-11 |
| U7 | Onde estão os módulos sociais (guildas, rankings) e como desligá-los por flag? | Conflito com INV-10 |
| U8 | Como o motor de sync em camadas registra novas tabelas? | Tabelas `m2g_*` precisam sincronizar offline |
| U9 | Qual a cobertura real de testes e existe CI? | Define a rede de segurança |
| U10 | Existe exportação (CSV/JSON)? | Plano B da doutrina (item 50) |
| U11 | Há telemetria, analytics ou chamadas a terceiros? | Privacidade (INV-12) |
| U12 | Existe i18n? O app já fala pt-BR? | Textos do Kernel em português |
| U13 | Onde ficam os stats derivados (HP, MP, Strength etc.)? | Coexistência com INT/SENSE/AGI/STR/VIT/WILL |
| U14 | Existe sistema de notificações local ou push? | Entrega de alertas do Kernel |
| U15 | O service worker está ativo? O app funciona offline de fato? | Premissa dos itens 3 e 51 |

*Incógnitas **U16 a U35** estão na seção 16.5. **U36 a U47** (onboarding nativo e camada cognitiva) estão na seção 18.6 e entram no escopo da E0.2 e da E0.9. **U48 a U51** (camada narrativa) estão na seção 19.6.*

---


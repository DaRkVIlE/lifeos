## 5. Decisões de arquitetura (ADR)

| ADR | Decisão | Justificativa |
| --- | --- | --- |
| ADR-01 | **Módulo isolado**: `src/lib/m2g/` (TypeScript puro, sem importar React nem Supabase), `src/stores/useM2GStore.ts`, `src/components/m2g/`, `src/pages/M2G*.tsx` | Facilita testes e a atualização a partir do upstream |
| ADR-02 | Parâmetros do item 51 em `src/lib/m2g/config.ts`, versionados, com sobrescrita por usuário na tabela `m2g_settings` | Parâmetros são calibráveis a cada 30 dias |
| ADR-03 | **Tabelas satélites** `m2g_*` em vez de alterar `tasks`, `habits` e demais tabelas do LifeOS | Menor risco em um projeto de 126 mil linhas; migrações aditivas triviais |
| ADR-04 | Kernel como função pura `evaluateKernel(janela, config)`, executada localmente sobre os dados do dia/janela, com resultado persistido em `m2g_kernel_events` | Determinismo, teste de fronteira e funcionamento offline |
| ADR-05 | XP e preços em **aritmética inteira** com half-up | Evita erro de ponto flutuante e a ambiguidade do `round()` |
| ADR-06 | Compatibilidade com o modo local: usar somente o subconjunto do query builder suportado pelo adaptador (`eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `in`, `order`, `limit`, `range`, `single`, `maybeSingle`, `select`, `insert`, `update`, `upsert`, `delete`). Sem realtime, storage, edge functions ou RPC novos | `LOCAL_MODE.md` |
| ADR-07 | Textos em `src/lib/m2g/i18n/pt-BR.ts` (pt-BR é o idioma do usuário) | Textos de crise ficam isolados (INV-17) |
| ADR-08 | Testes com vitest; cobertura mínima de 95% em `src/lib/m2g/` | A lógica de segurança precisa de rede de proteção |
| ADR-09 | Sem novas dependências npm sem justificativa escrita no PR | Superfície de manutenção |
| ADR-10 | Companion: o prompt é montado por `buildCompanionPrompt()` no módulo; se o prompt viver no backend (U2), o backend importa ou duplica a versão com teste de igualdade | Uma única fonte do Prompt Master |
| ADR-11 | Earthrealm em **tabelas satélites** `m2g_regions`, `m2g_boss_real`, `m2g_boss_real_phase`, `m2g_altar_log`. O **Altar fica isolado**: sem FK para o ledger e sem leitura pelo Kernel, pelo painel ou pelo exportador padrão | INV-20; mesmo princípio de ADR-03 |
| ADR-12 | `suggestScale()`, `bossHp()`, `threatBonus()`, `groundCheck()`, `austerityActive()` como **funções puras** em `src/lib/m2g/earthrealm.ts` e `scale.ts` | Testabilidade e determinismo (ADR-04) |
| ADR-13 | **Teste dos 5 Pilares** é **processo**, não código: checklist no template de PR e log em `docs/m2g/PILLAR-TESTS.md`. O @po faz cumprir | 73; evita configuração em excesso |
| ADR-14 | Conteúdo estático (pilares, regiões, textos de encaminhamento, segurança da Forja) como **dado** em `src/lib/m2g/content/earthrealm/`, com textos de saúde em `pt-BR.ts` sob **hash** | INV-17, INV-22 |
| ADR-15 | **Camada cognitiva** em `src/lib/m2g/cognitive/` (TypeScript puro: `buildSnapshot`, `redactSnapshot`, `gateProposals`). Prompts e padrões como **dado** em `src/lib/m2g/content/cognitive/`, reescritos em pt-BR a partir da análise de E0.9. A chamada à IA usa o caminho descoberto em U2 e a saída é validada por schema escrito à mão (ADR-09) | INV-27, INV-29 |
| ADR-16 | **A saída da IA é uma `Proposal` pendente**, gravada na tabela satélite `m2g_proposals`. A IA nunca escreve em tabelas de domínio. A aplicação passa pelos fluxos M2G existentes (formulário de missão, Estradas, Conselho) | INV-26 |
| ADR-17 | O **estado do onboarding M2G** vive em `m2g_settings.config`, **não** em `user_profiles.preferences`, e não reaproveita o contexto entre fases do nativo. `SetupDialogue` só é reutilizado se E0.9 provar que aceita injeção do Kernel (G7) e do redator; caso contrário, formulário próprio (D-41) | INV-12, INV-28, ADR-03 |
| ADR-18 | **Pacote narrativo como dado:** `src/lib/m2g/i18n/narrative-pt-BR.ts`, separado de `pt-BR.ts`. Dois pacotes (`neutro` e `painel`) com **as mesmas chaves**; o `painel` só troca rótulos e tom. O modo fica em `m2g_settings.config.narrative_mode` (sem migration). Textos de crise, alertas e encaminhamento **não existem** no pacote narrativo | INV-17, INV-30, INV-31 |
| ADR-19 | **Rank, Atos e tom** como funções puras (`rankForLevel`, `rankPromotionAllowed`, `actLabel`, `narrativeToneAllowed`) em `src/lib/m2g/narrative.ts`. O rank exibido fica em `m2g_settings.config.rank`; **não é derivado** do nível a cada render, para nunca descer | INV-32, ADR-04 |
| ADR-20 | **Sombras em tabela satélite** `m2g_shadows` (migration aditiva, 8.7.3), com as salvaguardas **também como `check` no banco**. Funções puras em `src/lib/m2g/shadows.ts`. O app registra a ficha e **não executa nem orquestra agentes** (D-51) | INV-33, ADR-03, ADR-12 |

---


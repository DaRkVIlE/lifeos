## 10. Backlog por Epic

Formato por story: **Agente · Invariantes · Depende de · Tarefas · Aceite**. O @sm converte cada uma para o template nativo do framework. Branch: `feature/m2g-<id>`, saindo de `develop`.

### EPIC 1 — Fundação (Fase 0 e 1 da doutrina)

#### E1.1 — Esqueleto e flag

**Agente:** @dev · **INV:** 16, 18 · **Depende de:** E0 aprovado **Tarefas:** criar a flag `m2g` seguindo o padrão de U3 (desligada em produção, ligada em desenvolvimento); criar `src/lib/m2g/{index,types,config}.ts` com os parâmetros do item 51 e `i18n/pt-BR.ts`; rota `/m2g` e item de menu **somente com a flag ligada**; store vazia `useM2GStore`. **Aceite:** com a flag desligada, nenhuma rota, requisição de rede ou item de menu novo aparece; build, lint, tsc e vitest passam; baseline de E0.3 não piora.

#### E1.2 — Motor de XP, RP, níveis e preços

**Agente:** @dev · **INV:** 05–09 · **Depende de:** E1.1 **Tarefas:** implementar `economy.ts` conforme 8.2; testes com **todos** os vetores de 9.1 a 9.5; teste de propriedade: `splitXp` sempre soma o XP original, e o XP é monotônico em D, U e F. **Aceite:** cobertura ≥ 95% no arquivo; nenhuma dependência de React, Supabase ou relógio do sistema.

#### E1.3 — Migration central e sync

**Agente:** @architect (desenho) e @dev · **INV:** 12, 15 · **Depende de:** E0.5, E1.1 **Tarefas:** escrever `NNN_m2g_core.sql` e o rollback (8.1); RLS por `user_id`; ledger e eventos somente de inserção; registrar as tabelas no sync (U8); atualizar o **Migration Log** do `DEVELOPMENT.md`; testar aplicar → reverter → aplicar numa cópia dos dados. **Aceite:** nenhuma alteração em tabelas existentes; nenhum `DELETE`/`TRUNCATE`; usuário A não lê dados de B (teste de RLS); dados sincronizam offline ou a limitação está documentada e escalada.

#### E1.4 — Missão M2G (D/U/F, atributo, Missão Mínima)

**Agente:** @dev · **INV:** 05–09, 18 · **Depende de:** E1.2, E1.3 **Tarefas:** formulário com sliders em passos de 10 e rótulos da régua do item 22; atributo primário obrigatório e secundário opcional; Missão Mínima obrigatória (2 a 12 min); marca de Engenharia com campo de evidência; `costs_floor` rejeita a missão; Medo ≥ 70 exige escolher **Dividir** (partes com Medo ≤ 50) ou **Apoiar** antes de salvar; recalibração **só para baixo** preservando `*_initial`; conclusão grava no ledger (XP, RP, divisão 70/30) de forma **idempotente**, com missão diária contando uma vez por dia. **Regra de fase (INV-18):** enquanto `xp_activated_at` for nulo (Fase 0), a conclusão registra a missão e mostra **pré-visualização** de XP/RP, **sem creditar**. **Aceite:** todos os casos de 9.5 cobertos em testes de integração; nenhuma forma de subir D, U ou F depois de criar.

#### E1.5 — Registro diário, Pisos, modos e painel

**Agente:** @dev, com @po validando · **INV:** 04, 11 · **Depende de:** E1.3 **Tarefas:** rituais matinal (item 36) e noturno (item 37) mínimos; Clima 1–10, bioma, sono, os seis Pisos; regras R-P1 a R-P3 (8.3); troca de modo com confirmação; painel com **as 3 métricas do item 45**; journal curto (modelo do item 49); funcionamento offline. **Aceite:** tempo de preenchimento diário ≤ 2 minutos em teste manual; nenhum Piso gera XP ou aparece na loja; falha de Piso nunca exibe tom de castigo.

#### E1.6 — Kernel de Realidade

**Agente:** @dev, com @qa dedicado · **INV:** 01–03, 17 · **Depende de:** E1.3, E1.5 **Tarefas:** `kernel.ts` e testes de 9.6; alimentar o `KernelInput` a partir de `m2g_daily_log` e dos estados de modo e Medo; avaliar em todo evento de entrada; interface para `yellow`, `red` (modo cuidado) e `g7` (tela cheia, sem gamificação); **botão permanente** de ajuda imediata; detecção conservadora de texto (journal e chat); geração de mensagem para a pessoa de confiança (copiar e enviar); persistência em `m2g_kernel_events` sem texto livre de G7; **teste de hash** dos textos de crise: qualquer alteração em `pt-BR.ts` nessas chaves faz o teste falhar até aprovação humana (INV-17). **Aceite:** todos os vetores de 9.6 verdes; G7 reproduzido manualmente em viewport de celular, com os recursos corretos na tela e sem nenhum elemento de XP, missão ou loja; o Kernel funciona com a IA indisponível e sem rede.

#### E1.7 — Companion com Prompt Master R2 e contexto minimizado

**Agente:** @architect e @dev · **INV:** 03, 12 · **Depende de:** E0.2 (U2), E1.6 **Tarefas:** aplicar a revisão R2 (seção 11) no local descoberto em U2; implementar `buildCompanionContext()` com **lista de permissão** de campos (seção 11.2) e redator; injetar `KERNEL_STATUS` calculado pelo app; fallback total sem IA. **Aceite:** teste de snapshot do payload enviado ao OpenRouter (sem nomes, sem valores financeiros, sem texto livre de journal por padrão); com `g7`, o app não chama a IA para continuar a gamificação.

#### E1.8 — Neutralizar mecânicas conflitantes

**Agente:** @dev · **INV:** 10, 11 · **Depende de:** E0.4 **Tarefas:** aplicar as decisões de E0.4 sob a flag: guildas, rankings e parcerias ocultos; plantas sem murchar e sem perda de XP (estado neutro de retomada); coexistência ou ocultação do XP nativo conforme decidido. **Aceite:** com `m2g` ligada, nenhuma tela mostra punição, ranking ou comparação com outras pessoas; com `m2g` desligada, snapshot idêntico ao baseline.

#### E1.9 — Journal curto, exportação e backup

**Agente:** @dev · **INV:** 12 · **Depende de:** E1.5 **Tarefas:** convenções de tags do item 49 (`attr:`, `skill:`, `boss:`, `gat:`, `rota:`, `dist:`, `bio:`, `modo:`, `eng`, `mapa:R<n>`); exportação CSV e Markdown de `m2g_daily_log`, `m2g_xp_ledger`, `m2g_kernel_events` e metadados de missão; lembrete semanal de backup no Conselho. **Aceite:** o arquivo exportado abre em planilha; a exportação não inclui texto livre de G7; instrução de restauração documentada em `docs/m2g/RESTORE.md`.

#### E1.10 — QA ponta a ponta e gate

**Agente:** @qa · **Depende de:** E1.1–E1.9 **Tarefas:** executar o **Anexo F** (checklists das Fases 0 e 1) da doutrina; verificar S1–S7; regressão com flag desligada; exploratório do fluxo G7 e do modo cuidado; emitir o QA gate no formato do framework. **Aceite:** QA gate aprovado. **\[GATE-H1\]:** apresentar ao usuário o que está pronto e o que continua desligado. **XP só é ativado (`xp_activated_at`) depois do baseline de 14 dias e da decisão humana.**

#### E1.11 — Teste dos 5 Pilares no fluxo de PR (processo)

**Agente:** @po e @dev · **INV:** 18 · **Depende de:** E0.1 **Tarefas:** criar/atualizar o template de PR com a checklist do item 73 (P1–P5 + filtro de armadilhas); criar `docs/m2g/PILLAR-TESTS.md`; @po devolve PR sem o teste. **Aceite:** todo PR de feature M2G traz o teste preenchido; nenhuma mudança de produto. *Não ativa nada.*

#### E1.12 — Pacote narrativo e tom (opcional)

**Agente:** @dev, com @po · **INV:** 14, 17, 18, 20, 30, 31 · **Depende de:** E1.1, E1.6, **D-48**, U12, U49, U50 · **Não bloqueia o \[GATE-H1\]**
**Tarefas:**
1. Criar `narrative-pt-BR.ts` com os pacotes `neutro` e `painel` (ADR-18), a partir do glossário 19.2. As leituras oficiais de GABE e MAKER (D-33, decidido) ficam **só no pacote `painel`** e em texto de ajuda; nenhuma lógica depende delas. Mesmas chaves nos dois; nenhuma chave de Kernel, crise ou encaminhamento.
2. `narrativeToneAllowed(kernel, mode)` e `actLabel(phase, inThirtyDayReview)` (8.7.2); configuração `narrative_mode` (padrão conforme D-48).
3. Rótulos de Ato como **texto derivado** da fase: nenhum estado novo, nenhum gate novo.
4. Nome do produto exibido (GABE OS ou o nome do fork) conforme a hierarquia proposta em **D-38** (doutrina); **sem** renomear pacotes, rotas ou tabelas.
5. Prólogo: exibição **opcional e dispensável** (D-49), nunca bloqueante; a linha «Hoje o Arquiteto decide ___» pode abrir o ritual matinal (item 36) quando o tom estiver permitido.
6. Telas do **Altar** e de crise nunca usam o pacote narrativo.
**Aceite:** testes 9.14 (tom, paridade de chaves, números idênticos nos dois modos, hash dos textos de crise); com Kernel em `red` ou `g7` nenhuma tela usa jargão de jogo; com a flag `m2g` desligada, nada muda; nenhuma métrica nova na tela.


### EPIC 2 — Cidadela (Fase 2)

> Antes de detalhar, o @sm lê os itens 15, 17, 28, 38 e 46 da doutrina e escreve cada story com critérios próprios. Este handoff não os transcreve para evitar divergência.

| Story | Escopo | Itens da doutrina |
| --- | --- | --- |
| E2.1 | Estradas (cadeias de hábito) | 17, A.5 |
| E2.2 | Distritos iniciais: Forno, Jardim e Câmara dos Ecos | 15, A.2 |
| E2.3 | Boss Rush: fichas, encontros e contadores (tags `boss:`) | 28–31, A.3, A.4 |
| E2.4 | XP de Engenharia ativo, com teto 25% e 2/dia, e evidência | 25 |
| E2.5 | Conselho semanal completo e radar semanal manual | 38, A.10 |
| E2.6 | Ferramenta de decisão da Revisão de 30 dias | 46, A.11 |
| E2.7 | Dificuldade adaptativa como sugestão (R2) | 74.2 |
| E2.8 | Barra de HP para Épicos e campanhas (R2) | 74.3 |
| E2.9 | Entrevista de fundação M2G (opcional, depois do \[GATE-H1\]) | 18.4, 18.5; detalhe abaixo |

**Detalhe das stories R2 deste Epic:**

#### E2.7 — Dificuldade adaptativa (sugestão)

**Agente:** @dev · **INV:** 07, 25 · **Depende de:** E2.5, E2.6 **Tarefas:** `scale.ts` e testes 9.11; exibir no Conselho a sugestão `raise`/`hold`/`lower` com a razão; confirmação humana obrigatória; registrar a decisão no log do Conselho. **Aceite:** cobertura ≥ 95%; a função nunca aplica mudança sozinha; nenhuma alteração em D/U/F existentes.

#### E2.8 — Barra de HP para Épicos e campanhas

**Agente:** @dev · **INV:** 11, 24 · **Depende de:** E2.3 **Tarefas:** `bossHp` sobre as Metas concluídas do Épico (marcos); barra sempre visível; **sem regeneração**; texto sem tom de perda. **Aceite:** testes 9.7; nenhuma tela mostra HP subindo por atraso.

#### E2.9 — Entrevista de fundação M2G (opcional)

**Agente:** @architect e @dev, com @po · **INV:** 02, 03, 07, 12, 14, 18, 26, 28, 29 · **Depende de:** E0.9, E1.5, E1.7, **\[GATE-H1\]**, **D-40**, **D-41**
**Tarefas:**
1. Fluxo curto de fundação que **coleta** os temas mapeados em 18.5 (valores, pontos fortes, propósito, áreas de foco, metas, hábitos, rotinas, vitórias e lições), como conversa guiada **ou** formulário, conforme D-41 e ADR-17. Sem saúde e sem finanças por padrão.
2. Esquema de extração fixo e validado; progresso e respostas em `m2g_settings.config`, **não** em `user_profiles.preferences`.
3. **Toda entrada de texto livre passa pela detecção G7** antes de qualquer envio à IA (INV-28); o texto de crise é o fixo de `pt-BR.ts` (INV-17).
4. Saída = **propostas `onboarding_draft`** pendentes. O usuário converte cada uma pelos fluxos M2G (D/U/F, atributo e Missão Mínima definidos por ele). Nada ativo ao fim (INV-26).
5. Indicador de progresso **sem XP e sem pressão**; se houver voz narrativa, é a **Voz do Painel** em modo `painel` (INV-31), que nunca cobra nem compara (INV-11, INV-14) e nunca fala pelo Kernel.
6. Se a conversa usar IA, o payload segue D-43 e a minimização de 11.2 (INV-29).
**Aceite:** testes 9.13 (fim da entrevista = 0 itens ativos; G7 durante a entrevista); snapshot do payload; com a flag desligada, o fluxo nativo permanece idêntico; QA exploratório da entrevista em celular.


**Gate de ativação:** \[GATE-H2\] (Revisão de 30 dias com resultado «Continuar»). Uma camada nova por vez; regra anti-configuração do item 54 vale para o desenvolvimento.

### EPIC 3 — Expansão (Fase 3, uma camada a cada 2 semanas)

| Story | Escopo | Observação |
| --- | --- | --- |
| E3.1 | Atributos e skills: níveis, Arquivo após 60 dias sem uso, máximo de 8 skills ativas (10 na Fase 3), radar | Itens 19 e 20 |
| E3.2 | Loja e RP: itens, tipos I–IV, categorias proibidas, preço por tempo | Item 26; exige **D-04** (valor-limite) |
| E3.3 | Mercado: integração com o dashboard financeiro, espera de 48 h acima do valor-limite, orçamento primeiro | Item 15.7; exige **D-04** |
| E3.4 | Terras Externas e Clima como biomas | Itens 16 e 18 |
| E3.5 | Demais distritos da Fase 3 (Salão dos Espelhos, Vínculos, Linguistic Archive, Oficina) | Item 52; o @sm divide |

**Gate:** \[GATE-H3\]. Regra de pessoas: o módulo Vínculos **nunca** atribui XP, nota ou papel de missão a pessoas (INV-10).

### EPIC 4 — Core Questlines (Transe e Voz)

> Conteúdo das questlines é **dado**, não código: importar do texto da doutrina para arquivos de conteúdo (`src/lib/m2g/content/`), sem reescrever, e com selo **\[H\]** (item 55).

| Story | Escopo | Itens |
| --- | --- | --- |
| E4.1 | Workflow do **Gate de Segurança (H0)**: checklist assinado e registrado; **CQ-1 bloqueada** até concluir | 57, INV-13 |
| E4.2 | Motor da skill tree: 7 escolas, 6 perks por escola, Provas com evidência, Pedras de Foco (máximo 2 escolas ativas), nível da escola | 55, 56 |
| E4.3 | CQ-1 — Caminho do Transe (inclui pausa de 14 dias por efeito adverso e contagem de retorno) | 58 |
| E4.4 | CQ-2 — Way of the Voice (inclui repouso vocal de 48 h e Recarga de 24 h) | 59, 60 |
| E4.5 | Atos, Gritos, bestiário e sinergias | 60–63 |
| E4.6 | Economia e métricas das questlines; orçamento de prática ≤ 60 min/dia (transe ≤ 20, voz ≤ 30) | 64, 65, 66 |

**Regras:** uma questline por vez (CQ-1 nas duas primeiras semanas, CQ-2 nas duas seguintes, conforme 66.2); G8 já existe no Kernel (E1.6) e deve receber os sinais de prática; **Prova nunca depende de resultado incontrolável** (item 55, princípio 1). **Gate:** \[GATE-H4\].

### EPIC 5 — Operação contínua (Fase 4)

| Story | Escopo |
| --- | --- |
| E5.1 | Revisão Cartográfica mensal e selos \[H\]→\[O\]→\[V\] com a regra de 3 registros (itens 8.5, 9, A.12, Anexo G) |
| E5.2 | Revisão de Patente a cada 5 níveis gerais **e Rank (E a S)**: `rankPromotionAllowed` (8.7.1), testes 9.14, INV-32. O rank nunca desce e não aparece para ninguém |
| E5.3 | Mapa visual da Cidade como *skin* do Realm (opcional, só depois do restante estável) |
| E5.4 | Endurecimento: offline real, desempenho, acessibilidade, testes e2e, CI |
| E5.5 | Estratégia de sincronização com o upstream (rebase regular de `develop`) |


### EPIC 6 — Earthrealm

> Antes de detalhar, o @sm lê os itens **69–86** da doutrina e **os confere com as decisões D-23 a D-32**.

#### E6.1 — Conteúdo estático e textos fixos

**Agente:** @dev, com @po · **INV:** 14, 17, 22 · **Depende de:** E1.6, GATE-H6 **Tarefas:** importar dos itens 72, 76, 77.2, 78, 80.3 o conteúdo (pilares, regiões, protocolo de encaminhamento, segurança da Forja) para `content/earthrealm/`, **sem reescrever**, com selo \[H\]; textos de saúde e segurança em `pt-BR.ts` com **hash**. **Aceite:** alterar qualquer texto de encaminhamento quebra o teste até aprovação humana.

#### E6.2 — Migration Earthrealm e sync

**Agente:** @architect e @dev · **INV:** 12, 15, 20, 21 · **Depende de:** E1.3 **Tarefas:** aplicar a 8.5.1 (migration, rollback, RLS, sync); atualizar o Migration Log; testar aplicar → reverter → aplicar. **Aceite:** usuário A não lê dados de B; `check` de evidência rejeita fase concluída sem evidência; Altar isolado.

#### E6.3 — Regiões

**Agente:** @dev · **INV:** 10, 18 · **Depende de:** E6.2 **Tarefas:** ficha A.15; ativação **uma região por vez** (≥ 14 dias desde a anterior), exigindo um Boss Real, campanha ou projeto que a justifique; Arquivo após 60 dias sem projeto; `reg:` como tag; Social Fields **sem** campos de pessoa. **Aceite:** não é possível ativar duas regiões no mesmo período; nenhum campo de nota ou XP para pessoas.

#### E6.4 — Boss Real e Ground Check

**Agente:** @dev, com @qa · **INV:** 01, 02, 04, 07, 11, 21, 22, 24 · **Depende de:** E6.2, E2.3, E2.4 **Tarefas:** ficha A.13; fases com evidência (UI e banco); HP derivado; níveis de ameaça com a tabela 77.1; **Protocolo de Encaminhamento** para nível 5 (texto fixo, sinais de alarme, tarefas `care`); Ground Check (`groundCheck`) na criação e a cada fase; limite de 3 ativos e 1 campanha; Fase 1 com primeira ação ≤ 12 min. **Aceite:** vetores 9.7, 9.8, 9.10; o Boss Real **não cria gatilho no Kernel**; com Kernel em `g7`, nenhuma tela do E6 é exibida.

#### E6.5 — Austeridade

**Agente:** @dev · **INV:** 05, 09, 23 · **Depende de:** E6.4, **E3.2 (Loja), GATE-H3** **Tarefas:** `austerityActive` e `shopItemAllowedUnderAusterity`; aviso explicativo na loja; **sem** bloquear gasto de *Recurso necessário*; RP acumulado preservado. **Aceite:** vetores 9.9; nenhuma forma de comprar Piso.

#### E6.6 — Forja Corporal

**Agente:** @dev · **INV:** 04, 13, 18 · **Depende de:** E6.3, E3.1 **Tarefas:** tags `forja:`; **pré-requisito declarado** na missão (rejeita se não cumprido); **Gate de Avaliação** quando houver Boss Real de saúde no segmento; textos de segurança física (80.3); sem skills novas (limite 8/10). **Aceite:** progressão de empurrar/puxar pesado travada com o boss de escápula ativo e sem avaliação registrada; piso de movimento **nunca** gera XP.

#### E6.7 — Altar (registro sem pontos)

**Agente:** @dev · **INV:** 12, 20 · **Depende de:** E6.2 **Tarefas:** tela mínima de presença (S/N) e nota opcional; exportação **fora do padrão**, com opt-in explícito e reversível; fora do Companion, do Kernel e da telemetria. **Aceite:** testes de 9.12; nenhuma referência ao Altar em métricas, radar ou ledger.

#### E6.8 — Campanhas (Reforma) e lista de materiais

**Agente:** @dev · **INV:** 21, 24 · **Depende de:** E6.4, E2.8 **Tarefas:** Épico com fases por **dependência**; **lista de materiais por cômodo** (campo de texto na fase); 100 RP na conclusão do Épico (item 24). **Inventário real: adiado** até haver 3 registros que o justifiquem (54.4) e resposta de U33. **Aceite:** ordem por dependência respeitada; sem inventário implementado.

#### E6.9 — Telemetria, Conselho e exportação

**Agente:** @dev · **INV:** 12, 20 · **Depende de:** E6.4 **Tarefas:** métricas de 84.2; passo novo no Conselho (P-07 da doutrina); exportação CSV/Markdown de Boss Real e fases; **Altar fora**. **Aceite:** exportação abre em planilha; sem evidência sensível em texto livre no Companion.

#### E6.10 — QA ponta a ponta e gate

**Agente:** @qa · **Depende de:** E6.1–E6.9 **Tarefas:** verificar S8–S10 e INV-19 a INV-25; regressão com flag desligada; exploratório do Boss Real de saúde nível 5 em celular; QA gate. **Aceite:** gate aprovado. **\[GATE-H6\]:** apresentar ao usuário o que está pronto e o que continua desligado.

---

### EPIC 7 — Camada cognitiva (opcional, Fase 3 em diante)

> Origem: seção 18. Esta camada **propõe**; o usuário e o Kernel decidem. Todas as stories abaixo ficam **desligadas** até o \[GATE-H7\] (INV-18). Uma story por branch, uma camada nova por vez.

#### E7.1 — Migration de propostas e sync

**Agente:** @architect e @dev · **INV:** 12, 15, 26 · **Depende de:** E1.3, E2.5 **Tarefas:** aplicar a 8.6.3 (migration, rollback, RLS, sync); atualizar o Migration Log; testar aplicar → reverter → aplicar. **Aceite:** usuário A não lê dados de B; sem DELETE; nenhuma ligação com ledger, Kernel ou Altar.

#### E7.2 — Snapshot, redator e `gateProposals`

**Agente:** @dev, com @qa · **INV:** 07, 19, 24, 25, 27, 29 · **Depende de:** E7.1, E2.7 **Tarefas:** implementar 8.6.1 e 8.6.2; testes 9.13; cobertura ≥ 95% em `src/lib/m2g/cognitive/`. **Aceite:** todos os casos de 9.13 verdes; nenhuma dependência de React, Supabase ou relógio do sistema.

#### E7.3 — Chamada à IA com Bloco F e fallback

**Agente:** @architect e @dev · **INV:** 03, 12, 27, 28, 29 · **Depende de:** E7.2, E1.7, E0.5 (D-43), D-14 **Tarefas:** implementar 8.6.4; Bloco F no Prompt Master (11.1); validação de saída; descarte de resposta inválida; registro local de chamadas. **Aceite:** snapshot do payload sem chaves extras; com `g7` a IA não é chamada; sem rede ou sem IA, o Conselho manual funciona.

| Story | Escopo | Observação |
| --- | --- | --- |
| E7.4 | **Revisão semanal assistida:** propostas `weekly_review` ao final do Conselho (E2.5); decisão humana registrada no log do Conselho | Só reduz ou mantém quando Kernel ≠ `none` |
| E7.5 | **Lacuna entre estado atual e ideal:** o **ideal é descrito pelo usuário**; a IA ajuda a dividir em passos pequenos (primeira ação ≤ 12 min) e gera `ideal_state_gap` sobre a Revisão de 30 dias (E2.6) | Sem metas impostas, sem comparação com outras pessoas |
| E7.6 | **Hábitos e prompts de reflexão:** `habit_tweak` sobre as Estradas (E2.1) e `reflection_prompt` curtos, um por vez | INV-25; se surgir dor, trauma ou menção a se machucar, o fluxo para e o Kernel assume |
| E7.7 | **QA ponta a ponta e gate:** verificar S11 e S12 e INV-26 a INV-29; regressão com flag desligada; exploratório do G7 durante o planejamento; QA gate | **\[GATE-H7\]:** apresentar ao usuário o que está pronto e o que continua desligado |

O @sm detalha E7.4 a E7.6 antes de iniciá-las, lendo os itens 38, 46 e 74.2 da doutrina, e confere cada story contra o **Teste dos 5 Pilares** (E1.11).

### EPIC 8 — Sombras (Exército de Sombras, Fase 3)

> Origem: seção 19 e Prólogo 5 e 6. Uma Sombra é uma **capacidade extraída de algo dominado**, que opera sob comando sem esforço contínuo. Tudo aqui fica **desligado** até o \[GATE-H8\] (INV-18). O @sm lê os itens 20, 25, 28, 59.9 e 71 (armadilha 5) da doutrina antes de detalhar.

#### E8.1 — Migration de Sombras e sync

**Agente:** @architect e @dev · **INV:** 12, 15, 33 · **Depende de:** E1.3, E2.3 **Tarefas:** aplicar a 8.7.3 (migration, rollback, RLS, sync), incluindo a coluna `shadow_id` em `m2g_task_meta`; atualizar o Migration Log; testar aplicar → reverter → aplicar. **Aceite:** usuário A não lê dados de B; os `check` do banco rejeitam Sombra Externa sem aprovações e sem evidência; nenhuma ligação com ledger, Kernel ou Altar.

#### E8.2 — Funções puras de Sombra

**Agente:** @dev, com @qa · **INV:** 21, 33 · **Depende de:** E8.1, E2.4 **Tarefas:** `shadows.ts` (8.7.3) e testes 9.14; cobertura ≥ 95%. **Aceite:** teto de Sombras ativas, evidência, autópsia, ritual, patente sequencial e fronteira do Arquivo verdes.

#### E8.3 — Ficha de Sombra e ritual

**Agente:** @dev, com @po · **INV:** 14, 33 · **Depende de:** E8.2 **Tarefas:** ficha (modelo do Prólogo 6) com campos do banco; selo \[H\]/\[O\]/\[V\]; **ritual** fazer à mão → documentar → delegar como três datas em ordem; custo de manutenção em min/semana; botão de Arquivo e de reativação; texto fixo das salvaguardas. **Aceite:** não se salva Sombra sem origem e evidência; a Sombra Externa **não** permite desmarcar as aprovações; nenhum botão executa agente.

#### E8.4 — Extração a partir de boss Contido e Ressurreição

**Agente:** @dev · **INV:** 07, 18, 33 · **Depende de:** E8.3, E2.3 **Tarefas:** a partir de um general **Contido** (item 28), oferecer «Extrair» com a ficha pré-preenchida; o general **continua monitorado** e não ganha status de eliminado; **Ressurreição** exige **autópsia** (qual mecânica falhou, item 34) e passa pelo Teste dos 5 Pilares (item 73) antes de voltar como **missão com Missão Mínima** (nunca como Sombra direta). **Aceite:** nenhuma operação muda um general interno para «derrotado»; Ressurreição sem autópsia é rejeitada.

#### E8.5 — XP de Sombra, manutenção e QA

**Agente:** @dev e @qa · **INV:** 08, 33 · **Depende de:** E8.4, D-36, D-37 **Tarefas:** missão ligada a uma Sombra (`shadow_id`) segue a Engenharia (teto de 25%, 2 por dia, evidência), salvo entrega real do Workfront com evidência (**D-37**); nas Fases 0 e 1 o crédito é **0**, com o bruto registrado; revisão de 60 dias com Arquivo; patentes (Soldado → Cavaleiro → Capitão → Marechal) só **por evidência de operação**; QA ponta a ponta (S14 e INV-30 a INV-33). **Aceite:** testes 9.14; **\[GATE-H8\]:** apresentar ao usuário o que está pronto e o que continua desligado.


---




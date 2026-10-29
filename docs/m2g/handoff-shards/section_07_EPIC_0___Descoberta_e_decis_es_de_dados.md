## 7. EPIC 0 — Descoberta e decisões de dados

**Responsável principal:** @analyst, com @architect. **Saída única:** `docs/m2g/DISCOVERY.md` e `docs/m2g/aiox-conventions.md`. **Nenhuma linha de código de produto neste epic.**

### E0.1 — Reconhecimento do framework aiox-core local

**Agente:** @analyst **Objetivo:** documentar como este framework trabalha neste ambiente, para que o resto do backlog seja convertido corretamente. **Tarefas:**

1. Ler `constitution.md`, `core-config.yaml`, a matriz de autoridade e os templates de story, handoff e QA gate.
2. Registrar em `docs/m2g/aiox-conventions.md`: diretório do framework (`.aiox-core/` ou `.aios-core/`), onde ficam epics e stories, formato exato da story, comandos de agente, regra de quem executa git push e PR, política de branches.
3. Confirmar se o framework gera artefatos para outras IDEs e CLIs e se isso afeta o repositório (arquivos em `.claude/`, `.codex/` e similares). **Aceite:** documento criado; nenhuma suposição sem fonte local; divergências deste handoff apontadas.

### E0.2 — Auditoria do repositório LifeOS

**Agente:** @analyst **Objetivo:** responder U1 a U15 com evidência (caminho do arquivo e trecho). **Comandos sugeridos** (a partir da raiz do clone; adapte conforme necessário):

```bash
git log --oneline | head -30 && git branch -a
cat package.json && ls src src/lib src/stores src/pages
cat src/lib/feature-flags.ts
grep -rniE 'xp|level|streak|wilt|withered|garden' src --include=*.ts --include=*.tsx -l
grep -rniE 'system prompt|systemPrompt|role: .system|openrouter' src backend -l
ls sql sql/migrations supabase supabase/migrations 2>/dev/null
grep -rniE 'guild|leaderboard|partner|junction' src -l
grep -rniE 'serviceWorker|workbox|registerSW' src public vite.config.ts -l
grep -rniE 'export.*(csv|json)|papaparse' src -l
grep -rniE 'analytics|sentry|posthog|gtag|telemetry' src index.html -l
grep -rniE 'Notification|pushManager' src -l
ls src/lib/*sync* 2>/dev/null; grep -rn 'tables' src/lib/*sync* 2>/dev/null | head -40
find . -name '*.test.*' -not -path './node_modules/*' | wc -l
ls .github .github/workflows 2>/dev/null
cat AUDIT_REPORT.md | head -150
grep -rniE 'random|Math\.random|loot|drop|crate|chest|gacha|raffle|rarity' src -l
grep -rniE 'expires|expir|countdown|deadline.*quest|timeLimit' src -l
grep -rniE 'equipment|inventory|item_slot|backpack' src -l
grep -rniE 'attachment|upload|storage\.from|file.*input' src -l
```

**Aceite:** `DISCOVERY.md` com uma resposta por incógnita (U1–U15), cada uma com caminho de arquivo e nível de confiança. **Inclui U16–U35** (seção 16.5, que também traz U32–U35 do Earthrealm) **e U36–U47** (seção 18.6, onboarding nativo e camada cognitiva) **e U48–U51** (seção 19.6, camada narrativa).

### E0.3 — Baseline técnico

**Agente:** @dev **Tarefas:** `npm ci`, `npm run build`, lint, `npx tsc --noEmit`, `npx vitest run`. Registrar resultados (verde, vermelho, erros preexistentes) em `docs/m2g/BASELINE-TECNICO.md`. Criar a branch `develop` se não existir, seguindo o `DEVELOPMENT.md`. **Aceite:** erros preexistentes catalogados para que nenhuma story seja culpada por falhas antigas.

### E0.4 — Mapa de colisões doutrina × LifeOS

**Agente:** @architect **Objetivo:** para cada mecânica do LifeOS que contradiz um invariante (plantas que murcham, perda de streak, guildas, rankings, módulo Junction, stats próprios, XP próprio), decidir entre **desligar**, **reformular** ou **coexistir**, com o ponto exato do código a alterar. **Aceite:** tabela de colisões em `DISCOVERY.md` com decisão e esforço estimado por item; INV-10 e INV-11 cobertos.

### E0.5 — Decisão de dados e privacidade

**Agente:** @architect **Objetivo:** decidir e registrar em ADR:

1. Supabase próprio **ou** modo local (Flask/SQLite)? Considerar o que o `LOCAL_MODE.md` diz que não é migrado.
2. O que exatamente é enviado ao OpenRouter hoje (payload real), e qual redação/minimização aplicar (INV-12).
3. Quais dados do M2G ficam **fora** do app (por exemplo, registros mais sensíveis do Boss Rush), conforme item 50.
4. Estratégia de backup e exportação semanal (plano B). 
5. **Provedor de IA para entrevista e planejamento** (D-43): o que a entrevista nativa envia hoje (U39), se o payload pode ser minimizado ou se a entrevista M2G deve rodar **sem IA** ou com modelo local (Ollama, LM Studio; ver 16.4 item 8), mantendo respostas sensíveis na máquina (INV-12, INV-29).
**Aceite:** ADR assinado pelo @architect; pergunta objetiva ao usuário para o que for decisão humana.

### E0.6 — Relatório e ajuste do backlog

**Agente:** @pm, com @po **Tarefas:** consolidar E0.1–E0.5, ajustar as estimativas, transformar os Epics E1–E5 em stories nativas do framework e apresentar o relatório. **Aceite:** relatório entregue ao usuário. **\[GATE-H0\]: nenhuma story do E1 inicia sem aprovação explícita.**

### E0.9 — Verificação do onboarding nativo e do repositório conceitual

**Agente:** @analyst, com @architect · **Depende de:** E0.1, E0.2 · **Entra no relatório do \[GATE-H0\]**
**Objetivo:** transformar o relato secundário da seção 18 em fatos verificados no **fork local** e decidir, com evidência, o que o M2G reaproveita do onboarding nativo e do repositório `danielmiessler/LifeOS`.
**Tarefas:**
1. Localizar no fork os arquivos relatados (lista em 18.2) e comparar o commit do fork com `3009bf6`. Registrar o que mudou. Responder **U36 a U44** e **U47** com caminho e trecho.
2. Extrair, **somente para análise** (não para o produto): o esquema JSON da extração, a função de merge, os limiares de cobertura e o que a materialização grava. Registrar em `docs/m2g/ONBOARDING-NATIVO.md`, com **resumo em palavras próprias** (sem colar prompts nem listas de perguntas). Reconstruir a sequência de perguntas da fase Life apenas como mapa de **temas**.
3. Confirmar ou refutar **cada colisão de 18.4** (C1 a C7) e o mapa de destinos de 18.5, com esforço estimado.
4. Ler o repositório `danielmiessler/LifeOS` (README, **licença**, estrutura de pastas, o que é documento e o que é código) e responder **U46**. Registrar em `docs/m2g/REPO-CONCEITUAL.md`. **Não copiar** código nem texto. Se a licença for desconhecida ou restritiva, registrar e escalar (D-42). A Calibração (seção 21) traz uma leitura **prévia, só do README**; ela **não substitui** esta tarefa. Responder também **U56 a U62** (21.6).
5. Responder **U45** (revisão semanal já existente no LifeOS) e propor com @architect: reaproveitar `SetupDialogue` ou formulário próprio (D-41, ADR-17).
**Aceite:** `DISCOVERY.md` com U36–U47 respondidas e com nível de confiança; os dois documentos acima criados; nenhuma linha de código de produto; nenhum prompt ou texto externo colado no repositório.


---


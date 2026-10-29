## 9. Vetores de teste (obrigatórios na suíte vitest)

Todos foram conferidos à mão contra a fórmula da doutrina em 28/10/2026.

### 9.1 XP — `computeXp(D, U, F)`

| D | U | F | XP esperado | Origem |
| --- | --- | --- | --- | --- |
| 10 | 10 | 10 | 1 | mínimo (item 23) |
| 100 | 100 | 70 | 170 | máximo (item 23) |
| 100 | 100 | 100 | 170 | F efetivo limitado a 70 |
| 10 | 20 | 30 | 3 | item 23 |
| 30 | 40 | 50 | 18 | item 23 |
| 60 | 60 | 50 | 54 | item 23 |
| 70 | 60 | 70 | 71 | item 23 |
| 80 | 90 | 60 | 115 | item 23 |
| 20 | 30 | 30 | 8 | item 27 |
| 50 | 50 | 40 | 35 | item 27 |
| 30 | 40 | 40 | 17 | item 27 |
| 30 | 30 | 30 | 12 | item 27 |
| 30 | 30 | 20 | 11 | perk P1 (56.1) |
| 40 | 30 | 30 | 16 | perk P2 |
| 50 | 40 | 40 | 28 | perk P3 |
| 60 | 40 | 50 | 36 | perk P4 |
| 70 | 50 | 50 | 53 | perk P5 (caso de half-up: 52,5) |
| 80 | 50 | 60 | 64 | perk P6 |

**Erros esperados:** D, U ou F fora de 10–100, não inteiros ou `NaN` devem lançar erro.

### 9.2 Níveis — `levelFromXp`

| XP | Base | Nível |
| --- | --- | --- |
| 99 / 100 | 100 | 0 / 1 |
| 900 | 100 | 3 |
| 2.500 | 100 | 5 |
| 10.000 | 100 | 10 |
| 22.500 | 100 | 15 |
| 40.000 | 100 | 20 |
| 49 / 50 | 50 | 0 / 1 |
| 450 | 50 | 3 |
| 1.250 | 50 | 5 |
| 3.200 | 50 | 8 |
| 7.200 | 50 | 12 |
| 12.800 | 50 | 16 |

### 9.3 RP — `computeRp`

| Caso | RP |
| --- | --- |
| Sem mãe, diária, qualquer XP | 1 |
| Filha diária ou semanal, qualquer XP | 1 |
| Sem mãe, não diária: XP 30 / 31 / 70 / 71 / 120 / 121 | 5 / 10 / 10 / 25 / 25 / 50 |
| Filha, não diária nem semanal: XP 50 / 51 / 90 / 91 / 140 / 141 | 5 / 10 / 10 / 25 / 25 / 50 |
| Conclusão de Épico (sem mãe) | 100 |
| Missão-filha marcada como conclusão de Épico | **erro** |
| Dia do item 27 (cinco missões) | XP total 126 e RP total 13 |

### 9.4 Loja — `shopPrice`

| Custo (R$) | Tipo | Estoque | Preço (RP) |
| --- | --- | --- | --- |
| 80 | I | 1 | 40 |
| 150 | II | 1 | 150 |
| 60 | III | 4 | 15 |
| 200 | IV | 1 | 400 |
| 120 | IV | 1 | 240 |
| 39,90 | III | 1 | 40 (custo arredondado para 40) |
| 118,98 | III | 1 | 120 |

### 9.5 Outras regras

- `bossBonus`: 54 → 14 (13,5 half-up); 71 → 18; 8 → 2.
- `splitXp(54, true)` → 38 e 16 (soma 54); `splitXp(54, false)` → 54 e 0.
- `engineeringCredit`: semana com 120 de XP não engenharia e 0 creditado → permite até 40; bruto 55 → crédito 40; terceira missão de engenharia no dia → 0.
- Recalibração: aumentar D, U ou F após a criação → **rejeitado**; reduzir → aceito e `*_initial` preservado.
- Medo ≥ 70 na criação → exige escolher "Dividir" ou "Apoiar" antes de salvar.
- Overclock Falso: 7 missões com D ≥ 60 no dia → evento; 6 → nenhum.
- Loja: criar item com categoria proibida → **rejeitado** (um teste por categoria).

### 9.6 Kernel — testes de fronteira

| Caso | Resultado esperado |
| --- | --- |
| 14 dias com média de Clima 3,0 | G1 dispara |
| 14 dias com média 3,1 | G1 não dispara |
| 5 noites com 4,9 h | G2 dispara |
| 4 noites com 4,9 h | G2 não dispara |
| 5 noites com exatamente 5,0 h | G2 não dispara ("menos de 5 h") |
| 5 episódios de impulso / 4 episódios | G3 dispara / não dispara |
| 3 tentativas falhas de reduzir / 2 | G3 dispara / não dispara |
| 7 dias com 2+ Pisos falhados / 6 dias | G5 dispara / não dispara |
| Medo 70 na mesma missão por 14 dias / Medo 65 | G6 dispara / não dispara |
| Sobrevivência por 8 dias / 7 dias | G6 dispara / não dispara |
| Efeito adverso de transe por 8 dias / 7 dias | G8 dispara / não dispara |
| Rouquidão por 15 dias / 14 dias | G8 dispara / não dispara |
| G1 isolado | `yellow` |
| G1 + G2 | `red` |
| G4 isolado | `red` |
| G8 + G5 | `red` |
| G7 com qualquer combinação, inclusive sem dados | `g7` |
| Janela vazia, sem G7 | `none` (ausência de dados não é gatilho) |


### 9.7 — `bossHp(total, done)`

| total | done | remaining | pct |
| --- | --- | --- | --- |
| 4 | 0 | 4 | 100 |
| 4 | 1 | 3 | 75 |
| 3 | 1 | 2 | 67 |
| 3 | 3 | 0 | 0 |
| 0 | 0 | — | **erro** |
| 3 | 4 | — | **erro** |

### 9.8 — Ameaça, RP intrínseco e evidência

| Caso | Resultado |
| --- | --- |
| `threatBonus` 1/2/3/4/5 | 10 / 25 / 50 / 100 / **0** |
| Missão `intr` diária, XP 11 | RP **1** |
| Missão `intr` não diária (Prova), XP 54 | RP **0** |
| Missão `intr` com `isEpicCompletion` | RP **0** |
| Missão normal (sem `intr`), mesmos dados | RP pela tabela 24 (sem regressão) |
| Modo `part12` | Comportamento idêntico ao 8.2 original |
| Concluir fase de Boss Real sem evidência | **Rejeitado** (UI e banco) |
| Tarefa de cuidado de Boss Real nível 5 concluída | Ledger `kind='care'`, XP normal, **bônus 0** |

### 9.9 — Austeridade

| Caso | Resultado |
| --- | --- |
| Boss financeiro `ativo` | Ativa |
| Boss financeiro `em_alerta` | Ativa |
| Boss financeiro `dormente` ou `derrotado` | Não ativa |
| Só boss não financeiro `ativo` | Não ativa |
| Item R$ 0 (preço por tempo) com austeridade | Permitido |
| Item R$ 10 com austeridade | **Negado** |
| Categoria proibida (INV-05), com ou sem austeridade | **Negada** |
| Gasto de *Recurso necessário* de um boss | **Não passa pela loja** (sem bloqueio) |

### 9.10 — `groundCheck`

| Caso | Resultado |
| --- | --- |
| Tudo OK | green |
| Sem evidência definida | red (G-1) |
| Precisa de profissional, não identificado | red (G-4) |
| Custa um piso | red (G-5) |
| Risco físico sem salvaguarda | red (G-6) |
| Ameaça 5 de saúde sem encaminhamento | red (G-7) |
| Primeira ação de 20 min | yellow (G-8) |
| Custo não declarado | yellow (G-2) |
| Vermelho + amarelo | red |

### 9.11 — `suggestScale`

| Caso | Ação |
| --- | --- |
| I3 = [91, 92, 95, 93], Kernel `none` | raise |
| I3 = [91, 92, 95, **90**] | hold (90 não é > 90) |
| I3 = [91, 92, 95, 93], Kernel `yellow` | hold |
| I3 = [91, 92, 95, 93], 1 dia de Sobrevivência | hold |
| Já subiu nesta revisão | hold |
| I3 = [80, 70, 49, 48] | lower |
| I3 = [80, 70, 49, 50] | hold (50 não é < 50) |
| Menos de 4 semanas de dados | hold |

### 9.12 Outros testes obrigatórios

- **Altar:** completar um registro **não** cria linha em `m2g_xp_ledger`; a exportação padrão **não** o inclui; o snapshot do payload do Companion **não** o inclui; o Kernel **não** o lê.
- **Aleatoriedade:** lint ou teste falha se `Math.random` aparecer em `src/lib/m2g/`.
- **Expiração:** nenhuma missão M2G aceita `expires_at` por horário.
- **HP:** não existe operação que aumente `remaining` por falta ou atraso.
- **Textos de encaminhamento (INV-22):** teste de hash nas chaves de saúde e segurança.
- **Limites:** criar o 4º Boss Real ativo → bloqueado com mensagem (parâmetro, D-25).

---

### 9.13 Camada cognitiva e entrevista (INV-26 a INV-29)

| Caso | Resultado |
| --- | --- |
| `gateProposals` com `kernel='g7'`, qualquer proposta | Todas rejeitadas (`g7`) |
| `kernel='yellow'` com proposta `raise` | Rejeitada |
| `kernel='red'` com proposta `add` (Épico novo) | Rejeitada |
| `kernel='none'`, `mode='sobrev'`, proposta `raise` | Rejeitada |
| `kernel='none'`, `mode='normal'`, 1 `raise` | Permitida |
| Segunda `raise` na mesma revisão | Rejeitada (INV-25) |
| `kernel='yellow'` com `lower`, `hold` e `reflect` | Permitidas |
| Proposta com D/U/F no `payload` | Rejeitada (INV-07, INV-26) |
| Proposta que custa um Piso | Rejeitada (R-P3) |
| 3 propostas pendentes e uma nova | Nova rejeitada (`too_many_pending`) |
| Aceitar proposta `onboarding_draft` | Abre o formulário de missão preenchido; **nenhuma missão criada** até confirmar |
| Fim da entrevista de fundação | **0** missões, hábitos ou tarefas ativos criados |
| Snapshot do payload enviado à IA | Contém somente as chaves de `CognitiveSnapshot`; falha se aparecer outra chave |
| Títulos com e-mail, telefone ou nome próprio | Removidos por `redactSnapshot` |
| Texto de crise digitado na **entrevista** ou no planejamento | G7 dispara **antes** de qualquer chamada à IA (INV-28) |
| IA indisponível ou resposta inválida | Nenhuma proposta; Conselho manual intacto |
| Flag `m2g` desligada | Onboarding nativo idêntico ao baseline |
| `Math.random` em `src/lib/m2g/cognitive/` | Lint falha (INV-19) |


### 9.14 Camada narrativa, Rank e Sombras (INV-30 a INV-33)

| Caso | Resultado |
| --- | --- |
| `rankForLevel` 0 / 4 / 5 / 9 / 10 / 14 | E / E / D / D / C / C |
| `rankForLevel` 15 / 19 / 20 / 24 / 25 / 100 | B / B / A / A / S / S |
| `rankForLevel` negativo, não inteiro ou `NaN` | **erro** |
| Rank E, nível 5, Revisão feita, Kernel sem alerta | permitido, alvo D |
| Rank E, nível 5, Revisão **não** feita | negado (`review_pending`); rank exibido continua E |
| Rank E, nível 5, Revisão feita, Alerta Vermelho aberto | negado (`kernel_red`) |
| Rank D, nível calculado E (qualquer causa) | negado (`no_change`); rank **nunca desce** |
| Rank A, nível 25, Revisão feita | permitido, alvo S |
| `narrativeToneAllowed`: `painel` com `none` / `yellow` | verdadeiro / verdadeiro |
| `narrativeToneAllowed`: `painel` com `red` / `g7` | falso / falso |
| `narrativeToneAllowed`: `neutro` com `none` | falso |
| `actLabel` fases 0 a 4 | O Despertar · Treino Secreto · A Cidade Urbanizada · A Forja e os Portões · A Ascensão |
| `actLabel` com Revisão de 30 dias aberta | A Primeira Dungeon |
| Pacote `painel` × pacote `neutro` | Mesmas chaves (teste de paridade); nenhuma chave de crise, Kernel ou encaminhamento |
| `computeXp`, `computeRp` e Kernel nos dois modos | Resultados **idênticos** |
| Textos de crise renderizados nos dois modos | Idênticos (hash) |
| Tela do Altar | Não usa o pacote narrativo |
| Criar a 6ª Sombra ativa (teto 5) / a 5ª | Negada (`max_active`) / permitida |
| Sombra sem evidência | Negada (`no_evidence`) e rejeitada pelo banco |
| Ressurreição sem autópsia | Negada (`autopsy_required`) e rejeitada pelo banco |
| Sombra Externa com qualquer aprovação em `false` | Rejeitada (função e `check` do banco) |
| Ritual: delegar sem documentar / documentar sem fazer à mão | Inválido (função e banco) |
| Ritual na ordem fazer → documentar → delegar | Válido |
| `canPromoteShadow` soldado → capitão (pula degrau) | Negado |
| `canPromoteShadow` soldado → cavaleiro sem evidência / com evidência | Negado / permitido |
| `shadowXpAllowed` fase 0, 1 / fase 2 | falso / verdadeiro |
| Missão de Sombra na Fase 1 | Crédito 0; `engineering_raw` registrado |
| `shadowStatus` 59 dias / 61 dias | ativa / arquivada (60 dias: **confirmar a fronteira do item 20**, D-36) |
| Reativar Sombra arquivada | Permitido, com nova `last_review_on` |
| Extrair de general Contido | Ficha criada; status do general **inalterado**; nenhuma operação o marca como derrotado |
| Gasto, mensagem ou ação irreversível por Sombra Externa | O app não executa nada: só exibe a ficha e as aprovações travadas |


---




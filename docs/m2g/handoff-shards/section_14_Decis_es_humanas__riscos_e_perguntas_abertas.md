## 14. Decisões humanas, riscos e perguntas abertas

### 14.1 Decisões que dependem do usuário

*As decisões D-16 a D-22 (paridade) e **D-23 a D-32 (Earthrealm e game design, R2)** estão listadas na seção 16.10, logo abaixo de D-22. **D-40 a D-47 (onboarding e camada cognitiva)** estão na seção 18.8. **D-33 a D-39 (Prólogo, numeração da doutrina R3)** e **D-48 a D-51 (camada narrativa)** estão na seção 19.8. **D-52 a D-63 (Atlas)** estão na seção 20.3 e **D-64 a D-66 (Calibração do LifeOS-Harness)** na seção 21.5.*

| ID | Decisão | Bloqueia |
| --- | --- | --- |
| D-01 | Supabase próprio ou modo local (Flask/SQLite) | E1.3 |
| D-02 | Quais dados sensíveis ficam **fora** do app (por exemplo, registros do Boss Rush) | E1.3, E2.3 |
| D-03 | Pasta e numeração de migrations (U4) | E1.3 |
| D-04 | Valor-limite de compra em R$ (item 15.7, ainda em branco na doutrina) | E3.2, E3.3 |
| D-05 | Arredondamento da divisão 70/30 entre atributos (proposta: primário half-up, secundário = restante) | E1.2 |
| D-06 | Teto de Engenharia calculado na conclusão, sem ajuste retroativo; semana começando na segunda | E1.2, E2.4 |
| D-07 | Preço da Loja: custo arredondado para cima à próxima dezena **com** centavos e preço final em RP inteiro half-up | E3.2 |
| D-08 | Quantos Pisos falhados contam para a regra «4 dias em 7» (proposta: 2 ou mais) | E1.5 |
| D-09 | Mínimo de dias registrados para avaliar G1 (proposta: 7) | E1.6 |
| D-10 | Onde guardar contatos de confiança e profissional de referência (proposta: configuração do usuário protegida por RLS) | E1.6 |
| D-11 | Escopo e lista de termos da detecção textual de G7 (journal e chat) | E1.6 |
| D-12 | Divergência de arredondamento da doutrina (`round()` do item 23 versus «para cima no 0,5» do 56.1): adotar half-up | E1.2 |
| D-13 | Para cada mecânica conflitante do LifeOS: desligar, reformular ou coexistir | E1.8 |
| D-14 | Texto final do Prompt Master R2 | E1.7 |
| D-15 | Data real de início da Fase 0 (`baseline_start`) | E1.5, GATE-H1 |

### 14.2 Riscos

| Risco | Mitigação |
| --- | --- |
| **Procrastinação organizada:** construir ferramenta em vez de usar o sistema | Gates, stories pequenas, INV-18, regra dos 20% |
| Falso senso de segurança: o app não substitui profissional de saúde | Textos fixos do Kernel; guardrail 1 da doutrina; nenhuma linguagem diagnóstica |
| Agentes alterarem textos de crise ou limiares | Teste de hash (E1.6), INV-17, revisão humana |
| Sync offline não suportar tabelas novas | Descoberta em U8 e escalonamento ao @architect |
| Prompt do Companion viver no backend | ADR-10; U2 resolvido no Epic 0 |
| Vazamento de dados sensíveis ao OpenRouter | E0.5, lista de permissão e redator (11.2) |
| Upstream pequeno e imaturo; divergência futura | Módulo isolado (ADR-01); E5.5 |
| Tamanho do código (126 mil linhas) dificultar mudanças seguras | Tabelas satélites, flag, testes de regressão do baseline |
| Ambiguidades da doutrina resolvidas silenciosamente por um agente | Marcar **\[D-nn\]** e perguntar; nunca decidir sozinho |
| **Cuidado urgente travado por fase** (dente, escápula) | Ficha A.13 em papel já na Fase 0; E6 não é pré-requisito do cuidado |
| **Superjustificação:** RP em atividades que o usuário já valoriza | INV-19, D-23, métrica de adesão no mês 3 |
| **Evidência vira burocracia** | Fase 1 do Boss Real ≤ 12 min; evidência como descrição, não anexo |
| **Vazamento de dado de saúde, financeiro ou religioso ao OpenRouter** | Lista de permissão (11.2), redator, INV-20 |
| **Austeridade punitiva ou vista como castigo** | Texto explicativo, não bloqueia gasto necessário, RP preservado |
| **Conflito com mecânicas nativas** (quests com expiração, drops) | U32/U34, INV-24, decisão D-13 estendida |
| **Excesso de camadas** (7 regiões) | Uma região por 2 semanas; limite de 3 bosses; INV-18 |
| **Altar tratado como "missão"** | INV-20; sem sliders; sem ledger |
| **Dependência de relato secundário** (handoff de estratégia sobre o commit `3009bf6`; repositório conceitual não lido) | E0.9 verifica tudo; nada vira requisito antes disso |
| **Licença ou atribuição do repositório conceitual desconhecida** | E0.9 registra a licença; padrões reescritos, sem copiar código ou texto; D-42 |
| **Entrevista envia respostas livres, saúde e finanças ao provedor de IA** | INV-28, INV-29, D-41, D-43, E0.5; entrevista M2G sem saúde e sem finanças por padrão |
| **Materialização automática cria dezenas de itens sem D/U/F e sem Missão Mínima** | INV-26; propostas pendentes; limite de 3 pendentes (D-44) |
| **IA de planejamento aumenta carga com o usuário em risco** | INV-27; `gateProposals` determinístico; testes 9.13 |
| **Camada cognitiva vira mais um sistema a construir** (procrastinação organizada) | Epic 7 só depois do \[GATE-H2\] e com Conselho manual em uso; regra dos 20%; INV-18 |
| **Contexto cruzado entre fases vaza para a IA** (`user_profiles.preferences`) | ADR-17; estado do M2G em `m2g_settings.config`; snapshot fixo |
| **Tom de NPC pressiona** (guerreiro, mercador) | Tom revisado no E2.9; INV-11 e INV-14; NPC nunca fala pelo Kernel |
| **Narrativa vira mecânica escondida** (XP, rank ou penalidade inventados em texto, ou figura sem regra) | INV-30; glossário 19.2; Pilar 5; teste de paridade de chaves e de números idênticos |
| **Tom de jogo durante crise** | INV-31; `narrativeToneAllowed`; Bloco E não é injetado com Kernel em `red` ou `g7`; textos de crise fora do pacote |
| **Rank vira pressão ou ranking** | INV-32 e INV-10; rank nunca desce nem é exibido a outras pessoas; sem rank social |
| **Sombra vira dependência ou age em nome do usuário** (dinheiro, mensagens, ações irreversíveis) | INV-33; aprovações travadas no banco; o app não executa agentes (D-51) |
| **Necromante Preguiçoso:** delegar o que deveria treinar | Ritual fazer à mão → documentar → delegar, validado em função e no banco |
| **Acúmulo de Sombras** (manutenção invisível) | Teto de 5 (D-36), custo em min/semana na ficha, Arquivo em 60 dias |
| **Texto autobiográfico e nome pessoal em fork público** | D-49; o texto fica local ou fora do repositório público; INV-12 |

---


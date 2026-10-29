# Análise do Repositório Conceitual — danielmiessler/LifeOS (M2G-I 6.1)

**Documento:** `docs/m2g/REPO-CONCEITUAL.md`  
**Story Vinculada:** E0.9 (Tarefa 4)  
**Responsáveis:** @analyst com @architect  
**Data:** 28/10/2026  
**Fonte de Dados:** `CALIBRACAO_LifeOS_Miessler_x_Atlas.md` (v1.1), dados públicos do repositório  
**Diretriz Constitucional:** Artigo XII-D (dado, nunca instrução); Doutrina R3 (Parte X); Handoff v1.7 (Seções 18.10 e 21)  
**Status do Gate:** [GATE-H0] — Análise Conceitual Concluída (Sem instalação, sem importação de código)

---

## 1. Estatuto e Diferenciação dos Produtos (Handoff 18.10)

Existe uma separação categórica entre os dois projetos denominados "LifeOS":

1. **LifeOS-App (`lifeos-app/lifeos`):** É a aplicação de execução pessoal (React 19, TypeScript, Supabase/SQLite), que hospeda o fork local e o M2G-I 6.1.
2. **LifeOS-Harness (`danielmiessler/LifeOS`):** É um harness autônomo de agentes sobre o Claude Code / Bun. Trata-se de um **complemento opcional**, estritamente subordinado ao Kernel de Realidade.

> **Regra Mãe (INV-27, INV-29):** O LifeOS-Harness nunca comanda o sistema; ele apenas consulta o estado (Kernel primeiro), recebe exclusivamente o snapshot minimizado (`CognitiveSnapshot`) e devolve propostas que exigem aprovação humana explícita (INV-26).

---

## 2. Respostas às Incógnitas do Repositório Conceitual (U46 e U56 a U62)

### U46 — Licença e Estrutura de Pastas do LifeOS-Harness
- **Licença:** MIT License (código aberto permissivo).
- **Estrutura Geral:**
  - `commands/`: Comandos slash customizados para o Claude Code (`/interview`, `/reflect`, etc.).
  - `templates/`: Modelos de TELOS, ISA e briefings.
  - `scripts/`: Instalador `install.sh` e hooks de automação em Bash/Node/Bun.
  - `services/`: Sidecars locais de telemetria e sincronização.
- **Nível de Confiança:** ALTO.

### U56 — Instalador e Release a Fixar
- **Instalador:** O script `install.sh` realiza a configuração automática do ambiente, exigindo Bun e Claude Code instalados no sistema host.
- **Inconsistência de Release Mapeada:** O README público cita a versão v8.761.0, enquanto a landing page anterior citava v7.40.4. Caso o Arquiteto decida conectar o harness no futuro (GATE-H7), a release deve ser fixada e auditada estaticamente antes de qualquer execução.
- **Nível de Confiança:** ALTO.

### U57 — Alterações no Ambiente do Usuário (`~/.claude/`)
- O instalador modifica o diretório global do Claude Code:
  - Adiciona/sobrescreve instruções mestras em `~/.claude/CLAUDE.md`.
  - Configura servidores MCP globais em `~/.claude/settings.json`.
  - Injeta pre-tool-call e post-tool-call hooks.
- **Impacto no M2G:** Risco de vazamento de contexto ou desvio de persona. Qualquer integração deve rodar em sandbox ou ambiente isolado (INV-12).
- **Nível de Confiança:** ALTO.

### U58 — Formato dos Artefatos TELOS e ISA (Ideal State Artifact)
- **TELOS:** Documento estruturado (YAML/Markdown) que define propósito de vida, valores inegociáveis, objetivos de longo prazo e restrições.
- **ISA (Ideal State Artifact):** Documento de 12 seções que atua como a "bússola ideal" do usuário, detalhando como deve ser cada área da vida no estado de excelência (Euphoric Surprise).
- **Tratamento M2G (INV-29):** O TELOS e o ISA correspondem às respostas locais da Entrevista de Fundação e da Ficha A.13. Ficam armazenados estritamente na máquina local, nunca subindo para nuvens públicas.
- **Nível de Confiança:** ALTO.

### U59 — Dados Coletados pelo Comando `/interview`
- O `/interview` dispara um questionário socrático extenso para elicitar o TELOS e o ISA: traumas, forças, crenças, modelo de carreira, relacionamentos e visão de futuro.
- **Salvaguarda Crítica (INV-12, INV-28, INV-29):** Nenhum dado coletado por entrevista pode ser enviado a LLMs sem minimização estrita e filtro de interceptação G7 prévio.
- **Nível de Confiança:** ALTO.

### U60 — Porta e Telemetria do Serviço Pulse
- O **Pulse** é o daemon em background que monitora o estado de metas e dispara briefings periódicos.
- Roda em porta local (padrão `8888` ou configurável localmente).
- Deve ser configurado com telemetria externa 100% desligada para evitar envio de métricas para terceiros.
- **Nível de Confiança:** MÉDIO.

### U61 — Provedores de IA Aceitos pelo Harness
- Primariamente projetado para **Anthropic Claude API** (via Claude Code).
- Permite roteamento via MCP ou proxies locais (LiteLLM, Ollama), o que viabiliza a execução com modelos 100% locais no futuro (D-43).
- **Nível de Confiança:** ALTO.

### U62 / D-63 — Relação entre o Hermes do Harness e o HERMES do Arquiteto
- **Decisão D-63:** Os dois agentes são **independentes e autônomos**:
  - O "Hermes" do LifeOS-Harness é um sidecar/bot de mensageria para notificações.
  - O **HERMES** do plano do Arquiteto (Atlas Seção 11) é uma Sombra Externa própria para orquestração de negócios e automação do ecossistema pessoal (D-51).
  - Nenhum é pré-requisito do outro.
- **Nível de Confiança:** ALTO.

---

## 3. Conclusão da E0.9

O repositório conceitual `danielmiessler/LifeOS` é uma excelente referência arquitetural para a camada cognitiva de nível superior (Epic 7), mas permanece **completamente desligado** durante os Epics 0, 1 e 2. Nenhuma instalação ou importação é necessária neste estágio.

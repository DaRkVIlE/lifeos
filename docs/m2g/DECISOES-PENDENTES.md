# Consolidação de Decisões Humanas Pendentes (M2G-I 6.1)

**Documento:** `docs/m2g/DECISOES-PENDENTES.md`  
**Story Vinculada:** E0.6  
**Responsável:** @pm com @architect  
**Data:** 28/10/2026  
**Status:** Submetido para deliberação do Arquiteto no [GATE-H0]

---

## 1. Decisões Críticas de Alto Impacto (Bloqueios de Longo Prazo)

As quatro decisões abaixo são as mais críticas do roadmap e governam a ativação de fases futuras:

| ID | Tema | Contexto de 2 Linhas | Opções Disponíveis | Default do Handoff | O que Bloqueia |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **D-04** | **Valor-Limite de Compra da Loja** | O limite de compra com espera obrigatória de 48h (itens 15.7 e 51 da doutrina) está em branco ("R$ ___"). | A) R$ 100<br>B) R$ 200<br>C) R$ 500<br>D) Definir valor customizado | **R$ 200** (provisório) | **Bloqueia a Loja (E3.2) e o Mercado (E3.3)** no [GATE-H3]. |
| **D-42** | **Licença e Uso do LifeOS-Harness** | Avaliação do uso de `danielmiessler/LifeOS` como harness complementar opcional. | A) Usar apenas como referência conceitual (sem código)<br>B) Instalar sidecar isolado em Docker<br>C) Não adotar | **Opção A** (apenas referência conceitual, sem código) | **Bloqueia o Epic 7 e o [GATE-H7]**. |
| **D-43** | **Provedor de IA para Entrevista e Planejamento** | O onboarding e planejamento M2G exigem definição sobre processamento de dados na nuvem vs local. | A) 100% Local (sem IA ou via Ollama/LM Studio local)<br>B) Nuvem via OpenRouter com payload minimizado (CognitiveSnapshot) | **Opção A** (local para privacidade total, INV-12/29) | **Bloqueia a Entrevista M2G (E2.9) e Epic 7**. |
| **D-65 / U63** | **Sistema Operacional do Arquiteto** | O Arquiteto opera em ambiente Windows (com shell PowerShell), enquanto scripts nativos do harness usam Bash/Linux. | A) Windows 11 Nativo com PowerShell e Node/Electron<br>B) WSL2 (Ubuntu Linux)<br>C) Dual Boot / Máquina dedicada | **Opção A** (Windows 11 nativo com Node/PS) | **Bloqueia automações locais de shell e atalhos de desktop**. |

---

## 2. Mapa Consolidado de Decisões por Domínio e Épico

### 2.1 Decisões do Epic 1 (Fundação e Kernel)
- **D-01 (Flag M2G):** Default = `m2g` desligada em produção e ligada em dev. Aprovado no ADR-00.
- **D-02 (Arredondamento de XP):** Item 23 (`round`) vs Item 56.1 (half-up). Default do Handoff: **Aritmética inteira half-up** (necessário para perk P5: 52,5 vira 53).
- **D-03 (Split de Atributos):** Divisão de XP quando há atributo secundário. Default: **70% primário / 30% secundário** com arredondamento half-up.
- **D-11 (Prompt Master G8):** O Anexo C não lista G8 nem questlines. Default: Adotada a **Revisão R2 do Prompt Master** (Bloco A a F).
- **D-15 (Pisos Inegociáveis):** Quantidade e pisos da Fase 0 (Sono 7h, Hidratação 2L, Movimento 20min, Oração/Altar, Leitura 15min, Zero Álcool).

### 2.2 Decisões do Epic 2 (Cidadela e Boss Rush)
- **D-23 (RP em Atividades Intrínsecas):** Item 56.1 (RP por atos) vs Item 71.1 (pouco ou nenhum RP). Default: **0 RP para atividades intrínsecas diárias** (`intrinsicRpMode = 'conservative'`).
- **D-30 (Bônus de Boss):** Item 23 (25% do XP) vs Item 31 (bônus fixo por nível de ameaça: 10/25/50/100). Default: **Boss Real usa a tabela fixa do Item 31**; Boss interno usa 25%.
- **D-40 / D-41 (Entrevista de Fundação):** Formato da entrevista de onboarding. Default: **Formulário próprio estruturado local (ADR-17)** sem envio de áudio ou texto bruto para a nuvem.

### 2.3 Decisões da Camada Narrativa e Atlas (Epics 3 a 8)
- **D-33 a D-39 (Prólogo GABE OS):** Nomes dos bosses, generais e Atos. Mantidos como hipótese `[H]` até a Revisão Cartográfica.
- **D-51 (Sombras Externas e HERMES):** Três travas de segurança: dinheiro, mensagens a terceiros e ações irreversíveis exigem confirmação humana travada em código (INV-33).
- **D-53 (Recompensa Prometida):** Uma por marco de Season, custo zero sob Austeridade.
- **D-55 (Janelas dos Pop-ups):** Manhã: 07:00–11:00; Noite: 22:00–00:00 (apenas janelas de disponibilidade, nunca prazos punitivos).
- **D-57 (Meta Financeira da Season 1):** War Chest de R$ 15 mil é o Gate de contenção do Boss financeiro; R$ 40 mil é meta de estica (nunca Prova).
- **D-60 (D1 da Fase 0):** Data-base fixada em **29/10/2026** (início do baseline de 14 dias sem XP ativo).

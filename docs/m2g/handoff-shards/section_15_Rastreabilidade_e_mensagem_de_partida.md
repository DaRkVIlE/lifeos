## 15. Rastreabilidade e mensagem de partida

### 15.1 Doutrina → backlog

| Doutrina (item) | Onde implementar |
| --- | --- |
| 19–20 Atributos e skills | E3.1 (tags `attr:` e `skill:` desde E1.4) |
| 21–23 Missão, sliders, XP | E1.2, E1.4 |
| 24–26 RP, Engenharia, Loja | E1.2, E2.4, E3.2 |
| 32–38 Protocolos, modos, rituais | E1.5, E2.5 |
| 39–42 Kernel, Pisos, Alerta, Guardrails | E1.5, E1.6, E1.8 |
| 43–47 Telemetria | E1.5 (3 métricas), E2.6, E5.1 |
| 48–51 LifeOS, privacidade, parâmetros | E0, E1.3, E1.7, E1.9 |
| 52–54 Fases e anti-configuração | Seção 6, INV-18, seção 13 |
| 55–66 Core Questlines | Epic 4 |
| Anexo C Prompt Master | E1.7 (R2) |
| Anexo D Cartão de Emergência | E1.6 (botão permanente e textos; **sem** dados pessoais no código) |
| 69–74 Princípios, pilares e teste | **E1.11** (processo), E2.7 (adaptativa), E2.8 (HP) |
| 71 Armadilhas (aleatoriedade, intrínseco, streak) | INV-19, INV-11, 8.2.1, lint |
| 72–73 Pilares e Teste | ADR-13, DoD 11 |
| 74.2 Dificuldade adaptativa | E2.7, `scale.ts`, INV-25 |
| 74.3 HP e progresso inicial | E2.8, E6.4 |
| 75–76 Earthrealm e regiões | E6.1, E6.3 |
| 77–78 Boss Real, exemplos | E6.4, E6.8 |
| 79 Austeridade | E6.5, INV-23 |
| 80 Forja Corporal | E6.6 |
| 81 Altar | E6.7, INV-20 |
| 82 Ground Check | E6.4, `groundCheck` |
| 83 Componentes de game design | Rastreia a ADR-01/04/12 (eventos, estados, adaptativa) |
| 84 Economia e métricas | 8.2, 8.5, E6.9 |
| 85 Patches da doutrina | Seção 15.1 existente + este quadro |
| Anexo A.13–A.17 | Telas de E6.3, E6.4, E6.7 e PR template |
| **Handoff de estratégia (seção 18)** | E0.9, E2.9, Epic 7, 8.6, 9.13, INV-26 a INV-29, ADR-15 a ADR-17, Bloco F |
| Item 38 (Conselho) e 46 (Revisão de 30 dias) como base da camada cognitiva | E2.5, E2.6, E7.4, E7.5 |
| **Prólogo Narrativo (seção 19; Parte 0.5 da doutrina R3)** | E1.12, E5.2 (Rank), Epic 8 (Sombras), 8.7, 9.14, INV-30 a INV-33, ADR-18 a ADR-20, Bloco E |
| Prólogo 4 e 9 (dois reinos; o que não se importa dos animes) | Glossário 19.2 e tabela 19.3; sem código novo |
| Prólogo 11 (Atos) | `actLabel` (8.7.2) e tabela 19.5 |
| Prólogo N-01 a N-05 | **Aplicadas** à doutrina 6.1.0 (R3) em 28/10/2026 (só o usuário edita); o handoff traduz em 19.9 |

### 15.2 Partes da doutrina que este handoff **não** detalha

O autor deste handoff leu a fundo as Partes IV, V, VIII, X, XI, os itens 55–57 e 66 e os Anexos C e D, e apenas percorreu o índice das demais (II, III, VI, VII, IX, itens 58–65 e anexos de templates). **Os agentes devem ler esses itens antes de detalhar as stories correspondentes** e registrar qualquer divergência em vez de presumir.

Partes lidas a fundo pelo Adendo R2: itens 69–86. O **item 83** (componentes de game design) é inspiração, **não especificação**; os agentes não devem tratá-lo como requisito de código.

### 15.3 Mensagem de partida para o aiox-core

> Leia este documento inteiro e a doutrina em `docs/m2g/source/`. Comece pelo reconhecimento do framework local e pela auditoria do repositório (Epic 0). Não escreva código de produto, não faça push e não ative nenhuma funcionalidade antes do \[GATE-H0\]. Em qualquer ambiguidade marcada \[D-nn\] ou em qualquer conflito com um invariante (INV), pare e pergunte ao dono do produto. O Kernel de Realidade vence qualquer outra regra.
>
> A doutrina agora tem as Partes XIII e XIV. Aplique o **Teste dos 5 Pilares** a toda story. Nunca implemente aleatoriedade, expiração por horário ou perda de XP. Trate o **Altar** como dado isolado e sensível. Saúde de nível 5 **encaminha, não gamifica**.

> **v1.3:** a seção 18 traz o handoff de estratégia (onboarding nativo e camada cognitiva) como **relato não verificado**. Verifique-o em E0.9 antes de usar. Nada se materializa sem confirmação do usuário (INV-26), o Kernel é consultado antes de qualquer IA de planejamento (INV-27), todo texto livre passa pela detecção G7 (INV-28) e a IA só recebe o snapshot minimizado (INV-29). Não copie código nem texto do repositório conceitual.

> **v1.4 (atualizado na v1.6):** a seção 19 traz o Prólogo do GABE OS (Parte 0.5 da doutrina R3, tudo \[H\]). A narrativa **cede** ao Kernel e aos Pilares, **não cria mecânica** e é **desligada** em `red` e `g7` (INV-30, INV-31). O rank nunca desce (INV-32). Sombras exigem evidência, ritual e aprovações travadas, e o app **não executa agentes** (INV-33). Não renomeie pacotes, rotas ou tabelas por causa do nome do Sistema.

> **v1.7:** a seção 21 traz a Calibração do LifeOS-Harness (leitura só do README). **Não instale, não importe e não copie nada** do repositório `danielmiessler/LifeOS`. Complete a leitura de licença, estrutura e código na E0.9 (tarefa 4) e responda U56 a U62. A instalação de teste, se vier, só depois do \[GATE-H7\], de D-42, D-43 e E0.5 (D-66).

---


## 21. Sincronização com a Calibração do LifeOS-Harness (v1.1)

### 21.1 Estatuto e limites

Esta seção incorpora o documento *Calibração: LifeOS-Harness × Atlas da Jornada* (v1.1, 28/10/2026) como **relato secundário** (seção 2, posição 7), junto da seção 18. Ele mapeia conceitos do repositório `danielmiessler/LifeOS` (LifeOS-Harness, 18.10) para o GABE OS a partir **só do README**; nenhum código foi lido. Nada abaixo é requisito antes da verificação em E0.9 e das decisões de 21.5. **Nenhum invariante, fórmula, piso ou fase muda.** O Atlas R3.4 acrescenta apenas D-N13 a D-N15 e notas de sincronização. A versão 1.0 da Calibração está **substituída** pela v1.1.

### 21.2 Mapa conceitual e tratamento no backlog

| Conceito do LifeOS-Harness | Tratamento | Onde | Restrições |
| --- | --- | --- | --- |
| Estado atual → ideal | Lacuna atual→ideal; o ideal é descrito pelo usuário | E7.5 | Só depois do \[GATE-H7\]; sem metas impostas |
| TELOS | Dado local do usuário; não vai à IA por padrão | E2.9 (respostas locais); 11.2 | INV-29 |
| ISA (12 seções) | Hipótese: ficha de Raid/Campanha ao lado da A.13 | E6.8 | Verificar em U58; nada copiado |
| Algoritmo de 7 fases; esforço E1–E5 | Nenhuma mudança: valem o ciclo do item 3 e a fórmula do item 23 | — | Esforço do harness não é XP nem D/U/F |
| Memória | Lista de permissão 11.2 | E1.7, E7.3 | INV-12, INV-29 |
| Skills e Hooks | «Ferramentas» e regras de permissão; aprovação travada para gasto, mensagem e ação irreversível | Sombras Externas (D-51) | Kernel fica no app (INV-03); o app não executa agentes (INV-33) |
| Synapse | SKYROS (D-62): só propõe | Epic 7 | INV-26, INV-27 |
| Pulse (cron, voz, pontes) | Fora até o Ato V; só lembretes de disponibilidade; pontes desligadas | — | INV-24, INV-11 |
| `/interview` | Entrevista de fundação | E2.9; D-40, D-41 | \[GATE-H1\]; INV-28, INV-29 |
| Sidecar Hermes | Sem relação presumida com o HERMES | D-63; U62 | Independentes até a verificação |
| Modelos locais | Ollama e LM Studio, avaliados em E0.5 | D-43 | God Pool (Atlas, OQ4) é outra peça |

### 21.3 Colisões resolvidas na sincronia

| # | Ponto | Resolução |
| --- | --- | --- |
| N18 | A Calibração v1.0 numerava suas decisões D-N11 a D-N14, já ocupadas no Atlas (D-N11 = SKYROS; D-N12 = LifeOS-Harness × HERMES) | A pergunta do Hermes vira **U62** sob a **D-63**. As decisões novas são D-N13 a D-N15 = **D-64 a D-66** |
| N19 | A Calibração v1.0 falava em «gate cognitivo» sem ID e omitia D-42, D-43 e E0.5 | Vale o **\[GATE-H7\]** da seção 6 (mesma correção da N13) |
| N20 | O modelo de `USER/IDENTITY.md` trazia o nome do principal, que o harness carrega a cada sessão | O nome e as respostas da entrevista ficam **locais** (INV-29, 11.2). O arquivo usa só «o Arquiteto» e a Classe |
| N21 | A lista de nunca-enviar da v1.0 era mais curta que a lista de permissão da 11.2 | A v1.1 acrescenta locais, fotos, evidências, respostas da entrevista, ficha das Sombras, texto autobiográfico, War Chest e Dívida Mensal Ativa |
| N22 | A v1.0 juntava God Pool, OpenRouter e Ollama/LM Studio numa linha só | São três coisas: **God Pool** (Atlas, OQ4), **OpenRouter** (provedor atual do LifeOS-App) e **Ollama/LM Studio** (D-43, E0.5) |

### 21.4 Plano de ativação (resumo)

- **Atos 0 a III (Fases 0 a 2):** nada é instalado. A leitura de licença, estrutura e código é a **E0.9, tarefa 4**, feita pelo @analyst, sem instalar e sem consumir a atenção do usuário nas Fases 0 e 1.
- **Instalação de teste, Ato IV, semana 1:** só depois do **\[GATE-H7\]** (GATE-H2 concluído, 30 dias de dados reais, Conselho manual em uso, D-42 e D-43 resolvidas, E0.5 decidido), de D-52 (CQ-3), do Gate de Honestidade e Dados do Atlas §5.6 e de D-64 a D-66. Em usuário e pasta de teste, com backup, sem dados pessoais, e **dentro dos 20% do tempo da Fase 3** (doutrina, item 52).
- **Fronteira com o app:** a instalação de teste fica no computador do usuário. **Nenhuma importação, cópia ou dependência** entra no fork do LifeOS-App antes da D-42 (18.10).
- **Ato IV, semana 2:** Provas OQ1 e OQ2 do CQ-3, com a evidência definida no Atlas §5.6. **OQ3** só depois de AG1 a AG3; **HERMES** só depois da OQ3 (Atlas §9.1; D-63).
- **Ato V:** Pulse, voz e pontes, só com revisão de privacidade assinada pelo usuário.

### 21.5 Decisões novas (numeração D-64 a D-66)

| ID | (no Atlas e na Calibração) | Decisão | Default provisório | Bloqueia |
| --- | --- | --- | --- | --- |
| D-64 | D-N13 | **Política de nunca-enviar** (Calibração, §4.5), alinhada à lista de permissão 11.2 | Como descrita na Calibração v1.1 | Qualquer uso do LifeOS-Harness com contexto real; E7.3 |
| D-65 | D-N14 | **Sistema operacional** do computador e local do ambiente de teste do LifeOS-Harness | A informar (o instalador citado no README cobre macOS e Linux) | Instalação de teste |
| D-66 | D-N15 | Instalar o LifeOS-Harness **só no Ato IV**, depois do \[GATE-H7\] | Sim | Instalação de teste |

A **D-63** (relação entre o LifeOS-Harness, o Harness Pessoal e o HERMES) **continua como está**: independentes. A Calibração só acrescenta a pendência U62.

### 21.6 Novas incógnitas para o Epic 0 (acrescentar a U1–U55)

U56 a U62 entram na **E0.9, tarefa 4**. U63 é resposta do usuário.

| ID | Pergunta | Relaciona-se a |
| --- | --- | --- |
| U56 | O que faz o `install.sh` e o comando de instalação por `curl \| bash`? Qual release fixar, dado que a página inicial cita v7.40.4 e o README cita v8.761.0? | D-66; instalação de teste |
| U57 | O que diz o `SECURITY.md` e o que o instalador altera em `~/.claude`? | D-42; C1 e C10 da Calibração |
| U58 | Qual é o formato real do TELOS e das doze seções do ISA? | 21.2; E6.8 |
| U59 | O que o `/interview` coleta e para onde envia? | INV-28, INV-29; E2.9 |
| U60 | A porta do Pulse (31337) é só local ou exposta? Há telemetria? | INV-12; Ato V |
| U61 | Quais provedores de modelo o harness aceita além do Claude Code? | D-43; E0.5 |
| U62 | O sidecar Hermes do repositório é o mesmo HERMES do plano do usuário? | D-63 |
| U63 | Qual é o sistema operacional do computador do usuário? | D-65 |

### 21.7 Rastreio da Calibração

| Seção da Calibração v1.1 | Onde ficou |
| --- | --- |
| 0 (estatuto e limites) | 21.1; seção 2, posição 7 |
| 1 e 2 (resumo e mapa de conceitos) | 21.2 |
| 3 (colisões C1 a C11) | 21.3 e 21.4; C11 → N20 |
| 4 (rascunhos de `USER/`) | Dados do usuário, fora do repositório (INV-12); 11.2; N20 e N21 |
| 5 (plano de ativação) | 21.4; seção 6 (GATE-H7) |
| 6 (efeito nos outros arquivos) | 18.10; E0.9; 20.3 |
| 7 (pendências) | 21.6 |
| 8 (decisões) | 21.5; D-63 |
| 9 (registro de sincronização) | 21.3 |

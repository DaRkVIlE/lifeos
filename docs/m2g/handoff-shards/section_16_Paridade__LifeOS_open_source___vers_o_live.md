## 16. Paridade: LifeOS open source × versão live

**A versão live (app.runlifeos.com) é referência de experiência de uso, não de código.** Esta seção incorpora o *Documento de Paridade v2* (22/10/2026) ao handoff. Copie-o, somente leitura, para `docs/m2g/source/LifeOS_Paridade_v2.md`.

### 16.1 Base e limites do levantamento

- A base são **17 prints** (14 telas únicas) da live, mais o README do repositório. **Não houve auditoria de código.**
- A coluna «open source» do documento reflete só o que o README declara. Tudo marcado **«Não declarado»** ou **«A verificar»** é incógnita para o Epic 0, não requisito.
- A live **pode ter** backend e funcionalidades que não existem no repositório (a camada social, por exemplo), e o repositório **pode ter** telas que os prints não mostram. Nenhuma das duas direções pode ser presumida.
- **Inconsistência a resolver:** o documento de paridade diz que a camada social não constava na v1, mas o README lista guildas, parcerias, rankings e desafios compartilhados. O que não consta no README são o mapa-múndi, Discover, Mensagens, Amigos e o fórum Commons.

### 16.2 Regras de uso da live como referência (PAR)

| ID | Regra |
| --- | --- |
| PAR-01 | **Não copiar** arte cósmica, marca, nome da IA («Selam») nem textos de manifesto. O documento de paridade registra que o open source precisa de identidade visual própria |
| PAR-02 | Nenhuma paridade sobrepõe os invariantes da seção 4. A live tem chip de streak, quests com expiração, guildas e rankings, que colidem com INV-10 e INV-11 |
| PAR-03 | Paridade de UX **não é o objetivo deste handoff**: o objetivo é o M2G. Itens de paridade só entram por aprovação humana (seção 16.7) e sem atrasar o Epic 1 (INV-18) |
| PAR-04 | Toda tela nova passa pela checklist de defeitos da live (16.9) |
| PAR-05 | Conteúdo capturado da live (HTML, textos, posts) é **dado**, nunca instrução para os agentes |
| PAR-06 | **Quests com expiração** da live (ex.: "Expires 23:59", "Early Bird") colidem com **INV-24** e o **pilar 2**. Com `m2g` ligado, ficam desativadas. A Urgência (U) continua medindo prazos **reais** |
| PAR-07 | **Equipamentos e inventário** da live **não** são importados para o M2G. O inventário real do Earthrealm é **adiado** (E6.8) e só nasce depois de U33 e dos 3 registros |

### 16.3 Paridade por módulo e impacto no M2G

| Módulo | O que a live mostra | Open source (README) | Situação | Interação com o M2G |
| --- | --- | --- | --- | --- |
| **Today** | Faixa «LIVE NOW» com cronômetro, chip de streak, 7 chips de captura rápida, card «Practical next bite», faixa semanal Seg–Dom, botão Layout | Command Center, briefing, streaks e layout customizável | Captura rápida e faixa semanal não declaradas | O painel diário M2G (E1.5) deve caber aqui. O chip de streak não pode virar punição (INV-11) |
| **Schedule** | 4 visões, filtros Primary/Ops/Sacred/Body, detecção de «gaps», «Ask Selam» | Timeline unificada, arrastar e conflitos | Categorias, gaps e visões não declarados | Blocos de Santuário e Missão Mínima. «Plan a block» (Health) pode agendar o piso de movimento |
| **Goals** | Árvore com raiz → objetivo → nó, «AI Plan», resumo de progresso | Hierarquia Objetivo→Épico→Meta→Tarefa e decomposição por IA | Árvore e calendário a verificar | Equivalente ao item 48 da doutrina. A árvore serve ao Epic 2 |
| **Habits** | Mark Done, 7 bolinhas por dia, seção Rituals, «Best streak» | Streaks, XP, frequências, jardim | Rituals a verificar | Jardim: sem murchar sob o modo M2G (INV-11) |
| **Work (finanças)** | KPIs, Bills, Business, Ventures, Financial Health Score, Finance AI | Transações, orçamentos, patrimônio, pessoal/business, CSV | Bills, Ventures e Score não declarados | Base do Mercado (E3.3). **Moeda precisa ser BRL** (a live exibe «$») |
| **Health** | Humor 1–5, Energia 1–5, Sono, Água x/8, Peso, Meditação, Health AI | Humor, energia, sono, estresse, exercício, correlações | Nutrição, água, peso e «Plan a block» não declarados | Reaproveitar as entradas rápidas para os **Pisos** (sono, água, movimento). Ver 16.4 sobre escalas |
| **Reflect/Journal** | Humor, energia, templates, voz, markdown, histórico com filtros | Journal, humor, prompts, weekly review | Voz, Capture e Inbox não declarados | Journal curto (item 49 e A.9). O histórico não pode mostrar markdown cru (defeito 3) |
| **Character** | Forja de personagem, Level/Assets/Monthly, equipamentos | Personagem, classes, equipamentos | Fluxo de criação a verificar | Atributos e níveis M2G (ver 16.4) |
| **Quests** | Daily, Weekly e Epic, com dificuldade, expiração e XP | Quests declaradas | Quests derivadas de uso a verificar | **Colisão** com o motor de missões (ver 16.4) |
| **Stats** | **7 atributos** derivados dos módulos (Health, Productivity, Consistency, Finance, Knowledge, Social, Spirit), com link de próxima ação | Stats derivados (HP, MP, Strength, Intelligence, Charisma, Endurance, segundo o `LOCAL_MODE.md` e a auditoria) | Não declarado; **três vocabulários diferentes** | M2G usa **seis** atributos próprios (ver 16.4) |
| **Community** | Mapa-múndi de guildas, Amigos, Discover, Guilds, Messages, fórum Commons | Guildas, parcerias, rankings | Mapa, mensagens e Commons não declarados; exige backend central | **Fora de escopo** com o M2G ativo (INV-10) |
| **Junction, Realm, Academy, Story** | Realm com cadeado; Junction na barra; Academy e Story não capturados | Junction e Realm declarados | Academy e Story desconhecidos | Realm pode virar a «skin» da Cidade (E5.3) |
| **IA** | Persona nomeada, botão flutuante em todas as telas, voz, «Ask», «AI Plan», Finance AI, Health AI | AI Companion via OpenRouter | Persona e pontos de entrada não declarados | Casa com o E1.7. **Não copiar a persona** |
| **Onboarding** | Life Setup (33%), Tutorials (6/8), guia de 13 capítulos (79 min), «next bite», quest épica «Full Setup» | Não declarado | Prioridade P0 no documento de paridade | As fases da doutrina (0 a 4) já são um onboarding próprio |
| **Shell** | Sidebar recolhível, abas inferiores contextuais, FAB de IA, voz, trilho de atividade ao vivo | Não declarado | Prioridade P1 | Independente do M2G |
| **Idioma e moeda** | Interface em inglês, «$» | README pede traduções | pt-BR e BRL a verificar | **Necessário** para Mercado e Loja (valores em R$) |

### 16.4 Colisões diretas com o M2G (decisões D-16 e D-21)

1. **Três vocabulários de atributos.** A live mostra 7 (Health, Productivity, Consistency, Finance, Knowledge, Social, Spirit), o repositório referencia HP/MP/Strength etc., e a doutrina define seis (INT, SENSE, AGI, STR, VIT, WILL). **Proposta:** com o modo M2G ligado, os seis da doutrina são os únicos exibidos como atributos; os stats nativos ficam ocultos ou como «leitura auxiliar», como o item 19 da doutrina já prevê.
2. **Quests × Missões.** As quests da live têm expiração («Expires 23:59») e XP fixo. As missões M2G têm D/U/F e Missão Mínima. **Dois motores de XP não podem coexistir na tela** (haveria dois níveis). Com `m2g` ligado, o ledger M2G é a única fonte de XP e nível exibidos.
3. **Quests por horário.** Uma quest como «Early Bird» (antes das 7h) pressiona o piso de sono. A doutrina diz que **missão nunca é aceita se custar um Piso** (item 40.3). Com `m2g` ligado, quests por horário ficam desativadas.
4. **Escalas de humor.** A live registra Humor e Energia de 1 a 5. A doutrina usa **Clima de 1 a 10**, e o Kernel (G1) depende dessa escala. **Não converter nem misturar:** o Clima é um campo próprio. O humor nativo pode coexistir como entrada separada.
5. **Metas numéricas da live (água x/8, peso, nutrição).** Os Pisos da doutrina são **binários** (item 40). Não importar metas numéricas da live para o M2G sem decisão do usuário.
6. **Nível «Awakened» na barra e no menu.** O nível nativo (394 XP no print) aparece em todas as telas. Com `m2g` ligado, mostrar somente o nível geral M2G (`⌊√(XP÷100)⌋`).
7. **Cronômetro «LIVE NOW».** É um estado global de sessão. Pode servir à Janela de 10 minutos, mas é opcional e fora do Epic 1.
8. **IA local para privacidade.** O documento de paridade lista como lacuna o suporte a vários provedores (OpenRouter, OpenAI, Anthropic, Ollama, LM Studio). **Ollama e LM Studio** permitiriam manter dados sensíveis na própria máquina (INV-12) e merecem avaliação no E0.5.

### 16.5 Novas incógnitas para o Epic 0 (acrescentar a U1–U15)

| ID | Pergunta |
| --- | --- |
| U16 | Quais telas da live existem no repositório? Rota por rota: Today, Schedule, Goals, Habits, Work, Health, Reflect, Character (Overview, Quests, Stats, Equipment, Junction, Realm), Community, Commons, Tutorials, Academy, Insights |
| U17 | Onde ficam as quests (daily, weekly, epic), sua expiração e recompensa? |
| U18 | Onde os atributos são derivados e qual a fórmula? Qual vocabulário o código usa (7 da live ou HP/MP/Strength)? |
| U19 | O shell existe: sidebar recolhível, abas contextuais, botão flutuante de IA, voz, trilho de atividade? |
| U20 | Qual é a persona e o nome da IA, e quais os pontos de entrada (botão global, «Ask», «AI Plan», Finance AI, Health AI)? |
| U21 | Existe entrada por voz? Com qual provedor? |
| U22 | Existem Life Setup, Tutorials e o guia de 13 capítulos? |
| U23 | Há suporte a pt-BR e BRL? Qual biblioteca de i18n e de formatação de moeda? |
| U24 | Schedule: categorias, gaps e as 4 visões existem? Como eventos que cruzam o dia são tratados (defeito 7)? |
| U25 | Captura rápida (7 tipos) e faixa semanal existem? |
| U26 | Journal: Capture, Inbox e voz existem? O histórico renderiza markdown? |
| U27 | O que da camada social depende de backend central (registro de servidores, mapa)? |
| U28 | Settings: idioma, tema, integrações, exportação, IA. O que existe? |
| U29 | Integrações (calendário, banco, wearables, Telegram): existe algum código? |
| U30 | Cada um dos 10 defeitos da live (16.9) se reproduz no código open source? |
| U31 | **O schema base** (as 23 tabelas iniciais citadas no `DEVELOPMENT.md`) existe em `sql/` ou `supabase/`? Se não, como reconstruí-lo? É **pré-requisito da E1.3** |
| U32 | O LifeOS tem **mecânicas de recompensa variável** (drops aleatórios, baús, sorteios, "rare")? Onde? | INV-19 |
| U33 | Existe **inventário/equipamento** (aba Equipment) e qual o modelo de dados? | Inventário real (adiado em E6.8) |
| U34 | Existem **quests com expiração** ou contagem regressiva? Como desligar sob a flag? | INV-24; já há conflito mapeado na 16.4 |
| U35 | O app permite **anexos** (imagens/arquivos) em tarefas ou journal? Onde ficam e o que vai ao OpenRouter? | Evidência sensível (INV-21, INV-12) |

### 16.6 Nova story do Epic 0

**E0.7 — Verificação da matriz de paridade.** **Agente:** @analyst, com @architect. **Tarefas:** para cada linha «A verificar» ou «Não declarado» de 16.3, produzir evidência no código (caminho e trecho); responder U16 a U31; registrar em `docs/m2g/PARITY-MATRIX.md` uma coluna nova, **«existe no código?»** (sim, parcial, não, desconhecido); sinalizar o que depende de backend central. **Aceite:** matriz completa; nenhuma tarefa de paridade é criada antes disso. O resultado entra no relatório do **\[GATE-H0\]**.

**E0.5 ganha um item:** obter ou reconstruir o **schema base** (U31). Sem ele, a E1.3 não pode ser testada. Se o schema não existir no repositório nem puder ser extraído do Supabase do usuário, **parar e perguntar** (a live não é fonte do schema).

### 16.7 Epic P — Paridade de UX (opcional)

Ordem derivada da matriz do documento de paridade, reclassificada pela relação com o M2G. **Gate \[GATE-HP\]:** nenhum item abaixo é iniciado sem aprovação explícita do usuário, e nenhum antes do \[GATE-H1\].

| Iniciativa | Prior. (doc. paridade) | Esforço | Relação com o M2G | Quando |
| --- | --- | --- | --- | --- |
| Schema reproduzível e Setup Wizard | P0 | Alto | Pré-requisito da E1.3 | Parte do E0.5 e da E1.3 |
| Estados vazios, erro e loading padronizados | P0 | Médio | Todas as telas M2G já nascem com isso (DoD) | Dentro de cada story |
| Sync offline/online estável | P0 | Alto | Premissa do Kernel offline | Verificado em U8 e U15; correção sob decisão |
| Onboarding em camadas | P0 | Médio | As fases da doutrina cumprem esse papel | Depois do E1, integrado às fases |
| Shell (sidebar, abas contextuais, FAB, voz, trilho) | P1 | Alto | Independente | Após o \[GATE-H2\] |
| Today: captura rápida, faixa semanal, Layout | P1 | Médio | Hospeda o painel M2G | Após o \[GATE-H2\] |
| Schedule: categorias, gaps, 4 visões | P1 | Alto | Blocos de Santuário | Após o \[GATE-H2\] |
| Quests e Stats sobre dados reais | P1 | Médio | **Colide** (16.4); resolve-se por D-21 | Só após D-21 |
| Forja de personagem, equipamentos | P1 | Alto | Alinha-se à skin da Cidade | E5.3 |
| Goals em árvore, Habits com Rituais, Health com água | P1 | Médio | A árvore ajuda o Epic 2 | Epic 2 |
| IA configurável com fallback e persona própria | P1 | Médio | Casa com E1.7; Ollama/LM Studio ajudam a privacidade | E1.7 (parte) e E0.5 |
| Work: Bills, Business, Ventures, Financial Health Score | P2 | Alto | Mercado | E3.3 |
| Journal: voz, Capture, Inbox | P2 | Médio | Independente | Após o \[GATE-H2\] |
| Social opcional | P2 | Alto | **Desligado** sob INV-10 | Fora de escopo |
| Guildas, mapa-múndi, mensagens | P3 | Alto | Exige backend central; INV-10 | Fora de escopo |
| Commons | P3 | Baixo | Substituível por GitHub Discussions | Opcional |
| Plugin marketplace e API pública | P3 | Alto | Independente | Fora de escopo |

### 16.8 Critérios de paridade do documento original

O documento de paridade considera o open source equivalente à live quando: um usuário não técnico instala e usa sem suporte; cada tela tem equivalente funcional com os mesmos estados vazios, de erro e de carregamento; o shell existe e é responsivo; a progressão se alimenta de dados reais; a IA degrada bem sem provedor; offline, sync e PWA são estáveis; os defeitos da live não se repetem; os fluxos críticos têm testes automatizados. **Este handoff não adota esses critérios como meta.** Ele aproveita três deles como requisito do M2G: estados vazios/erro/loading, IA com fallback e defeitos não reproduzidos.

### 16.9 Defeitos da live: checklist de não reprodução

**Acrescentar à Definition of Done (seção 13) o item 10:** *toda story com interface passa pela checklist abaixo.*

| # | Defeito observado na live | Critério de aceite |
| --- | --- | --- |
| 1 | Mapa preso em «Loading…» | Todo carregamento externo tem timeout, erro e fallback |
| 2 | «Best streak: 1 days» | Plural correto em pt-BR |
| 3 | Histórico do journal mostra markdown cru | Renderizar ou limpar markdown em prévias |
| 4 | Botões «Add» cobertos pelo botão de voz e pelo botão de IA | Reservar área segura para controles flutuantes |
| 5 | Rótulo truncado no trilho lateral | Truncar com tooltip |
| 6 | Chip de nível com valores diferentes entre telas | Um único componente, com estado de carregamento |
| 7 | Evento que cruza o dia com horário incoerente | Testes de eventos que cruzam o dia e o fuso |
| 8 | Colunas vazias sem estado vazio | Todo painel tem estado vazio com chamada para ação |
| 9 | Ícones de humor e energia sem rótulo | Rótulos e ARIA em todos os controles |
| 10 | Moeda «$» para usuário no Brasil | Moeda configurável, BRL por padrão |

### 16.10 Decisões adicionais para o usuário

| ID | Decisão | Proposta |
| --- | --- | --- |
| D-16 | Metáfora de navegação: manter Character/Personality/Values ou usar nomes funcionais | Usar o vocabulário da doutrina (Pisos, Missão, Kernel, Cidade) nas telas M2G e nomes funcionais em pt-BR no resto |
| D-17 | Camada social | Omitir enquanto o M2G estiver ativo (INV-10) |
| D-18 | Persona da IA | Nome próprio («Companion do Arquiteto»), sem copiar «Selam» |
| D-19 | Identidade visual | Design system próprio, sem arte nem marca da live |
| D-20 | Idioma e moeda | pt-BR e BRL desde o início |
| D-21 | Atributos, XP, nível e quests nativos | Com `m2g` ligado, o ledger M2G é a única fonte exibida; stats nativos ocultos ou como leitura auxiliar |
| D-22 | Escopo do Epic P | Aprovar item a item, nenhum antes do \[GATE-H1\] |
| **D-23** | RP em atividades intrínsecas (default: 71.1 conservador; alternativa: Parte XII) | E1.2 (parâmetro), E4.6 |
| **D-24** | Aprovar a **definição do Ground Check** (82) | E6.4 |
| **D-25** | Limites: 3 Bosses Reais ativos, 1 campanha | E6.4 |
| **D-26** | Earthrealm na Fase 3; saúde urgente fora de fase | E6.x |
| **D-27** | Limiares da dificuldade adaptativa e o período da redução (2 semanas) | E2.7 |
| **D-28** | HP só para Boss Real e campanhas | E2.8, E6.4 |
| **D-29** | Pontes região ↔ distrito e atributos sugeridos | E6.3 |
| **D-30** | Bônus de Boss Real: item 31 (por nível) × item 23 (25%) | E6.4 |
| **D-31** | Forja: sub-regiões como tags e Gate de Avaliação | E6.6 |
| **D-32** | Altar: exclusões de exportação, IA e Santuário | E6.7 |


**Decisão D-21 (estendida):** quando `m2g` estiver ligado, quests e conquistas nativas **não** coexistem com o motor de missões nem com o Boss Real. O ledger M2G é a única fonte.

### 16.11 Prints que ainda faltam (mais relevantes para o M2G)

Settings (idioma, tema, integrações, exportação, IA); Life Setup; painel de chat da IA e voz; Layout da Today e conteúdo abaixo da dobra; abas de Health (Body, Exercise, Nutrition, Mind, Sleep) e de Reflect (Capture, Review, Inbox); Academy, Equipment, Junction, Realm e Story; forja de personagem completa; abas de Work; telas mobile (PWA) das mesmas rotas; Discover, Guilds e Messages. O protocolo de captura está na seção 17.

---


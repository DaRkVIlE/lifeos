## 19. Camada narrativa (Prólogo GABE OS, Parte 0.5 da doutrina R3)

Esta seção incorpora o *Prólogo Narrativo* (Parte 0.5 da doutrina 6.1.0 R3, 28/10/2026). Ela **complementa** as anteriores. A narrativa existe para dar **comando, coragem e sentido**; não muda fórmulas, não cria métricas e **cede** ao Kernel e aos Pilares em qualquer conflito (42.8).

### 19.1 Estatuto, origem e limites

- **Selo \[H\]:** nomes, ranks, siglas e títulos são hipóteses até a Revisão Cartográfica. Os nomes dos bosses continuam em aberto (D-34 da doutrina).
- **Regra de tradução (Pilar 5):** toda figura narrativa aponta para uma regra real. Figura sem regra por trás é decoração e **não se implementa**.
- **Fora da narrativa:** o Altar (81) e qualquer dado sensível.
- A Parte 0.5 está **integrada** à doutrina 6.1.0 (R3) desde 28/10/2026 (edições N-01 a N-05 aplicadas pelo usuário, que é quem edita a doutrina, 1.2). O **texto autobiográfico** não faz parte da doutrina (D-39, D-49).
- **Numeração:** o Prólogo usa **D-33 a D-39**, que passam a ser as decisões da **doutrina**. As decisões do handoff de estratégia (seção 18) foram renumeradas para **D-40 a D-47**. O Bloco E do Prompt Master é a **Voz do Painel**; o planejamento assistido da seção 18 virou **Bloco F**.
- Fatos conferidos: as faixas de Rank (0, 2.500, 10.000, 22.500, 40.000, 62.500 de XP) batem com `levelFromXp` base 100; o «dia 44» do Ato II é o baseline de 14 dias mais a Revisão de 30 dias.

### 19.2 Glossário: figura narrativa → regra → artefato

| Figura narrativa | Regra real por trás | Artefato no handoff |
| --- | --- | --- |
| **GABE OS** / **Painel** | Nome do Sistema e da interface que só o usuário vê. Leitura oficial (D-33): *Game Architect Blueprint Engine*. Hierarquia proposta: GABE OS (narrativa) → M2G-I (doutrina) → LifeOS e planilha (ferramenta) | Rótulo do produto (D-38 da doutrina); E1.12 |
| **Visão do Painel**, **Sincronização** | Leitura narrativa de Nível geral, selos \[O\]/\[V\] e Revisões | **Nenhum.** Sem métrica nova (8.7.2) |
| **O Inerte** | O padrão interno sem comando, em três frentes (Estagnação, Descontrole, Voz Interna). Não é vilão moral e **não é destruído: é governado** | Conteúdo do Boss Rush (E2.3) |
| **Generais do Inerte** | Bosses internos do Boss Rush. Nomes provisórios (D-34) | E2.3 |
| **Contido** | Métrica dentro da meta por 4 semanas (item 28) | Status do Boss Rush; habilita Extração (E8.4) |
| **Zona de Retomada** | Falha ou streak quebrado vira evento neutro de retomada, sem punição (protocolo 34) | E1.8, INV-11 |
| **Recuperação × Inércia** | Teste \[H\]: descanso planejado, com início e fim, que melhora o corpo é Recuperação (Pisos, direito); parar por evitação, sem fim, é Inércia | Conteúdo e Companion; **sem mecânica** |
| **Gate** | Boss Real | E6.4, INV-22 |
| **Raid** | Campanha (Épico por dependência) | E6.8 |
| **Reconhecimento** | Ground Check | `groundCheck` (8.5.2) |
| **Guilda de Cura** | Protocolo de Encaminhamento (saúde, nível 5). Acioná-la é uso correto, nunca derrota | Texto fixo sob hash (INV-22). O nome é **só rótulo** |
| **Austeridade** (cerco) | Com Gate financeiro ativo, a loja só aceita itens sem custo | E6.5, INV-23 |
| **Forja Corporal** | O corpo é a primeira forja, sempre acima do piso de movimento | E6.6 |
| **Altar** | Fora do jogo: sem pontos, sem métrica, sem interpretação | E6.7, INV-20. **Sem pacote narrativo** |
| **Sombra**, **Extração**, **Ressurreição** | Capacidade extraída de algo dominado; só com evidência; o general segue monitorado | Epic 8, 8.7.3, INV-33 |
| **Rank** E a S, **Classe Maker** | Fotografia pessoal do Nível geral, com Revisão de Patente. Leitura oficial de MAKER (D-33): *Meta-gamification Architect, Kernel-Engineered Realms* | 8.7.1, E5.2, INV-32 |
| **Ato** | Rótulo derivado da fase | `actLabel`, E1.12 |
| **Aliados** | Pessoas do Cartão de Emergência. **Pessoas, não NPCs**: sem XP, nota ou papel de missão | INV-10 |
| **Kernel** («Alfred») | Verifica o terreno e diz quando parar. Vence a narrativa | Epic 1 |
| *Fortaleza Celeste, Batcaverna, cinto de utilidades, Bestiário* | Metáforas **sem artefato próprio** (a ponte entre os reinos, o Cartão do Arquiteto, os planos por cenário) | **Não implementar** (Pilar 5) |

### 19.3 O que não se importa dos animes (e onde o handoff já garante)

| Elemento do anime | Como fica | Garantia |
| --- | --- | --- |
| Missão diária com penalidade grave | Zona de Retomada, Missão Mínima | INV-11 |
| Contagem regressiva e quests que expiram | Só **prazos reais**; a Urgência mede o real | INV-24, PAR-06 |
| Drops e caixas aleatórias | Recompensa previsível e escolhida | INV-19 |
| Treinar até quase morrer | Pisos antes de missões; Overclock Falso é boss | INV-04, 8.2 |
| Poder garantido pelo roteiro | A postura é garantida, o desfecho não; **Prova nunca depende de resultado incontrolável** | Epic 4 |
| Solidão absoluta | Execução solitária, **apoio nunca**; Piso de Conexão | INV-10, 8.3 |
| Sistema que decide por ele | O Painel **sugere**, não aplica; o Arquiteto decide | INV-25, INV-26 |

### 19.4 Arquitetura da camada narrativa

```
Kernel (none / yellow / red / g7)
   │ narrativeToneAllowed(kernel, modo)            ← INV-31
   ▼
Pacote de textos: neutro | painel  (mesmas chaves, ADR-18)
   │ rótulos, tom, Ato, Rank (letra e título)
   ▼
Interface e Companion (Bloco E só se o tom estiver permitido)

Fora do pacote, sempre: textos de crise, alertas, encaminhamento (hash), Altar.
```

- **Precedência:** Kernel → Pilares → Narrativa. Em dúvida, a tela usa o pacote `neutro`.
- A narrativa **troca palavras, não números**: o teste de S13 compara XP, RP, nível e Kernel nos dois modos.
- A mesma regra vale para o Companion: o Bloco E (Voz do Painel) só entra no prompt com o tom permitido.

### 19.5 Atos: rótulo derivado das fases

| Ato | Rótulo \[H\] | Fase | Cena | Gate de saída (descritor da doutrina) | Onde no handoff |
| --- | --- | --- | --- | --- | --- |
| 0 | O Despertar | 0 | Baseline e Expedições | 14 dias de registro | Epic 1 |
| I | Treino Secreto | 1 | Pisos, Missão Mínima, Janela, Ancoragem | Revisão de 30 dias | Epic 1 |
| II | A Primeira Dungeon | ~dia 44 | Revisão de 30 dias | Resultado «Continuar» | E2.6 |
| III | A Cidade Urbanizada | 2 | Cidadela, Estradas | Distritos e Estradas em \[O\] | Epic 2 |
| IV | A Forja e os Portões | 3 | Questlines, Skill Tree, Earthrealm, primeiras Sombras | Revisão de Patente | Epics 3, 4, 6, 8 |
| V | A Ascensão | 4 | Operação contínua; Extração sobre generais já Contidos | Rank por Revisão de Patente | Epic 5 |

O rótulo é **texto derivado** (`actLabel`). Os gates que **ativam** funcionalidades continuam sendo os da seção 6. **Saúde urgente não espera Ato** (item 86; seção 6).

### 19.6 Novas incógnitas para o Epic 0 (acrescentar a U1–U47)

| ID | Pergunta | Relaciona-se a |
| --- | --- | --- |
| U48 | O LifeOS tem i18n ou tema que permita um **pacote de textos alternativo** (neutro × painel) sem mexer em cada componente? (amplia U12) | ADR-18, E1.12 |
| U49 | Onde aparece o **nome do produto** (manifest do PWA, título, textos, splash)? É seguro exibir «GABE OS» só como rótulo? | D-38 da doutrina, E1.12 |
| U50 | Existem **rank, classe ou título nativos** (por exemplo, o nível «Awakened» da live ou classes do personagem) que colidam com Rank E–S e Classe Maker? | 16.4 item 6, D-21, INV-32 |
| U51 | Existe algo de **agentes, automações ou integrações** no repositório (amplia U29) que possa ser confundido com Sombra Externa? | D-51, INV-33 |

### 19.7 Colisões e conciliações com o restante do handoff

| # | Ponto | Conciliação |
| --- | --- | --- |
| N1 | Rank e Classe × nível nativo «Awakened» e classes do personagem | Com `m2g` ligado, só o Rank M2G aparece (D-21); nativos ocultos |
| N2 | NPCs do onboarding nativo × Voz do Painel | Sem NPCs por padrão; Voz do Painel opt-in (C5, D-45) |
| N3 | Persona da IA «Companion do Arquiteto» (D-18) × tom do Painel | O Companion é a IA; a Voz do Painel é um **tom opcional** dela, sujeito a INV-31 |
| N4 | Vocabulário de telas (D-16) × novos termos (Gate, Sombra, Rank) | O glossário 19.2 **estende** o vocabulário da doutrina; nos modos `neutro` cada termo tem rótulo funcional |
| N5 | Teto de Engenharia (INV-08) × construir Sombra | Construir Sombra é Engenharia e entra no teto de 25%, salvo entrega real do Workfront com evidência (D-37) |
| N6 | «Zona de Retomada» × INV-11 | É o **mesmo** conceito (evento neutro de retomada); só muda o nome |
| N7 | Rank «não exibido a ninguém» × módulos sociais da live | Já coberto por INV-10 e INV-32 |
| N8 | Prólogo autobiográfico e o nome «GABE» × INV-12 | Ver D-49 |

### 19.8 Decisões

**Decisões da doutrina (Prólogo, numeração D-33 a D-39).** O handoff registra o impacto; quem decide é o usuário.

| ID | Decisão | Default provisório | Bloqueia |
| --- | --- | --- | --- |
| D-33 | Siglas oficiais de GABE e MAKER | **DECIDIDO (28/10/2026):** GABE = **G**ame · **A**rchitect · **B**lueprint · **E**ngine (leitura 4). MAKER = **M**eta-gamification **A**rchitect, **K**ernel-**E**ngineered **R**ealms (leitura 3). Ambas \[H\] até a Revisão Cartográfica | — (só conteúdo do pacote `painel`, E1.12) |
| D-34 | Nomes definitivos dos generais e do Inerte | Provisórios | E2.3 (conteúdo) |
| D-35 | Faixas e títulos de Rank; promoção de uma faixa por Revisão | Tabela de 8.7.1 | E5.2 |
| D-36 | Hábito consolidado vira Sombra e libera vaga no Jardim (15.2)? Teto de Sombras ativas; **fronteira exata dos 60 dias** | Sem mudar 15.2; até **5** Sombras ativas; fronteira como no item 20 | E8.2 a E8.5 |
| D-37 | Construir Sombra: Engenharia ou Workfront? | Engenharia, salvo entrega real com evidência | E8.5 |
| D-38 | Hierarquia GABE OS / M2G-I / LifeOS | Seção 2 do Prólogo | E1.12 |
| D-39 | Prólogo em 3ª ou 1ª pessoa | 3ª pessoa | Conteúdo |

**Decisões novas do handoff.**

| ID | Decisão | Proposta | Bloqueia |
| --- | --- | --- | --- |
| D-48 | **Modo narrativo padrão** (`neutro` ou `painel`) e onde se aplica (rótulos da interface, Companion, ou ambos) | Código com `neutro` como padrão; o usuário liga o `painel` (opt-in), pois o fork pode ser atualizado ou publicado | E1.12 |
| D-49 | **Onde mora o texto autobiográfico do Prólogo** e o nome pessoal, e **quando é exibido** (primeiro uso, ritual ou nunca) | Texto em arquivo local ou em `m2g_settings.config`, **fora de repositório público**; exibição opcional e dispensável | E1.12 |
| D-50 | O que é **«Alerta Vermelho aberto»** para promover o Rank | O Kernel avaliado na data da Revisão de Patente está em `red` ou `g7`, **ou** existe evento `red` ou `g7` sem `acknowledged_at` | E5.2 |
| D-51 | **Sombras Externas:** o app só guarda a ficha e as salvaguardas, e **não** executa nem integra agentes (por exemplo, os da Experia) | Só ficha. Integração fica fora de escopo | E8.3 |

### 19.9 Rastreio do Prólogo

| Item do Prólogo | Onde ficou |
| --- | --- |
| 0 Estatuto (precedência, \[H\], regra de tradução, Altar fora) | INV-30; 19.1 |
| 1 O Prólogo (texto) | **Dado** do usuário; D-39 e D-49; não vai para o código público |
| 2 Nome GABE OS e MAKER | D-33 (**decidido:** GABE leitura 4, MAKER leitura 3), D-38; E1.12 |
| 3 Visão do Painel e Sincronização; «estranheza» | 8.7.2 (sem métrica); a estranheza persistente, a irrealidade ou insônia com ansiedade **viram tema do Kernel (G8) e de profissional**, não narrativa |
| 4 Dois reinos | Glossário 19.2; Epics 2 e 6 |
| 5 O Inerte, Inércia × Recuperação, Extração | 19.2; E8.4; INV-33 |
| 6 Exército de Sombras, ficha, salvaguardas | Epic 8; 8.7.3; INV-33 |
| 7 Classe e Rank | 8.7.1; E5.2; INV-32 |
| 8 A Forja (Overgeared) | Conteúdo; mapeia a E6.6 e ao item 15.6; sem código novo |
| 9 O que não se importa | 19.3 |
| 10 Aliados, Guilda, Batcaverna; **G7 desliga o tom** | INV-10, INV-22, INV-31 |
| 11 Arco em Atos | 19.5; E1.12 |
| 12 Decisões D-33 a D-39 | 19.8 |
| 13 N-01 a N-05, Bloco E | N-01, N-02 e N-04 **aplicadas** à doutrina R3 (Parte 0.5, Anexos B e G); N-03 = Bloco E (11.1, Anexo C e 85.5 da doutrina); N-05 = cabeçalho e D-38 (E1.12) |

---


  # ARCHITECT ENGINE — M2G-I 6.1

## Meta-Meta-Gamificação Infinita · Cartografia da Mente · Engenharia da Realidade

**Versão:** 6.1.0 (R3) — Definitivo **Data-base:** 22 de outubro de 2026 **Revisão R2:** 28 de outubro de 2026 **Revisão R3:** 28 de outubro de 2026 (camada narrativa) **Nome do sistema (camada narrativa):** GABE OS **Natureza:** sistema pessoal, narrativa pessoal **Plataforma de execução:** LifeOS-App / RunLifeOS (https://github.com/lifeos-app/lifeos) **Complemento opcional:** LifeOS-Harness (https://github.com/danielmiessler/LifeOS), subordinado ao Kernel (handoff v1.7, seções 18.3, 18.7, 18.10 e 21) **Motor de missões:** economia de XP/RP inspirada no guia do LifeRPG, adaptada **Autor:** O Arquiteto

---

## Como ler este documento

Este documento substitui o M2G-I 5.1. Ele mantém a doutrina, aprofunda o que você declarou como essencial (o **mapeamento da mente como cidade de biomas**) e adiciona o que faltava para virar sistema operável: métricas com baseline, economia de XP com regra explícita, descanso inegociável e modos de operação.

A ordem das partes:

| Parte | Conteúdo | Função |
| --- | --- | --- |
| 0 | Estatuto: narrativa vs. sistema | Define o que é mental/interno e o que é regra |
| 0.5 | Prólogo Narrativo (GABE OS) | Camada narrativa: nome, Inerte, Sombras, Rank, Atos. Cede ao Kernel e aos Pilares |
| I | Fundação | Doutrina, axiomas, níveis de gamificação |
| II | Cartografia da Mente (parte I) | Método de mapeamento e o Atlas: Órbita, Sabedoria, Fábrica, Muralha |
| III | Cartografia da Mente (parte II) | Cidadela e seus distritos, Terras Externas, Estradas, Clima |
| IV | Atributos e Skills | INT, SENSE, AGI, STR, VIT, WILL |
| V | Motor de Missões e Economia | Dificuldade, Urgência, Medo, XP, RP, recompensas |
| VI | Bestiário | Bosses e como enfrentá-los |
| VII | Protocolos e Modos Operacionais | Rotinas, falha, retomada, modo mínimo |
| VIII | Kernel de Realidade | Pisos inegociáveis, Alerta Vermelho |
| IX | Telemetria e Métricas | Baseline, painéis, critérios de revisão |
| X | LifeOS-App | Configuração, convenções, backup |
| XI | Implementação | Fases e rituais |
| XII | Core Questlines (Transe e Voz) | Linhas de missão longas com skill tree |
| XIII | Princípios de Game Design | Critério de desenho: pilares, teste de decisão, armadilhas |
| XIV | Earthrealm | Reino externo: regiões, Boss Real, Austeridade, Forja, Altar |
| Anexos | Templates, glossário | Uso rápido |

> **Hierarquia dos nomes.** **GABE OS** é o nome narrativo do sistema e da interface que só você vê; **M2G-I** é a doutrina (regras, mapa, economia, Kernel); **LifeOS** e a planilha são a ferramenta onde se executa e se registra. Quando houver conflito, vale a precedência **Kernel → Pilares → Narrativa** (0.3 e 0.5.1).

---

# PARTE 0 — ESTATUTO: NARRATIVA VS. SISTEMA

O M2G-I tem **duas camadas** que não se misturam.

## 0.1 Camada Narrativa (interna, soberana)

É a sua linguagem mental: o Arquiteto, o Ego Superior, a Lei Suprema, a Nave, a Cidade, os bosses. Ela existe **para você, feita por você**. Não precisa de prova, não promete resultado ao mundo e não é avaliada por métricas. Sua função é dar **comando, coragem e sentido**.

Tudo o que aparece como convicção absoluta neste documento (a Lei Suprema, a Declaração de Soberania, o Prompt Master) pertence a esta camada.

## 0.2 Camada Operacional (o sistema)

São as regras que você executa e mede: missões, XP, hábitos, métricas, protocolos, revisões. Ela é **desenhada para funcionar independentemente do que você sente**. Esse é o significado prático da frase "nada que eu sinta desestabiliza o sistema":

- O sistema não depende de motivação, porque a unidade mínima de ação é pequena (Missão Mínima).
- O sistema não depende de dias bons, porque existem **três modos de operação** (Normal, Mínimo, Sobrevivência) que reduzem a exigência sem encerrar o jogo.
- O sistema não depende de perfeição, porque falha é evento registrado, não sentença.

A estabilidade vem do **desenho**, não de suprimir o que se sente. Sentir é telemetria; o comando continua com o Arquiteto.

## 0.3 Cláusula de Integridade

Uma única regra liga as duas camadas, e ela existe para proteger a própria narrativa:

> **A Narrativa comanda a resposta. O Kernel de Realidade (Parte VIII) verifica o terreno.**

Se os sinais do Kernel indicarem que o corpo ou a vida real estão sendo prejudicados de forma persistente, o Arquiteto faz o que um bom comandante faz: reduz a carga, aciona recursos externos e preserva a nave. Isso não enfraquece a Lei Suprema; é a aplicação dela ("nada fica sem resposta" inclui responder a esses sinais).

## 0.4 Regra de ouro das metáforas

As metáforas deste documento são **narrativas pessoais criadas por você, com bom senso e pé no chão**. Para manter essa honestidade, cada elemento do mapa mental recebe um selo de confiança (ver 9):

- **\[H\] Hipótese** — parece fazer sentido, ainda não observei.
- **\[O\] Observado** — apareceu em registros pelo menos 3 vezes.
- **\[V\] Validado** — mudou comportamento quando agi sobre ele.

A cidade é **bússola, não verdade científica**. Ela vale na medida em que melhora decisões reais.

---

# PARTE 0.5 — PRÓLOGO NARRATIVO (GABE OS)

> *Camada Narrativa. Proposta R3. Tudo \[H\] até a Revisão Cartográfica.* A narrativa dá **comando, coragem e sentido**. Ela **não cria mecânica, fórmula nem métrica**: só dá nome ao que já existe.

## 0.5.1 Estatuto e precedência

1. **Precedência:** Kernel → Pilares → Narrativa. A narrativa cede em qualquer conflito (42.8). Em dúvida, usa-se o texto neutro.
2. **Selo \[H\]:** nomes, ranks, siglas e títulos são hipóteses até a Revisão Cartográfica.
3. **Regra de tradução (Pilar 5):** toda figura narrativa aponta para uma regra real (glossário, Anexo B). Figura sem regra por trás é decoração e **não entra**.
4. **Fora da narrativa, sempre:** o Altar (81), textos de crise e do Kernel, o Protocolo de Encaminhamento (77.2) e qualquer dado sensível.
5. **A narrativa troca palavras, não números.** XP, RP, nível, Pisos e gatilhos do Kernel são idênticos com ou sem o tom do Painel.

## 0.5.2 O texto do Prólogo

O texto autobiográfico do Prólogo é **conteúdo do usuário** (D-39, D-49). Fica em arquivo local, **fora de repositório público**, e é exibido de forma opcional e dispensável. Ele não faz parte das regras do sistema.

## 0.5.3 Nome: GABE OS e MAKER (D-33, decidido em 28/10/2026)

| Sigla | Leitura oficial \[H\] |
| --- | --- |
| **GABE** | **G**ame · **A**rchitect · **B**lueprint · **E**ngine |
| **MAKER** (classe) | **M**eta-gamification **A**rchitect, **K**ernel-**E**ngineered **R**ealms |

## 0.5.4 Visão do Painel e Sincronização

**Visão do Painel** é a habilidade nativa de enxergar um evento como gatilho, rota, custo e missão. **Sincronização** é uma **leitura narrativa** do Nível geral, dos selos \[O\]/\[V\] e das Revisões. **Não é métrica nova**: se a interface a mostrar, mostra esses números existentes, sem cálculo novo (Pilar 3).

Estranheza persistente, sensação de irrealidade ou insônia com ansiedade **não são narrativa**: viram tema do **Kernel (G8)** e de profissional (66.4).

## 0.5.5 Dois reinos

| | **A Cidade** (mente) | **Earthrealm** (mundo) |
| --- | --- | --- |
| Inimigo | Generais do Inerte | Gates (Boss Real) |
| Como se vence | Contenção; **nunca eliminado** | Marcos com evidência; **pode ser Derrotado** |
| Loot | Selo \[V\], Sombra extraída | Loot real, conhecido de antemão |

Referências: Partes II, III e XIV.

## 0.5.6 O Inerte, Inércia × Recuperação e Extração

1. **O Inerte** é o padrão interno sem comando, em três frentes: **Estagnação, Descontrole e Voz Interna**. Não é vilão moral e **não é destruído: é governado**.
2. **Generais do Inerte** são os bosses internos do Boss Rush (28 a 30). Os nomes são provisórios (D-34).
3. **Contido** = métrica dentro da meta por 4 semanas (28).
4. **Zona de Retomada** = falha ou sequência quebrada como **evento neutro de retomada**, sem punição (34).
5. **Recuperação × Inércia** *(teste \[H\], sem mecânica)*: descanso planejado, com início e fim, que melhora o corpo é **Recuperação** (Pisos, direito); parar por evitação, sem fim, é **Inércia**.
6. **Extração:** um general **Contido** pode virar Sombra interna; ele **segue monitorado** e não é marcado como eliminado.

## 0.5.7 Exército de Sombras

**Sombra** é uma capacidade extraída de algo que você **já domina**, e que passa a rodar sob o seu comando.

1. **Só se extrai o que foi dominado:** toda Sombra nasce de uma **Prova** ou de um **boss Contido**, **com evidência**.
2. **Ritual obrigatório:** fazer à mão → documentar → delegar.
3. **Ramos:** Interna, Externa e Ressurreição (projeto, sistema ou hábito abandonado: **autópsia primeiro**, depois Teste dos 5 Pilares, depois missão com Missão Mínima).
4. **Fases 0 e 1:** nenhuma Sombra nova gera XP. Construir Sombra é **Engenharia** (entra no teto de 25%, item 25), salvo entrega real do Workfront com evidência (D-37).
5. **Sombra Externa:** **dinheiro, mensagens a pessoas e ações irreversíveis exigem o seu "sim"**. A Sombra não fala em seu nome nem se passa por ninguém.
6. **Cada Sombra** declara o **custo de manutenção** (min/semana) e o critério de remoção. Sem revisão em **60 dias** vai para o **Arquivo** (como as skills, item 20).
7. **Teto:** até **5** Sombras ativas (D-36).
8. **Patentes:** Soldado, Cavaleiro, Capitão, Marechal. Promoção de um degrau por vez, com evidência de operação, não por tempo.

## 0.5.8 Classe e Rank

A **Classe** é **Maker**. O **Rank** é uma **fotografia pessoal** do Nível geral: **nunca desce**, **nunca é exibido a outras pessoas**, não é ranking (42.2) e **só sobe** com o nível correspondente **e** a Revisão de Patente concluída (46) **e** sem Alerta Vermelho aberto. **XP sozinho não promove.** Se o nível saltar mais de uma faixa entre Revisões, promove-se **uma faixa por Revisão** (D-35).

| Rank | Título \[H\] | Nível geral | XP total ao entrar |
| --- | --- | --- | --- |
| **E** | Desperto | 0–4 | 0 |
| **D** | Aprendiz de Forja | 5–9 | 2.500 |
| **C** | Artífice | 10–14 | 10.000 |
| **B** | Engenheiro | 15–19 | 22.500 |
| **A** | Mestre Arquiteto | 20–24 | 40.000 |
| **S** | Maker Primordial | 25+ | 62.500 |

*(Nível geral = ⌊√(XP ÷ 100)⌋, item 19. "Alerta Vermelho aberto" = Kernel em `red` ou `g7` na data da Revisão de Patente, ou evento `red`/`g7` ainda não reconhecido: D-50 do handoff.)*

## 0.5.9 A Forja

O corpo é a primeira forja, **sempre acima do piso de movimento**. Esta figura mapeia a **Forja Corporal** (80) e a **Oficina Experia** (15.6). **Não cria código nem regra nova.**

## 0.5.10 O que não se importa dos animes

| Elemento | Como fica | Regra |
| --- | --- | --- |
| Missão diária com penalidade grave | Zona de Retomada, Missão Mínima | 34 |
| Contagem regressiva e quests que expiram | Só **prazos reais** | 71.2 |
| Drops e caixas aleatórias | Recompensa previsível e escolhida | 71, armadilha 2 |
| Treinar até quase morrer | Pisos antes de missões; Overclock Falso é boss | 40, 29 |
| Poder garantido pelo roteiro | A postura é garantida, o desfecho não; **Prova nunca depende de resultado incontrolável** | 55, princípio 1 |
| Solidão absoluta | Execução solitária, **apoio nunca**; Piso de Conexão | 40 |
| Sistema que decide por ele | O Painel **sugere**; o Arquiteto decide | Anexo C |

## 0.5.11 Aliados, Guilda e a regra do tom

- **Aliados** são as pessoas do Cartão de Emergência (Anexo D). **Pessoas, não NPCs:** sem XP, nota ou papel de missão (42.2).
- **Guilda de Cura** é o nome narrativo do **Protocolo de Encaminhamento** (77.2). Acioná-la é uso correto do sistema, nunca derrota. O nome é **só rótulo**: o texto do protocolo é fixo.
- **Kernel («Alfred»)** verifica o terreno e diz quando parar. Vence a narrativa.
- **G7 e Alerta Vermelho desligam o tom do Painel.** Com o Kernel em `red` ou `g7`, e em toda tela de crise, usa-se linguagem simples, sem jargão de jogo. O tom só existe com o Kernel em `none` ou `yellow`, e se você o ligou (modo `painel`).

## 0.5.12 Arco em Atos

O Ato é um **rótulo derivado da fase**. Não é estado nem gate. Os gates que ativam funcionalidades continuam sendo os do item 52.

| Ato | Rótulo \[H\] | Fase | Gate de saída |
| --- | --- | --- | --- |
| 0 | O Despertar | 0 | 14 dias de registro |
| I | Treino Secreto | 1 | Revisão de 30 dias |
| II | A Primeira Dungeon | ~dia 44 | Resultado "Continuar" (46) |
| III | A Cidade Urbanizada | 2 | Distritos e Estradas em \[O\] |
| IV | A Forja e os Portões | 3 | Revisão de Patente |
| V | A Ascensão | 4 | Rank por Revisão de Patente |

**Saúde urgente não espera Ato** (52 e 86).

---

# PARTE I — FUNDAÇÃO

## 1. Lei Suprema (narrativa interna)

> **Se existe na realidade, pode ser observado.** **Se pode ser observado, pode ser modelado.** **Se pode ser modelado, pode ser gamificado.** **Se pode ser gamificado, pode ser treinado.** **E o Arquiteto evolui até vencer.**

No sistema operacional, essa lei se traduz em método: **nada fica sem hipótese testável.** O que a lei garante é a *postura* (nunca abandonar o comando), não o resultado de cada batalha.

## 2. Declaração de Soberania Interna

- Eu sou o Arquiteto.
- Eu sou o desenvolvedor do meu sistema; feedback é dado, não sentença.
- Convicção absoluta na capacidade de resposta. Flexibilidade absoluta quanto ao método.
- Plano A falha: plano B. Plano B falha: dados e plano C. Plano C falha: reduzir escala, mudar ambiente, buscar recurso externo, reformular o problema.
- Perder uma batalha não é perder a guerra; perder a guerra não é perder a identidade.

## 3. A Arma Suprema: Gamificação Universal Consciente

```
Evento → Observação → Nomeação → Modelagem → Missão → Ação → Registro → XP → Patch
```

## 4. Os quatro níveis

| Nível | Nome | Pergunta que responde |
| --- | --- | --- |
| 0 | Realidade Bruta | O que de fato está acontecendo? |
| 1 | Gamificação | Que missão representa isso? |
| 2 | Meta-Gamificação | Qual sistema (gatilho, horário, métrica) sustenta a missão? |
| 3 | Meta-Meta-Gamificação | Por que este padrão existe e qual parte da minha mente o produz? |

O Nível 3 é onde vive o mapa da mente (Partes II e III). É o coração do M2G-I.

## 5. Axiomas (versão final)

1. **O Arquiteto é o desenvolvedor.** Regras, missões e recompensas são suas.
2. **Falha é bug, não identidade.** A pergunta é "qual mecânica falhou?".
3. **Nenhum traço é fixo por decreto.** "Eu sou assim" é log antigo; vira hipótese a ser testada.
4. **O corpo é hardware.** Sono, comida, água, movimento e recuperação são infraestrutura (e inegociáveis, ver 40).
5. **O subconsciente é aliado.** Responde a repetição, contexto, ritmo, símbolo, segurança.
6. **Impulso é informação.** Não é ordem nem inimigo moral.
7. **A realidade é o kernel.** Nenhuma construção mental substitui obrigações, relações, saúde, dinheiro.
8. **Progresso é acúmulo, não perfeição.**
9. **Ambiente vence força de vontade.** Feche o portão antes de lutar com o monstro.
10. **O sistema serve à vida.** Se a configuração vira trabalho em si, o sistema falhou.
11. **(Novo) O mapa é vivo.** Toda parte da cidade é revisável; mapa sem revisão vira ficção.
12. **(Novo) Medir antes de mudar.** Sem baseline não existe evolução, só impressão.

---

# PARTE II — CARTOGRAFIA DA MENTE (I)

> **Objetivo central do M2G-I:** construir um mapa útil da própria mente, para detectar mais cedo o que acontece, escolher melhor a resposta e treinar com precisão.

## 6. Princípios do mapa

1. **Território antes de mapa.** Primeiro se observa (registro), depois se desenha. Nenhum distrito nasce de imaginação pura.
2. **Cada elemento tem função real.** A estética é a embalagem; a função é o que importa (que processo mental ou corporal esse lugar representa?).
3. **Cada elemento tem uma ficha.** Sem ficha, é decoração.
4. **Cada elemento tem portões.** O que entra, o que sai, o que o ativa.
5. **Mapa versionado.** Toda mudança importante gera uma nova revisão (R1, R2…).
6. **Selo de confiança \[H\]/\[O\]/\[V\].** O mapa nunca finge saber mais do que sabe.
7. **Utilidade é o critério.** Um distrito só continua no mapa se ajudar a decidir algo.

## 7. Camadas do mapa

```
ÓRBITA ............ observação, comando (Fortaleza Celeste)
SUPERFÍCIE ........ cognição e funções executivas (Distrito da Sabedoria)
SUBSOLO ........... corpo, energia, interocepção (Fábrica de Bioengenharia)
FRONTEIRA ......... homeostase, resistência à mudança (Muralha Titânica)
CIDADELA .......... automático, emocional, hábitos, identidade
TERRAS EXTERNAS ... estados prolongados (biomas de humor e energia)
ESTRADAS .......... cadeias de hábito entre distritos
CLIMA ............. estado emocional do dia
```

### Leitura rápida

- **Onde estou?** (Qual distrito ou bioma está ativo agora?)
- **Qual é o clima?** (Humor/energia, 1–10.)
- **Qual estrada estou percorrendo?** (Qual cadeia de hábito começou?) **Ou criou outra estrada**
- **Quem está no comando?** (Nave ou algum Guardião/Forno?)

## 8. Método de cartografia (o que fazer na prática)

### 8.1 Expedição (registro curto)

Toda vez que algo relevante acontece (impulso, travamento, explosão de foco, queda de energia), faça um registro de 30 segundos:

```
EXPEDIÇÃO
Quando/onde: ___
Clima (1-10): ___
Distrito ou bioma ativo (palpite): ___
Gatilho: ___
O que fiz: ___
Custo/benefício: ___
```

Meta de Fase 0–1: **3 expedições por dia**, mínimo. Elas alimentam o mapa.

### 8.2 Ficha de Distrito

Cada distrito tem uma ficha com estes campos:

```
DISTRITO: ___
Camada: ___
Função real: ___
Como sei que está ativo: ___ (sinais no corpo, pensamento, comportamento)
Portões (o que ativa): ___
Saídas (para onde leva): ___
Habitantes (padrões, vozes, hábitos): ___
Boss associado: ___
Missões de fortalecimento: ___
Métrica: ___
Selo de confiança: [H]/[O]/[V]
Revisão: R__ (data)
```

### 8.3 Mapa de Rotas (cadeias)

A maioria dos comportamentos é uma cadeia que passa por vários distritos. Registre as cadeias recorrentes:

```
ROTA: Noite sem tarefa → Tundra (solidão) → Portão do celular → Forno (rolagem infinita) → Culpa (Eco) → sono ruim
PONTO DE INTERVENÇÃO MAIS BARATO: fechar o portão do celular às 22h
```

O ponto de intervenção costuma estar **cedo na cadeia** (ambiente, horário, preparo), não no fim (força de vontade).

### 8.4 Mapa de Calor

Semanalmente, conte as expedições por distrito/bioma. O distrito com mais registros é o **Território Dominante** da semana. Isso mostra onde a mente realmente vive, não onde você acha que vive.

### 8.5 Revisão Cartográfica (mensal)

Uma vez por mês:

1. Promover elementos \[H\] → \[O\] → \[V\] com base nos registros.
2. Rebaixar ou remover o que não gerou nenhum registro.
3. Criar novos distritos apenas se houver padrão novo recorrente (≥3 expedições).
4. Redesenhar as Estradas mais frequentes.
5. Salvar a nova revisão do mapa (R+1).

## 9. Selo de confiança e regras de promoção

| Selo | Como se ganha | Uso |
| --- | --- | --- |
| **\[H\]** | Intuição, leitura, comparação | Hipótese de trabalho; pode ser descartada sem culpa |
| **\[O\]** | ≥ 3 registros independentes | Entra em decisões de rotina |
| **\[V\]** | Uma intervenção mudou o comportamento (medida) | Vira protocolo permanente |

---

# ATLAS — AS TRÊS PRIMEIRAS CAMADAS

## 10. Fortaleza Celeste (Órbita)

**Estética.** Nave capitânia, silenciosa, escura, tecnológica. Painéis holográficos de telemetria ao redor do trono. **Função real.** Metacognição: sair da fusão com um estado e observá-lo ("estou com medo" em vez de "sou o medo"). **Como sei que estou aqui.** Consigo nomear o estado, notar o corpo e escolher a próxima ação com alguma distância. **Como saio daqui sem querer.** Cansaço, fome, estresse alto, pressão social: a Nave perde comunicação e a mente "cai" para a Cidade.

### Comandos da Nave

| Comando | Função |
| --- | --- |
| `SCAN` | Identificar estado interno |
| `CLASSIFY` | Nomear o tipo de evento |
| `ZOOM OUT` | Ampliar a perspectiva temporal |
| `ISOLATE` | Separar fato, interpretação, emoção, reação |
| `DEPLOY` | Enviar missão mínima |
| `PATCH` | Corrigir regra |
| `LOG` | Registrar |
| `RETURN` | Voltar à ação concreta |

### Protocolo de Ancoragem Orbital (9 passos, \~2 min)

1. Pausa física de 10 segundos.
2. Respiração: inspirar 4 s, expirar 6 s (3 ciclos).
3. Nomear: "Isto é \_\_\_."
4. Localizar no corpo.
5. Classificar: ameaça real, sinal fisiológico, hábito ou interpretação.
6. Subida orbital: "Estou na Nave. Isto é telemetria."
7. Comando mínimo: qual é a menor ação possível?
8. Executar.
9. Registrar intensidade antes/depois.

**Métrica do distrito:** número de ancoragens completas por semana; tempo médio entre captura e retorno à Nave. **Boss do distrito:** o *Sequestro Silencioso* — você percebe 40 minutos depois que estava capturado. Patch: alarmes de checagem (2–3 por dia) com a pergunta "Quem está no comando?". **Selo inicial:** \[H\]

---

## 11. Distrito da Sabedoria (cyberpunk)

**Estética.** Metrópole vertical, laboratórios de luz azul, bibliotecas flutuantes, escolas de magia tecnológica, runas holográficas. **Função real.** Funções executivas e aprendizado: atenção dirigida, memória de trabalho, planejamento, raciocínio, linguagem, criação. **Como sei que está ativo.** Consigo sustentar um problema, formular passos e escrever sobre ele sem me dispersar.

### Estruturas

| Estrutura | Função real | Regra |
| --- | --- | --- |
| Biblioteca Infinita | Conhecimento, modelos, resumos | Toda informação tem destino: aplicar, ensinar, criar, testar ou arquivar com propósito |
| Laboratório de Modelos | Frameworks para problemas recorrentes | Um modelo novo por semana, aplicado a um caso real |
| Linguistic Archive | Idiomas como sistema decodificável | Missão: compreender, produzir e corrigir linguagem em situações reais |
| Torre de Estratégia | Decisão | Antes de decisões complexas: objetivo real, restrição, menor alavanca, teste de 24h, critério de sucesso |

**Boss do distrito:** o *Analista Paralisante*. "Só mais um vídeo", "preciso entender tudo antes". Patch: limite de pesquisa (tempo fixo), versão 0.1 antes de otimizar, ação de 10 minutos. **Métricas:** minutos de foco profundo/dia; itens do Linguistic Archive praticados/dia; razão consumo/produção (tempo estudando ÷ tempo criando/aplicando); meta ≥ 1:1 ao fim de 90 dias. **Selo inicial:** \[H\]

---

## 12. Fábrica de Bioengenharia Avançada (subsolo)

**Estética.** Complexo industrial subterrâneo, metal escuro, tubulações energizadas, tanques de recuperação, nanorrobôs. **Função real.** O corpo como infraestrutura: sono, alimentação, hidratação, treino, luz, recuperação, sinais de fome, dor, cansaço. **Moeda: MELD.** Energia biológica disponível (física e cognitiva). Não é motivação.

| MELD sobe com | MELD cai com |
| --- | --- |
| Sono adequado | Privação de sono |
| Refeições estáveis, proteína | Alimentação caótica |
| Água | Excesso de telas |
| Treino de força, caminhada | Sedentarismo |
| Luz solar | Estresse crônico |
| Respiração e descanso real | Excesso de cafeína, álcool |

### Módulos

| Módulo | Função | Métrica |
| --- | --- | --- |
| Sleep Core | Sono e regeneração | Horas, regularidade, qualidade percebida |
| Fuel Reactor | Alimentação e energia | Refeições estáveis, proteína, água |
| Combat Foundry | Força e capacidade | Treinos, cargas, mobilidade |
| Cooling System | Recuperação e estresse | Pausas, respiração, luz, desconexão |
| Sensor Array | Sinais corporais | Fome, dor, cansaço, humor (1–10) |

**Regra de Ouro da Fábrica:** *Não peça performance a um hardware que você não manteve.* Antes de culpar "falta de disciplina", faça o Checklist da Fábrica: dormi? comi? bebi água? me movimentei? estou sobrecarregado? **Pisos inegociáveis:** ver 40. A Fábrica nunca "fecha" por causa de XP. **Boss do distrito:** o *Overclock Falso*. Promete produtividade, cobra colapso futuro. **Selo inicial:** \[O\] (é o distrito com mais base objetiva).

---

## 13. Muralha Titânica (fronteira)

**Estética.** Parede colossal que separa a Superfície do coração automático. **Função real.** Homeostase: a tendência do organismo e da mente a manter padrões conhecidos, inclusive os que atrapalham. A resistência à mudança é um **sinal de que a mudança foi grande demais ou insegura**, não de que você é fraco.

### Regras

- A Muralha não é escalada por força; é **atravessada por repetição segura**.
- Mudar muita coisa de uma vez aciona defesas (procrastinação, irritabilidade, exaustão, colapso de rotina).
- Estratégia: **Cavalos de Troia**, pequenos rituais repetidos em contexto estável.

| Em vez de | Cavalo de Troia |
| --- | --- |
| "Nunca mais cedo a impulsos" | "Quando sentir o impulso, espero 10 minutos e faço X" |
| "Vou estudar 6 horas" | "Abro o material por 12 minutos" |
| "Vou comer perfeito" | "Incluo proteína na primeira refeição" |

**Métrica:** taxa de execução da Missão Mínima (%) nas últimas 4 semanas; número de "escaladas" (mudanças grandes) vs. "cavalos" (mudanças pequenas) por mês; meta de razão ≥ 1:4. **Selo inicial:** \[O\]

---

# PARTE III — CARTOGRAFIA DA MENTE (II)

> As quatro primeiras camadas (Órbita, Superfície, Subsolo, Fronteira) são a **infraestrutura**. Esta parte descreve onde a vida acontece: a **Cidadela** (o automático), as **Terras Externas** (estados prolongados), as **Estradas** (cadeias) e o **Clima** (estado do dia).

## 14. Cidadela — visão geral

**Estética.** Cidade antiga e viva, murada por dentro da Muralha Titânica: ruas, praças, torres, fornos, jardins, becos. Parte dela é bela, parte é perigosa, e as duas são suas.
**Função real.** O sistema automático: emoções, hábitos, impulsos, identidade, vínculos. É a parte que age **antes** de você decidir.
**Regra de governo.** A Cidadela não é inimiga e não será demolida. Ela é **urbanizada**: iluminar becos, plantar jardins, instalar portões, abrir estradas melhores. Quem governa é a Nave (Órbita); os distritos têm voz, mas não têm o trono.

### Os oito distritos

| # | Distrito | Função real (resumo) | Boss principal |
| --- | --- | --- | --- |
| 15.1 | Forno dos Impulsos | Busca de recompensa rápida, impulsos, hábitos de alívio | Hidra do Scroll |
| 15.2 | Jardim dos Hábitos | Rotinas construídas, repetição que cresce | Rotina Quebrada |
| 15.3 | Câmara dos Ecos | Ruminação, culpa, autocrítica | O Eco |
| 15.4 | Salão dos Espelhos | Identidade, autoimagem, comparação | O Juiz de Cera |
| 15.5 | Bairro dos Vínculos | Relações, pertencimento, conflito | Espectro da Rejeição |
| 15.6 | Oficina Experia | Trabalho, criação, construção do negócio | Perfeccionista de Ferro |
| 15.7 | Mercado | Dinheiro, decisões de consumo, segurança material | Comprador de Alívio |
| 15.8 | Santuário | Prazer saudável, descanso ativo, segurança, sentido | Culpa do Descanso |

Os oito são **hipóteses iniciais \[H\]**. A Revisão Cartográfica (8.5) promove, funde, renomeia ou remove.

## 15. Distritos da Cidadela

### 15.1 Forno dos Impulsos

**Estética.** Bairro de fornalhas acesas dia e noite, luz laranja, fumaça doce, vitrines que piscam.
**Função real.** Onde a mente busca alívio ou recompensa rápida: rolagem infinita, comida por tédio, compras por impulso, qualquer hábito que alivia agora e cobra depois.
**Como sei que está ativo.** Inquietação, "só um pouco", piloto automático, passar o tempo sem perceber, mão indo ao celular antes do pensamento.
**Portões (ativadores).** Tédio, cansaço, solidão, tarefa temida, noite sem estrutura, celular à mão.
**Saídas.** Câmara dos Ecos (culpa), Tundra (isolamento), sono ruim.
**Regra do distrito.** Impulso é **informação**, não ordem nem inimigo moral (Axioma 6). A pergunta é: *o que este forno está tentando aquecer?*
**Missões de fortalecimento.** Janela de 10 minutos (33), portão do celular fechado em horário fixo, substituto de menor custo (água, caminhar, respirar, alongar), registro de cada episódio no Boss Rush (28).
**Métricas.** Episódios/semana; intensidade média (0–10); % de episódios em que a Janela de 10 minutos foi usada; horário de pico.
**Selo inicial:** \[H\]

### 15.2 Jardim dos Hábitos

**Estética.** Terraços com plantas que crescem com o cuidado diário e murcham sem ele (espelha o Habit Garden do LifeOS-App).
**Função real.** Rotinas já automatizadas ou em construção. É o **inverso do Forno**: o lugar onde repetição vira estrutura.
**Como sei que está ativo.** Fazer algo "sem pensar" que me faz bem; sentir falta quando pulo.
**Regra do distrito.** Poucas plantas, bem regadas. No máximo **3 hábitos ativos** na Fase 1; um novo só entra quando um antigo estiver estável por 21 dias consecutivos ou 80% em 4 semanas.
**Missões de fortalecimento.** Hábito âncora (acoplado a algo que já existe), versão mínima de 2 minutos, retomada no próximo bloco depois de falha (34).
**Métricas.** % de dias com a Missão Mínima; maior sequência; plantas vivas vs. murchas.
**Boss:** *Rotina Quebrada* (um dia ruim vira uma semana perdida). Patch: regra "nunca falhar duas vezes seguidas".
**Selo inicial:** \[H\]

### 15.3 Câmara dos Ecos

**Estética.** Salas de pedra com acústica perfeita: cada frase volta mais alta.
**Função real.** Ruminação, culpa, repetição mental de erros, autocrítica em loop.
**Como sei que está ativo.** O mesmo pensamento pela terceira vez; tom de voz interno duro; resumo mental do que "sempre" dá errado.
**Portões.** Falha recente, noite, silêncio, cansaço, comparação.
**Regra do distrito.** Culpa útil aponta para **uma ação de reparo**; o Eco repete sem agir. Quando não há ação de reparo possível, o Eco é ruído.
**Missões de fortalecimento.** `ISOLATE` (fato, interpretação, emoção, reação), escrever a frase como um comandante falaria com um subordinado que errou (firme, específico, sem humilhação), ação de reparo mínima, mudar de ambiente por 5 minutos.
**Métricas.** Episódios de ruminação/semana; tempo médio até o `RETURN`.
**Boss:** *O Eco*. **Selo inicial:** \[H\]

### 15.4 Salão dos Espelhos

**Estética.** Galeria de espelhos que mostram versões: o fracassado, o gênio, o fraude, o herói.
**Função real.** Identidade e autoimagem; comparação social; a tendência de transformar eventos em veredito sobre quem eu sou.
**Como sei que está ativo.** Frases com "eu sou", "sempre", "nunca"; comparação com outras pessoas; inflar ou desabar com um único resultado.
**Regra do distrito.** Axioma 3: nenhum traço é fixo por decreto. "Eu sou assim" é log antigo. Reescrever como **comportamento observável + hipótese**.
**Missões de fortalecimento.** Trocar "eu sou X" por "nesta situação eu fiz X, e testarei Y"; registrar 1 evidência real de progresso por semana (não por sentimento).
**Métricas.** Nº de reformulações "eu sou" → "eu fiz"; evidências registradas/semana.
**Boss:** *O Juiz de Cera* (veredito pronto antes dos fatos). **Selo inicial:** \[H\]

### 15.5 Bairro dos Vínculos

**Estética.** Casas, praças e pontes iluminadas. Cada morador é uma **pessoa real**.
**Função real.** Relações: família, amigos, parceiros, clientes. Pertencimento, conflito, cuidado.
**Regra inegociável.** **Pessoas não são NPCs.** Nenhuma pessoa recebe nota, XP ou função de "missão". A gamificação organiza **o meu comportamento** nas relações (ligar, responder, ouvir, pedir desculpas), nunca a pessoa.
**Como sei que está ativo.** Pensamento em alguém, desejo de contato, tensão em conversa pendente.
**Missões de fortalecimento.** 1 contato intencional por semana com alguém importante; resposta a mensagem adiada; conversa difícil com preparo em 3 linhas (fato, pedido, limite).
**Métricas.** Contatos intencionais/semana; conversas pendentes abertas.
**Boss:** *Espectro da Rejeição* (evitar contato por antecipar o pior). **Selo inicial:** \[H\]

### 15.6 Oficina Experia

**Estética.** Galpão de criação com bancadas, protótipos, painéis de agentes em operação.
**Função real.** Trabalho e construção: Experia Solutions, automações, clientes, produto.
**Como sei que está ativo.** Foco em algo que cria valor; entregas pequenas e concretas.
**Regra do distrito.** **Entrega antes de ferramenta.** Configurar, reorganizar ou refinar o sistema não conta como produção. Axioma 10.
**Missões de fortalecimento.** Versão 0.1 em até 90 minutos; uma entrega visível por dia útil; bloco de foco com início e fim definidos.
**Métricas.** Entregas/semana; minutos de foco profundo/dia; razão consumo/produção (11).
**Boss:** *Perfeccionista de Ferro* (não entregar até estar perfeito) e *Analista Paralisante* (29). **Selo inicial:** \[H\]

### 15.7 Mercado

**Estética.** Praça de feira com banquinhas, placas, promoções, cofres no fundo.
**Função real.** Dinheiro e consumo: decisões de compra, orçamento, reserva, receitas.
**Como sei que está ativo.** Vontade de comprar para alívio; conferir saldo com ansiedade ou evitar conferir.
**Regras.** Compras não essenciais acima de um valor-limite (definir em 51) esperam **48 horas**. Revisão financeira semanal curta (15 min), no mesmo horário.
**Métricas.** Compras por impulso/mês; dias entre vontade e compra; revisões financeiras feitas/semana.
**Boss:** *Comprador de Alívio*. **Selo inicial:** \[H\]

### 15.8 Santuário

**Estética.** Pátio com água, madeira, luz quente, um lugar onde nada precisa ser provado.
**Função real.** Prazer saudável, descanso ativo, sentido, lazer sem culpa, segurança emocional.
**Regra do distrito.** O Santuário **não é prêmio**. Faz parte da infraestrutura e vale mesmo em dia de baixa produtividade. Descanso não se compra com XP (ver 40 e 26).
**Missões de fortalecimento.** Um bloco diário de prazer sem tela de consumo passivo; contato com natureza ou luz solar; hobby sem meta de desempenho.
**Métricas.** Dias com pelo menos 1 bloco de Santuário; percepção de recuperação (1–10).
**Boss:** *Culpa do Descanso* (sentir que descansar é perder). Patch: lembrar o Axioma 4 (o corpo é hardware). **Selo inicial:** \[H\]

## 16. Terras Externas (biomas de estados prolongados)

Os distritos são lugares; os biomas são **estados que duram horas ou dias** e colorem tudo. Cada bioma tem sinais, causas prováveis, a **ação mais barata** e uma saída.

| Bioma | Estado | Sinais | Ação mais barata | Saída |
| --- | --- | --- | --- | --- |
| Planície Solar | Energia estável, humor neutro a bom | Ação flui, decisões claras | Aproveitar para a missão mais difícil | — |
| Floresta Densa | Foco profundo | Tempo some, pouca distração | Proteger o bloco; evitar interrupções | Pausa planejada |
| Tundra | Solidão, desconexão | Frio emocional, isolamento, tela como cobertor | Contato humano curto (mensagem, voz) | Bairro dos Vínculos |
| Deserto | Apatia, sem vontade nem prazer | Nada atrai, tudo parece igual | Água, luz, caminhar 10 min, Missão Mínima | Planície, se o corpo recuperar |
| Pântano | Ansiedade, ruminação | Pensamentos pegajosos, corpo tenso | Ancoragem Orbital (10), exalação longa | Câmara dos Ecos → `ISOLATE` |
| Vulcão | Irritação, raiva, hiperativação | Tensão, impaciência, resposta rápida demais | Sair do ambiente, 10 minutos antes de responder | Respiração, movimento |
| Oceano Profundo | Tristeza, melancolia | Peso, vontade de se recolher | Presença, calor, rotina mínima, conversa com alguém | Santuário |

**Regras dos biomas.**
1. **Nomear o bioma já é uma ação.** "Estou no Pântano" tira o estado de "eu sou" e leva a "estou em".
2. **Bioma não é diagnóstico.** É linguagem pessoal para decidir a próxima ação.
3. **Duração importa.** Um bioma que persiste por mais de alguns dias, ou que se aproxima de limiares do Alerta Vermelho (41), deixa de ser tema de gamificação e vira tema de **apoio externo**.
4. **Desertos e Oceanos que se repetem** devem ser conferidos pelo Kernel: sono, comida, luz, movimento, e, se persistirem, profissional de saúde.

## 17. Estradas (cadeias de hábito)

Uma Estrada é uma sequência recorrente que atravessa distritos e biomas. O M2G-I mapeia as cadeias mais frequentes e procura o **ponto de intervenção mais barato**, geralmente **cedo** na cadeia.

### Formato

```
ESTRADA: <nome>
Rota: A → B → C → D → resultado
Frequência: __ por semana
Ponto de intervenção mais barato: ___
Teste (7 dias): ___
Resultado: ___
```

### Estradas iniciais (hipóteses \[H\])

| Estrada | Rota | Intervenção mais barata |
| --- | --- | --- |
| Noite sem tarefa | Tédio → Tundra → Forno → Eco → sono ruim | Portão do celular fechado às 22h e plano para a noite |
| Tarefa temida | Medo → Muralha → Forno → Eco | Cavalo de Troia de 10 minutos antes do portão |
| Pesquisa infinita | Dúvida → Analista Paralisante → aba aberta → tempo perdido | Cronômetro de pesquisa e versão 0.1 |
| Erro pequeno | Falha → Salão dos Espelhos → Eco → abandono | Regra "nunca falhar duas vezes" + ação de reparo |
| Overclock | Empolgação → mudar tudo → exaustão → colapso | Limite de 1 mudança nova por vez |

**Meta:** em 90 dias, ter **5 Estradas documentadas, 3 com intervenção testada, 1 validada \[V\]**.

## 18. Clima (estado do dia)

O Clima é a leitura rápida do dia, para registrar em 10 segundos e comparar ao longo das semanas.

| Clima | Humor/energia | Modo sugerido |
| --- | --- | --- |
| Céu limpo | 8–10 | Normal (e proteger o descanso) |
| Parcialmente nublado | 6–7 | Normal |
| Nublado | 4–5 | Mínimo |
| Chuva | 3 | Mínimo, mais Santuário |
| Tempestade | ≤ 2 | Sobrevivência; checar Kernel |

**Registro diário:** `Clima (1–10)` + `bioma do dia` + `distrito dominante` (opcional). Três campos bastam.
**Leitura semanal:** média do clima, dias de tempestade, bioma mais frequente. Duas semanas seguidas com média ≤ 3 acionam o Alerta Vermelho (41).

---

# PARTE IV — ATRIBUTOS E SKILLS

## 19. Os seis atributos

Os atributos são **capacidades treináveis**, não notas sobre quem você é (Axioma 3). Cada um tem uma origem no mapa, uma forma de crescer e uma pergunta de diagnóstico.

| Atributo | Nome | Origem no mapa | Cresce com | Pergunta de diagnóstico |
| --- | --- | --- | --- | --- |
| **INT** | Inteligência | Distrito da Sabedoria | Estudo aplicado, planejamento, escrita, modelos novos testados | Eu transformei o que aprendi em algo usado? |
| **SENSE** | Percepção | Fortaleza Celeste, Sensor Array | Ancoragens, expedições, nomear estados, leitura do corpo | Percebi o que estava acontecendo enquanto acontecia? |
| **AGI** | Agilidade | Muralha Titânica | Começar rápido, Cavalos de Troia, trocar de contexto, adaptar planos | Quanto tempo levei entre decidir e iniciar? |
| **STR** | Força | Fábrica (Combat Foundry) | Treino de força, tarefas difíceis concluídas, mobilidade | Fiz o difícil mesmo sem vontade? |
| **VIT** | Vitalidade | Fábrica (Sleep Core, Fuel Reactor, Cooling) | Sono, comida, água, luz, recuperação | Meu hardware está mantido? |
| **WILL** | Vontade | Forno, Jardim, Câmara dos Ecos | Janela de 10 minutos, retomadas, consistência, cumprir o combinado | Quando falhei, quanto demorei a voltar? |

**Regras dos atributos.**
1. **Atributo baixo não é defeito. É a próxima missão.**
2. **VIT não é treinado por XP**, é mantido por Pisos inegociáveis (40). O XP de VIT vem de metas **acima** do piso (regularidade, treino, refeições estruturadas), nunca do piso em si.
3. **WILL não mede "força de vontade"**: mede **retomada**. Retomar depressa vale mais do que nunca falhar.
4. O radar dos seis atributos é uma **fotografia semanal**, não um placar contra outras pessoas.

### Distribuição de XP entre atributos

Cada missão recebe **1 atributo primário** (obrigatório) e **até 1 secundário** (opcional). O XP da missão é dividido **70% / 30%** (ou 100% / 0% sem secundário). Não existe XP duplicado.

### Nível de atributo e nível geral

```
Nível de atributo = ⌊ √( XP_do_atributo ÷ 50 ) ⌋
Nível geral       = ⌊ √( XP_total ÷ 100 ) ⌋
```

| Nível geral | XP total acumulado |
| --- | --- |
| 1 | 100 |
| 3 | 900 |
| 5 | 2.500 |
| 10 | 10.000 |
| 15 | 22.500 |
| 20 | 40.000 |

Cada nível exige mais XP que o anterior, o que dá progresso rápido no começo e ritmo estável depois. A cada **Nível geral múltiplo de 5**, o Arquiteto faz uma Revisão de Patente (ver 46).

### Compatibilidade com o LifeOS-App

O LifeOS-App deriva stats próprios dos dados reais (HP, MP, Strength, Intelligence, Charisma, Endurance, segundo o relatório de auditoria consultado). Isso **não coincide** necessariamente com INT/SENSE/AGI/STR/VIT/WILL. Duas saídas, a testar na Fase 1 (ver 51):

| Cenário | Solução |
| --- | --- |
| O LifeOS-App permite atributos ou tags personalizados | Usar `attr:INT`, `attr:SENSE`... como tags nas missões |
| O LifeOS-App não permite | Manter o radar numa planilha semanal e usar os stats do LifeOS-App apenas como leitura auxiliar |

## 20. Skills

**Skill** é uma habilidade específica treinada por missões (como no guia do LifeRPG: a skill só existe depois de usada em alguma missão).

- Toda missão pode receber **1 ou 2 skills**.
- Cada skill pertence a **um atributo primário** e acumula seu próprio XP (mesma fórmula do atributo).
- Skills inativas por 60 dias vão para o **Arquivo** (não são apagadas nem punidas).
- Meta de Fase 1: **no máximo 8 skills ativas**.

### Banco inicial de skills (exemplos para adaptar)

| Atributo | Skills sugeridas |
| --- | --- |
| INT | Automação e agentes de IA, Escrita, Planejamento estratégico, Idiomas (Linguistic Archive) |
| SENSE | Ancoragem Orbital, Expedições, Leitura corporal |
| AGI | Início rápido, Cavalos de Troia, Troca de contexto |
| STR | Treino de força, Tarefas difíceis, Mobilidade |
| VIT | Sono regular, Alimentação estruturada, Recuperação |
| WILL | Janela de 10 minutos, Retomada, Cumprir combinados |

Skills são **vivas**: renomeie, funda ou divida na Revisão mensal.

---

# PARTE V — MOTOR DE MISSÕES E ECONOMIA

> Esta parte adapta a mecânica do guia do LifeRPG (Dificuldade, Urgência, Medo, XP, RP e preço de recompensas) à escala e às regras do M2G-I. Onde há diferença, ela é **declarada**.

## 21. Anatomia de uma missão

### Hierarquia

```
Objetivo → Épico → Meta → Tarefa
```

Espelha a estrutura do LifeOS-App. Uma missão pode ter **uma missão-mãe** e várias filhas (e filhas podem ter filhas). Missões-filhas servem para quebrar um projeto grande.

### Campos mínimos

| Campo | Obrigatório | Observação |
| --- | --- | --- |
| Título | Sim | Verbo + objeto: "Escrever rascunho do relatório" |
| Descrição curta | Sim | Uma linha |
| Dificuldade (D) | Sim | 10–100%, ver 22 |
| Urgência (U) | Sim | 10–100%, ver 22 |
| Medo (F) | Sim | 10–100%, ver 22 |
| Atributo primário | Sim | Um dos seis |
| Skill | Recomendado | 1 ou 2 |
| Missão-mãe | Opcional | |
| Prazo / horário | Opcional | |
| Duração estimada | Recomendado | Para ordenar e evitar subestimar |
| Repetição | Opcional | Diária, semanal, dias da semana |
| Missão Mínima (versão de 2–12 min) | **Sim** | Garante retomada em dias ruins (32) |
| RP | Automático | Pela tabela 24 |

### Regra de honestidade

**D, U e F são definidos ANTES de começar e não podem ser aumentados depois de concluir.** O Arquiteto pode recalibrar uma missão **para baixo** quando perceber que superestimou. Isso evita a inflação por reavaliação retroativa.

## 22. Sliders: Dificuldade, Urgência e Medo

O guia do LifeRPG recomenda usar a **mesma régua sempre**, para que os valores signifiquem a mesma coisa em semanas diferentes. Esta é a régua adaptada.

| Valor | Dificuldade | Urgência | Medo |
| --- | --- | --- | --- |
| 10% | Trivial | Opcional | Desprezível |
| 20% | Iniciante | Não urgente | Eustresse |
| 30% | Moleza | Livre | Empolgação |
| 40% | Fácil | Baixa | Frio na barriga |
| 50% | Média | Média | Moderado |
| 60% | Difícil | Alta | Preocupação |
| 70% | Desafio | Grande | Pesar |
| 80% | Especialista | Superlativa | Obsessão |
| 90% | Extrema | Imediata | Pavor |
| 100% | Transformacional | Crítica | Mortal |

### Definições resumidas

- **Dificuldade:** Trivial (sem esforço) · Iniciante (acolhe quem nunca fez) · Moleza (rápida e simples) · Fácil · Média (esforço moderado) · Difícil (desafia até quem pratica) · Desafio (pode sobrecarregar até praticantes experientes) · Especialista (exige muita familiaridade e foco intenso) · Extrema · Transformacional (muda a pessoa por dentro mesmo com pouco esforço).
- **Urgência:** Opcional (desejável, não necessária) · Não urgente · Livre (necessária, qualquer momento) · Baixa · Média · Alta · Grande (exige atenção de prazo mais longo) · Superlativa (pode deslocar até as de urgência alta) · Imediata (acima de tudo, o mais cedo possível) · Crítica (risco real à vida).
- **Medo:** Desprezível · Eustresse (tensão boa) · Empolgação · Frio na barriga (nervosismo administrável) · Moderado (ansiedade crônica de baixo grau) · Preocupação (pode afetar o sono) · Pesar (afeta quase todas as áreas) · Obsessão (pensamento centrado na tarefa) · Pavor (resposta de luta ou fuga) · Mortal (evitar causa grande prejuízo).

Faixas do LifeRPG: **baixo** 0–25%, **médio** 26–50%, **alto** 51–75%, **extremo** 76–100%. Nenhum atributo deve ser 0%.

### Salvaguarda do Medo

O Medo aumenta o XP, mas o sistema **não deve recompensar sofrimento**:

1. **Para fins de XP, o Medo conta no máximo 70%**, mesmo que o valor real seja maior.
2. **Medo ≥ 70% numa missão** aciona o protocolo **Dividir ou Apoiar**: quebrar a missão em partes de Medo ≤ 50% **ou** pedir apoio humano antes de começar.
3. **Medo ≥ 70% na mesma missão por 2 semanas** vai para o Kernel (41) como sinal de sofrimento persistente.

### Âncoras de calibração

Para manter a régua estável, escolha **3 missões de referência** (ex.: uma de D=30%, uma de D=50%, uma de D=70%) e use-as como comparação. Revise as âncoras a cada 30 dias.

## 23. Fórmula de XP

O guia do LifeRPG usa um algoritmo proprietário. O M2G-I usa uma fórmula **aberta e simples**:

```
XP = round( (D ÷ 10) × (U ÷ 10) × (1 + F_efetivo ÷ 100) )

onde F_efetivo = mínimo entre F e 70
D, U e F entram como percentuais (ex.: 50% = 50)
```

**Intervalo:** de 1 XP (tudo em 10%) a 170 XP (D = U = 100%, F = 70%).

### Exemplos

| Missão | D | U | F | Cálculo | XP |
| --- | --- | --- | --- | --- | --- |
| Missão Mínima (abrir o material por 12 min) | 10 | 20 | 30 | 1 × 2 × 1,3 | 3 |
| Responder mensagem adiada | 30 | 40 | 50 | 3 × 4 × 1,5 | 18 |
| Escrever proposta para cliente | 60 | 60 | 50 | 6 × 6 × 1,5 | 54 |
| Conversa difícil preparada | 70 | 60 | 70 | 7 × 6 × 1,7 | 71 |
| Entrega crítica com prazo imediato | 80 | 90 | 60 | 8 × 9 × 1,6 | 115 |

### Regras de ritmo

- **Missão diária** conta **uma vez por dia**, mesmo que repetida.
- **XP máximo recomendado por dia:** não há teto de XP total, mas **mais de 6 missões com D ≥ 60% no mesmo dia** é sinal de *Overclock Falso* (Fábrica) e aciona revisão.
- **Chefe derrotado** (28) dá XP da missão + **bônus de Boss** (25% do XP, arredondado).

## 24. RP — pontos de recompensa

**RP** é a moeda de gastar. O guia do LifeRPG recomenda dar **1 RP** para missões diárias comuns e **escalar** as maiores. Tabela adaptada à escala de XP do M2G-I. *(Atividades intrínsecas seguem 71.1.)*

| RP | Missões sem mãe | Missões filhas |
| --- | --- | --- |
| 1 RP | Somente missões diárias | Missões diárias e semanais |
| 5 RP | 1–30 XP | 1–50 XP |
| 10 RP | 31–70 XP | 51–90 XP |
| 25 RP | 71–120 XP | 91–140 XP |
| 50 RP | 121+ XP | 141+ XP |
| 100 RP | Somente conclusão de **Épico** | Não se aplica |

**Regras de RP.**
1. **Missão diária sem mãe**, e **missão diária ou semanal filha**, dão **1 RP**, independente do XP (recomendação do próprio guia).
2. **Nunca dar 100 RP** a missão-filha.
3. **RP é concedido na conclusão**, nunca por antecipação.
4. **RP não compra descanso, comida, sono, movimento ou ajuda profissional** (ver 26).

## 25. Regra do XP de Engenharia (anti-inflação)

**XP de Engenharia** é o XP por melhorar o próprio sistema (ajustar missão, criar protocolo, reorganizar o LifeOS-App). Como é autoatribuído, tende a inflar e a competir com a vida real (Axioma 10). Regra:

1. **Máximo de 2 missões de Engenharia por dia** contam para XP.
2. **Cada uma exige uma linha de evidência no Journal** (o que mudou e como será testado).
3. **O XP de Engenharia total da semana não pode passar de 25% do XP semanal total.** O excedente vira 0 XP (continua registrado).
4. **Engenharia sem teste em 14 dias** perde o direito de contar como "melhoria validada".
5. **Quando a novidade passar** (esperado em semanas), o sistema se mantém pela **Missão Mínima** e pelo Jardim, não pela empolgação do XP.

## 26. Loja de recompensas

### O que a loja vende

Prazeres e conveniências escolhidos por você: um jogo, um lanche especial, um passeio, um livro, um item, uma noite de lazer.

### O que a loja **não** vende

- **Sono, descanso, comida, água, movimento, luz, pausas, consulta de saúde, apoio humano.** Isso é infraestrutura (40).
- "Dia de descanso total" **foi removido da loja**. Um dia de recuperação planejado faz parte do Santuário, é gratuito e não depende de XP.
- Qualquer item que alimente o Boss que você está combatendo (ex.: recompensar-se com rolagem infinita).

### Fórmula de preço (itens com compra real)

Adaptada do guia do LifeRPG:

```
Preço em RP = ( Custo × Mod ) ÷ Estoque
```

- **Custo:** valor em reais, **arredondado para cima até a próxima dezena** (R$ 39,90 → R$ 40; R$ 118,98 → R$ 120). Centavos são descartados.
- **Mod:** modificador pelo tipo de recompensa.
- **Estoque:** quantas unidades discretas existem (ex.: um lanche dividido em 4 porções).

### Tipos (Mod)

| Tipo | Utilidade para as missões | Desvia energia/atenção das missões? | Mod |
| --- | --- | --- | --- |
| **I** | Pode ajudar | Não, pode ser usada durante as missões | **× 0,5** |
| **II** | Pode ajudar | Sim, exige foco antes de voltar | **× 1** |
| **III** | Nenhuma | Não | **× 1** |
| **IV** | Nenhuma | Sim | **× 2** |

### Exemplos

| Item | Custo | Tipo | Estoque | Cálculo | Preço |
| --- | --- | --- | --- | --- | --- |
| Livro técnico | R$ 80 | I | 1 | 80 × 0,5 ÷ 1 | 40 RP |
| Curso curto | R$ 150 | II | 1 | 150 × 1 ÷ 1 | 150 RP |
| Sorvete (porções) | R$ 60 | III | 4 | 60 × 1 ÷ 4 | 15 RP |
| Jogo novo | R$ 200 | IV | 1 | 200 × 2 ÷ 1 | 400 RP |
| Saída para jantar | R$ 120 | IV | 1 | 120 × 2 ÷ 1 | 240 RP |

### Regras da loja

1. **Orçamento primeiro.** RP não é permissão para estourar o orçamento do Mercado. Se não cabe no mês, a recompensa espera.
2. **Recompensas sem compra** (tempo livre, um passeio gratuito, um episódio) usam preço **por tempo**: **1 RP por 10 minutos** de lazer escolhido.
3. **Sem resgate emocional.** Não gaste RP "para se sentir melhor" quando o que há é Câmara dos Ecos ou Oceano Profundo: use o protocolo certo (Parte VII).
4. **Sem aleatoriedade.** Nenhum sorteio, caixa-surpresa ou "drop": recompensas são previsíveis e escolhidas (71, armadilha 2).
5. **Austeridade.** Com Boss Real financeiro ativo, a loja só aceita itens sem custo (79).

## 27. Exemplo completo de um dia

| Missão | D/U/F | XP | RP | Atributo |
| --- | --- | --- | --- | --- |
| Missão Mínima de foco (12 min, filha diária) | 20/30/30 | 8 | 1 | WILL |
| Treino de força (diária) | 50/50/40 | 35 | 1 | STR |
| Entrega do produto (filha semanal) | 60/60/50 | 54 | 1 | INT |
| Ancoragem Orbital após impulso (sem mãe, não diária) | 30/40/40 | 17 | 5 | SENSE |
| Engenharia: ajustar uma regra do LifeOS-App (evidência no Journal) | 30/30/30 | 12 | 5 | INT |
| **Total do dia** | | **126** | **13** | |

*(A de Engenharia entra no limite de 2/dia e de 25% do XP semanal. RP: 1 para diárias e para filhas diárias ou semanais; as demais seguem a faixa de XP da tabela 24.)*

---

# PARTE VI — BESTIÁRIO

> Um **Boss** é um padrão recorrente que atrapalha a vida real, descrito como criatura para que possa ser observado, medido e enfrentado. Ele **não é você**, e **não é um inimigo moral**: é uma mecânica com gatilho, rota e custo.

## 28. Ficha de Boss e Boss Rush

### Ficha de Boss

```
BOSS: ___
Distrito/bioma de origem: ___
Aparência (como o reconheço): ___ (sinais no corpo, pensamento, comportamento)
Gatilhos: ___
Rota habitual (Estrada): ___
Custo real: ___ (tempo, dinheiro, sono, relações)
Patch (contramedida mais barata): ___
Métrica: ___
Nível de ameaça: 1–5
Condição de contenção: ___
Selo: [H]/[O]/[V]
Revisão: R__ (data)
```

### Boss Rush (registro estruturado)

O **Boss Rush** é o registro de cada encontro. Para ser **consultável e contável** (e não só texto livre), use **campos fixos** e **tags**:

```
BOSS RUSH
Data/hora: ___
Boss: <nome>            (tag: boss:<nome>)
Intensidade (0–10): ___
Gatilho: <palavra-chave> (tag: gat:<palavra>)
Rota: <Estrada>          (tag: rota:<nome>)
Janela de 10 min usada? S/N
Resultado: V (venci) / D (empate) / L (perdi)
Tempo até RETURN (min): ___
Nota (1 linha): ___
```

**Regras.**
1. **Um registro por encontro**, em até 30 segundos. Perdeu? Registre do mesmo jeito (derrota registrada vale XP de SENSE).
2. **Vitória** é definida pelo **processo** (usei o protocolo e voltei ao comando), não pela ausência do impulso.
3. **Semanalmente** (38) conte: encontros por boss, intensidade média, % de Janela usada, tempo médio até RETURN.
4. Se o LifeOS-App não aceitar campos numéricos, use uma **planilha ao lado** com as mesmas colunas (ver 48–51).

### Condições de status

| Status | Critério |
| --- | --- |
| **Ativo** | Encontros ou custo acima da meta |
| **Contido** | Métrica dentro da meta por **4 semanas seguidas** |
| **Dormente** | Sem encontros por 8 semanas (pode voltar; manter o patch) |
| **Em Alerta** | Intensidade ou custo subindo, ou ligado ao Kernel (41) |

Um boss **nunca é "eliminado"** para sempre: ele passa a ser **monitorado**. Isso é honestidade, não derrota.

*(Exceção da R2: o **Boss Real** do Earthrealm pode ser **Derrotado**, porque é um problema concreto com marcos e evidência; ver 77.)*

## 29. Bosses das camadas de infraestrutura

| Boss | Camada | Aparência | Patch | Métrica |
| --- | --- | --- | --- | --- |
| **Sequestro Silencioso** | Órbita | Percebo 40 minutos depois que estava "capturado" | 2–3 alarmes diários: "Quem está no comando?" | Tempo entre captura e retorno |
| **Analista Paralisante** | Sabedoria | "Só mais um vídeo"; "preciso entender tudo antes" | Tempo fixo de pesquisa; versão 0.1; ação de 10 minutos | Razão consumo/produção ≥ 1:1 em 90 dias |
| **Overclock Falso** | Fábrica | Empolgação, jornadas longas, depois colapso | Piso inegociável e limite de 6 missões D ≥ 60% por dia | Dias de colapso após pico |
| **Escalador Teimoso** | Muralha | Mudar tudo de uma vez | Razão cavalos:escaladas ≥ 4:1 | Mudanças grandes/mês |

## 30. Bosses da Cidadela

| Boss | Distrito | Aparência | Patch | Métrica |
| --- | --- | --- | --- | --- |
| **Hidra do Scroll** | Forno | Rolagem infinita; cada cabeça cortada gera duas | Portão do celular, Janela de 10 min, substituto de baixo custo | Episódios/semana, minutos de tela de consumo |
| **Rotina Quebrada** | Jardim | Um dia ruim vira uma semana perdida | "Nunca falhar duas vezes", versão de 2 minutos | Maior sequência, dias perdidos seguidos |
| **O Eco** | Câmara dos Ecos | Ruminação e culpa sem ação de reparo | `ISOLATE`, ação de reparo mínima, mudar de ambiente | Episódios/semana, tempo até RETURN |
| **O Juiz de Cera** | Salão dos Espelhos | "Eu sou" + veredito antes dos fatos | Reescrever como comportamento + hipótese | Reformulações "eu sou" → "eu fiz" |
| **Espectro da Rejeição** | Vínculos | Evitar contato por antecipar o pior | Preparo em 3 linhas (fato, pedido, limite) | Conversas pendentes |
| **Perfeccionista de Ferro** | Oficina | Não entregar até estar perfeito | Versão 0.1 em 90 min, entrega visível diária | Entregas/semana |
| **Comprador de Alívio** | Mercado | Compra para aliviar emoção | Espera de 48 h, lista de desejo | Compras por impulso/mês |
| **Culpa do Descanso** | Santuário | Descansar parece perder | Axioma 4, bloco de Santuário agendado | Dias com Santuário |

## 31. Nível de ameaça e recompensa

| Nível | Critério | Bônus ao conter |
| --- | --- | --- |
| 1 | Incômodo ocasional, custo baixo | +10 XP |
| 2 | Semanal, custo moderado | +25 XP |
| 3 | Várias vezes por semana, custo claro | +50 XP |
| 4 | Diário, custo alto em tempo, dinheiro, sono ou relações | +100 XP |
| 5 | Causa dano real persistente ou aproxima do Alerta Vermelho | **Sem bônus de XP: aciona o Kernel (41)** |

*(Critérios adaptados ao Boss Real e Protocolo de Encaminhamento: 77.1 e 77.2.)*

Um boss **de nível 5 não é gamificado como desafio**: ele é encaminhado para apoio. A gamificação continua só como organização das tarefas de cuidado (ir à consulta, registrar sintomas), nunca como substituto.

---

# PARTE VII — PROTOCOLOS E MODOS OPERACIONAIS

## 32. Missão Mínima

**Definição.** A menor versão de uma missão que ainda conta. É a unidade de **continuidade**.

| Missão | Missão Mínima |
| --- | --- |
| Treinar 60 min | Colocar o tênis e fazer 5 min |
| Estudar 2 h | Abrir o material por 12 min |
| Escrever o relatório | Escrever 3 linhas |
| Revisão financeira | Abrir o app e olhar o saldo |
| Ancoragem completa | 3 respirações e nomear o estado |

**Regras.**
1. Toda missão tem uma Missão Mínima (21).
2. Missão Mínima concluída **conta como execução do dia** no Jardim e nas métricas.
3. A Missão Mínima **não é fracasso**: é o mecanismo que impede que um dia ruim vire semana perdida.
4. Se começar e quiser continuar, ótimo; se parar, também vale.

## 33. Janela de 10 minutos (impulsos)

Quando surge um impulso (Forno, Comprador de Alívio, etc.):

```
1. Reconhecer: "Impulso. Intensidade __/10."
2. Prometer 10 minutos. Não proibir. Só adiar.
3. Mudar de ambiente ou postura (levantar, água, sair do cômodo).
4. Fazer 1 substituto de baixo custo (água, caminhar, respirar, alongar, falar com alguém).
5. Quando os 10 min acabarem: reavaliar intensidade.
6. Registrar no Boss Rush (28).
```

Se o impulso persistir, **não é fracasso**: é dado. Registre e repita a janela, ou aja de forma consciente (a decisão é do Arquiteto, não do Forno). **Intensidade, tempo e resultado alimentam a métrica.**

## 34. Protocolo de Falha e Retomada

**Falha é evento, retomada é identidade.**

```
1. Evento: "O que aconteceu?" (fato, uma linha)
2. Sem veredito: nada de "sempre", "nunca", "eu sou"
3. Qual mecânica falhou? (gatilho, horário, ambiente, energia, plano)
4. Ação de reparo mínima (se houver)
5. Retomada no PRÓXIMO BLOCO, não "na segunda"
6. Registrar e ajustar uma única regra (patch)
```

**Regras.**
- **Nunca falhar duas vezes seguidas** no mesmo hábito (a segunda falha aciona a Missão Mínima obrigatória).
- **Retomada vale XP de WILL**: +10 XP por retomada no próximo bloco (máx. 1 por dia).
- **Falha repetida (3 vezes) na mesma missão** significa que o desenho está errado, não a pessoa: reduzir a escala, mudar o horário ou o ambiente.

## 35. Modos operacionais

Os modos reduzem a exigência **sem encerrar o jogo**.

| Modo | Quando | O que se exige | O que se pausa |
| --- | --- | --- | --- |
| **Normal** | Clima 6–10, pisos cumpridos | Rotina completa da fase atual | — |
| **Mínimo** | Clima 4–5, ou 2 dias com pisos falhados, ou sobrecarga | Pisos + **1 Missão Mínima** + registro do Clima | Novas missões, Engenharia, expedições extras |
| **Sobrevivência** | Clima ≤ 3, doença, crise, viagem, luto, semana caótica | **Somente os pisos** (40) + Clima | Todo o resto, inclusive XP |

**Regras.**
1. **Entrar** num modo mais baixo é decisão do Arquiteto, **sem culpa**.
2. **Sair** para um modo mais alto exige **2 dias seguidos** com os pisos cumpridos.
3. Em Sobrevivência, **a meta é voltar ao Mínimo**, não recuperar o que ficou para trás.
4. **Sobrevivência por mais de 7 dias seguidos** vai para o Kernel (41).

## 36. Ritual matinal (5–10 min)

```
1. Água e luz (janela ou rua) por alguns minutos.
2. Clima (1–10) + bioma (1 palavra) + sono (horas, qualidade 1–5).
3. Modo do dia: Normal, Mínimo ou Sobrevivência.
4. Escolher as missões do dia (máx. 3 na Fase 1) e conferir a Missão Mínima de cada uma.
5. Uma frase de comando: "Hoje o Arquiteto decide ___."
```

## 37. Ritual noturno (5–10 min)

```
1. Portão do celular: fechar em horário fixo.
2. Pisos cumpridos? (S/N por piso)
3. Missões do dia: feitas, mínimas, não feitas (sem veredito).
4. Boss Rush do dia (se houve) e uma linha de aprendizado.
5. Uma evidência de progresso (fato, não sentimento).
6. Preparar o ambiente de amanhã (roupa, material, 1 item).
```

## 38. Conselho semanal (30–40 min)

Uma vez por semana, no mesmo horário.

```
1. Números: Clima médio, dias por modo, % Missão Mínima, pisos cumpridos.
2. Boss Rush: encontros por boss, intensidade média, % Janela usada.
3. Mapa de calor (8.4): Território Dominante da semana.
4. Radar dos seis atributos (fotografia).
5. XP e RP da semana (conferir limite de XP de Engenharia, 25).
6. Uma Estrada ou um distrito para ajustar (UM patch).
7. Revisão financeira (Mercado): 15 min.
8. Missões da próxima semana (≤ 3 prioridades).
9. (R2) Earthrealm: 1 Boss Real em foco, HP e uma tarefa de cuidado pendente.
10. (R2) Registro do Teste dos Pilares da semana (73).
```

---

# PARTE VIII — KERNEL DE REALIDADE

## 39. Princípio do Kernel

A Narrativa comanda a resposta; o Kernel **verifica o terreno** (0.3).

> **Nenhum estado transitório encerra o sistema. Sinais persistentes acionam pausa, revisão e apoio externo.**

Isso mantém a convicção narrativa ("nada que eu sinta destrói o sistema") e impede que ela vire empurrar execução sobre **exaustão persistente, doença ou sofrimento**. O Arquiteto que preserva a nave é o Arquiteto que vence a guerra.

## 40. Pisos inegociáveis

**Pisos** são o mínimo de infraestrutura. Eles:
- **não custam XP** e **não estão na loja**;
- **não são punidos** quando falham (a resposta é reduzir a carga e investigar, nunca se castigar);
- **valem em qualquer modo**, inclusive Sobrevivência;
- **vêm antes de qualquer missão**.

| Piso | Mínimo (valores calibráveis, ver 51) |
| --- | --- |
| **Sono** | Janela de sono protegida; **pelo menos 6 h** como piso, 7–8 h como alvo |
| **Alimentação** | Pelo menos 2 refeições reais no dia |
| **Água** | Garrafa ao alcance e consumo ao longo do dia |
| **Movimento** | 10 minutos de caminhada ou alongamento |
| **Luz e pausa** | 10 minutos de luz natural e 1 pausa sem tela |
| **Conexão** | 1 contato humano real (mensagem ou voz) |

**Regras dos pisos.**
1. **2 dias seguidos** com 2 ou mais pisos falhados: modo **Mínimo**.
2. **4 dias em 7** com pisos falhados: **revisão de causa** (o que está ocupando o piso?) antes de qualquer missão nova.
3. **Missão nunca é aceita se custar um piso.** Se uma missão exige sacrificar sono, ela está mal desenhada.
4. **Descanso planejado** (Santuário, dia de recuperação) é direito, não recompensa.
5. (R2) A **Forja Corporal** fica **acima** do piso de movimento; o piso continua fora do XP (80).

## 41. Alerta Vermelho

O Alerta Vermelho existe para que **a decisão de pedir ajuda seja tomada hoje, com calma, e não no pior dia**. Os critérios abaixo são **objetivos** e escritos de antemão. Os números são pontos de partida (ajuste na Revisão mensal, de preferência com um profissional).

### Gatilhos

| # | Gatilho | Limiar inicial |
| --- | --- | --- |
| G1 | **Humor/energia baixos** | Média do Clima **≤ 3 por 14 dias** |
| G2 | **Sono comprometido** | **Menos de 5 h em 5 ou mais noites** dentro de 14 dias, ou insônia persistente |
| G3 | **Perda de controle repetida** | **5 ou mais episódios** de impulso com perda de controle em 14 dias, **ou 3 tentativas de reduzir** um comportamento que falharam em 14 dias |
| G4 | **Dano real** | Impacto concreto em trabalho, dinheiro, relações ou saúde causado por um padrão (dívida por impulso, conflito sério, compromissos perdidos) |
| G5 | **Pisos em colapso** | **7 de 14 dias** com 2 ou mais pisos falhados |
| G6 | **Medo persistente** | Medo ≥ 70% na mesma missão por 2 semanas, ou Sobrevivência por mais de 7 dias |
| G7 | **Risco para si** | **Qualquer** pensamento de se machucar ou de não querer continuar vivo, em qualquer intensidade |

### Respostas

| Situação | Resposta |
| --- | --- |
| **1 gatilho (G1–G6)** — Alerta Amarelo | Modo **Mínimo** ou **Sobrevivência**, avisar **uma pessoa de confiança**, revisar pisos, agendar a próxima checagem em 7 dias |
| **2 ou mais gatilhos, ou G4** — Alerta Vermelho | **Marcar profissional** (psicólogo, psiquiatra ou médico) **em até 7 dias**. O sistema vira suporte: só pisos e tarefas de cuidado |
| **G7** — **Ação imediata, sem esperar limiar** | **Falar com alguém agora.** No Brasil: **CVV 188** (24 horas, gratuito, também por chat), **SAMU 192** ou o **pronto-socorro/UPA mais próximo** em caso de risco imediato. Avisar uma pessoa de confiança. Nenhum protocolo do M2G-I substitui isso |

**Regras.**
1. **Quem decide é o critério, não o humor do dia.** Se o limiar foi atingido, a resposta acontece.
2. **Ligar para ajuda não é falha do sistema**: é uso correto do sistema.
3. **Não há XP por sofrer, nem por "aguentar".** XP de cuidado (ir à consulta, descansar, pedir apoio) é permitido e **não conta no limite** de Engenharia.
4. **Medicação, diagnóstico e tratamento** são decisões do profissional de saúde. O M2G-I só ajuda a organizar rotinas e registros.

## 42. Guardrails

1. **Gamificação não substitui tratamento.** Ela organiza o dia; não trata condições de saúde.
2. **Pessoas não são NPCs.** Nenhuma pessoa recebe XP, nota ou papel de missão (15.5).
3. **Nada de recompensar o problema.** A loja não vende o comportamento de um boss ativo (26).
4. **Dinheiro:** nenhuma regra do sistema justifica gasto fora do orçamento (15.7).
5. **Sistema a serviço da vida (Axioma 10).** Se mais de **20% do tempo de trabalho da semana** foi gasto configurando o sistema, a próxima semana é **de congelamento**: só executar.
6. **Privacidade.** Registros de impulsos, humor e comportamentos são sensíveis: ver 50.
7. **Honestidade do mapa.** Metáfora é bússola; não vira verdade científica nem diagnóstico (0.4).
8. **O Kernel vence a Narrativa em caso de conflito.** A narrativa decide **como** responder; o Kernel decide **se** é hora de parar e pedir apoio.
*(Os guardrails 9 e 10 estão em 66.3.)*
11. **O Earthrealm não substitui profissional.** Saúde, segurança e estrutura vão para quem tem habilitação; sinais de alarme pedem atendimento (77.2).
12. **Sem recompensa aleatória** (71, armadilha 2).
13. **Altar sem pontos**, fora de exportação, IA e métricas (81).
14. **Austeridade:** com Boss Real financeiro ativo, a loja só aceita itens sem custo (79).
15. **Evidência sensível** (recibo, exame, foto) é guardada com privacidade (50) e não vai ao Companion por padrão.

---

# PARTE IX — TELEMETRIA E MÉTRICAS

> **Axioma 12:** sem baseline não existe evolução, só impressão. Esta parte define o que medir, quando, e com que critério o sistema continua, muda ou é descartado.

## 43. Baseline (antes de intervir)

**Duração:** 14 dias (Fase 0), **sem mudar nada além de registrar**.

| O que registrar | Como | Frequência |
| --- | --- | --- |
| Clima (1–10) | Número + 1 palavra de bioma | Diário (manhã ou noite) |
| Tempo até iniciar tarefa | Minutos entre "decidi começar" e "comecei" da 1ª tarefa importante | Diário |
| Episódios de impulso | Contagem + intensidade (0–10) | A cada evento (Boss Rush) |
| Missão mínima do dia | Fiz? S/N | Diário |
| Sono | Horas e qualidade (1–5) | Diário |
| Pisos | Quantos dos 6 cumpridos | Diário |
| Expedições | 3 por dia, mínimo (8.1) | Diário |

**Saída da Fase 0:** médias e valores típicos de cada indicador. Esses números são o **ponto zero**. Sem eles, a revisão de 30 dias (46) não tem base.

### Planilha de baseline (colunas)

```
Data | Clima | Bioma | Sono(h) | Sono(1-5) | Pisos(0-6) | Início(min) | Missão mínima(S/N) | Impulsos(n) | Intensidade média | Expedições(n)
```

## 44. Indicadores principais

Três indicadores guiam as decisões. Todo o resto é apoio.

| # | Indicador | Definição | Meta inicial (após Fase 1) |
| --- | --- | --- | --- |
| **I1** | **Tempo até iniciar** | Mediana de minutos entre decidir e começar a tarefa | **Redução de 25%** sobre o baseline |
| **I2** | **Episódios de impulso/semana** | Contagem semanal de encontros com bosses de impulso (Hidra, Comprador) | **Redução de 30%** ou, se o baseline for baixo, **estabilidade com menor tempo até RETURN** |
| **I3** | **Dias com Missão Mínima** | % de dias com pelo menos uma Missão Mínima concluída | **≥ 70%** em 4 semanas |

### Indicadores de apoio

| Indicador | Uso |
| --- | --- |
| Clima médio semanal | Detecta tendências e aciona G1 |
| Horas de sono e regularidade | Mede VIT e aciona G2 |
| Pisos cumpridos (0–6) | Mede a infraestrutura e aciona G5 |
| % de uso da Janela de 10 min | Mede a adesão ao protocolo |
| Tempo médio até RETURN | Mede a velocidade de retomada (WILL) |
| Razão cavalos:escaladas | Mede o respeito à Muralha |
| Razão consumo/produção | Mede o Analista Paralisante |

## 45. Painel diário (Fase 1: no máximo 3 métricas)

Para não virar burocracia, **a Fase 1 exige só três números por dia**:

1. **Clima** (1–10)
2. **Missão Mínima** (S/N)
3. **Pisos** (0–6)

Boss Rush e expedições são **registros de evento**, feitos quando acontecem, e não "métricas diárias" obrigatórias. Novas métricas entram **uma por vez** nas fases seguintes (52).

## 46. Revisão de 30 dias e critérios de decisão

**Quando:** 30 dias depois do fim da Fase 0 (aproximadamente no dia 44). Depois, a cada 30 dias.

### Perguntas

1. Os três indicadores principais **melhoraram** em relação ao baseline?
2. A carga do sistema (tempo de manutenção) está **abaixo de 20%** do tempo de trabalho?
3. Algum gatilho do Alerta Vermelho apareceu?
4. O que **não gerou nenhum registro** e pode sair?

### Critérios

| Resultado | Critério | Ação |
| --- | --- | --- |
| **Continuar** | Pelo menos 2 dos 3 indicadores melhoraram e a carga ≤ 20% | Avançar para a próxima fase |
| **Ajustar** | 1 indicador melhorou, ou carga entre 20% e 30% | Manter a fase, simplificar e trocar **uma** regra |
| **Descartar** | Nenhum indicador melhorou em 60 dias, ou o sistema aumenta o sofrimento | Descartar o componente (não o Arquiteto) e reiniciar com outro desenho |
| **Kernel** | Qualquer gatilho do Alerta Vermelho | Seguir 41 antes de qualquer otimização |

### Revisão de Patente

A cada **Nível geral múltiplo de 5**, fazer a Revisão de Patente: revisar a régua D/U/F (âncoras), a economia de RP, a loja e os Pisos. Ela **não concede XP**: serve para manter o sistema honesto.

## 47. Métricas por camada (resumo)

| Camada | Métrica principal |
| --- | --- |
| Órbita | Ancoragens completas/semana; tempo até RETURN |
| Sabedoria | Minutos de foco profundo/dia; razão consumo/produção |
| Fábrica | Pisos cumpridos; horas de sono; MELD percebido (1–10) |
| Muralha | % Missão Mínima; razão cavalos:escaladas |
| Forno | Episódios/semana; intensidade; % Janela usada |
| Jardim | Hábitos ativos; maior sequência |
| Câmara dos Ecos | Episódios de ruminação; tempo até RETURN |
| Salão dos Espelhos | Reformulações "eu sou" → "eu fiz"; evidências/semana |
| Vínculos | Contatos intencionais/semana |
| Oficina | Entregas/semana |
| Mercado | Compras por impulso/mês; revisões financeiras |
| Santuário | Dias com bloco de Santuário |
| Clima | Média semanal; dias de tempestade |
| Earthrealm | Bosses Reais ativos e HP restante; marcos/semana; tarefas de cuidado pendentes (84.2). **Altar: sem métrica** |

---

# PARTE X — LIFEOS (PLATAFORMA DE EXECUÇÃO)

> O M2G-I é a **doutrina**. O LifeOS-App é a **ferramenta**. Se a ferramenta falhar, a doutrina continua.

> **Nomenclatura (28/10/2026):** há dois produtos chamados LifeOS, sem relação entre si. **LifeOS-App** (`lifeos-app/lifeos`) é a ferramenta de execução deste documento. **LifeOS-Harness** (`danielmiessler/LifeOS`) é um harness de IA que pode atuar como **complemento opcional**, sempre subordinado ao Kernel: só consulta o estado, só recebe o resumo minimizado e só devolve propostas. O M2G-I funciona sem ele.

## 48. Mapeamento M2G-I → LifeOS-App

| M2G-I | LifeOS-App (segundo README) | Situação |
| --- | --- | --- |
| Objetivo → Épico → Meta → Tarefa | Objectives → Epics → Goals → Tasks | Equivalente |
| Jardim dos Hábitos | Hábitos com plantas | Equivalente |
| Painel diário (Clima, Missão Mínima, Pisos) | Mood, energy, sleep, stress, exercise | Parcial: **testar** |
| Conselho semanal | Weekly reviews | Equivalente |
| Mercado | Finance dashboard | Equivalente |
| Atributos (INT, SENSE, AGI, STR, VIT, WILL) | Stats derivados (HP, MP, Strength...) | **Provável incompatibilidade** (usar tags ou planilha) |
| XP / RP | XP de hábitos e conquistas | **Provável incompatibilidade** (ver 19 e 24) |
| Boss Rush | Journal em texto livre | Funciona, mas **sem contagem**: usar planilha ou tags |
| Prompt Master | Companion com contexto | **Testar** se aceita prompt personalizado |
| Mapa da Cidade | Sem equivalente | Documento separado (este) |

## 49. Convenções de registro

### Nomes e tags

| Elemento | Convenção |
| --- | --- |
| Atributo | `attr:INT`, `attr:SENSE`, `attr:AGI`, `attr:STR`, `attr:VIT`, `attr:WILL` |
| Skill | `skill:<nome>` |
| Boss | `boss:<nome>` |
| Gatilho | `gat:<palavra>` |
| Estrada | `rota:<nome>` |
| Distrito | `dist:<nome>` |
| Bioma | `bio:<nome>` |
| Modo | `modo:normal`, `modo:minimo`, `modo:sobrev` |
| Engenharia | `eng` (conta para o limite de 25) |
| Revisão do mapa | `mapa:R<n>` |
| Região (Earthrealm) | `reg:<nome>` |
| Forja Corporal | `forja:forca`, `forja:mobilidade`, `forja:combate`, `forja:livre` |
| Boss Real | `breal:<nome>` |
| Atividade intrínseca | `intr` (71.1) |

### Journal diário (modelo curto)

```
Data: ___
Clima: _/10 · Bioma: ___ · Modo: ___ · Sono: _h
Pisos: _/6 · Missão Mínima: S/N
XP do dia: ___ · RP do dia: ___
Boss Rush: (registros do dia)
Uma evidência de progresso: ___
Ajuste de amanhã (1 regra): ___
```

## 50. Privacidade, backup e plano B

**Privacidade.** O M2G-I registra dados **sensíveis** (humor, impulsos, comportamentos, finanças). Antes de colocar tudo no LifeOS-App hospedado, confirme onde os dados ficam (a análise do README apontou nuvem com Supabase e chat de IA via OpenRouter). Alternativas:

- **Self-hosting** (o repositório é MIT, segundo o README).
- **Manter o Boss Rush e as métricas sensíveis fora do app** (planilha local ou arquivo criptografado) e usar o LifeOS-App só para tarefas, hábitos e metas.
- Revisar o que cada integração de IA recebe: **o que não precisa ir para o chat não vai**.

**Maturidade da ferramenta.** A auditoria consultada (março de 2026, automatizada) apontou **ausência de testes, de CI/CD e service worker desativado**, apesar da promessa de uso offline. Podem ter mudado: **verifique antes de depender**. Nenhum sistema inteiro deve ter ponto único de falha.

**Plano B (obrigatório).**
1. Este documento é a **fonte de verdade**.
2. **Toda semana**, exportar Journal e métricas em formato simples (CSV ou Markdown).
3. Manter uma **cópia de segurança** fora do LifeOS-App.
4. Se o LifeOS-App parar, a operação continua em papel e planilha **sem perder o Boss Rush nem o baseline**.

## 51. Parâmetros calibráveis e testes de compatibilidade

### Parâmetros (revisar a cada 30 dias)

| Parâmetro | Valor inicial | Onde |
| --- | --- | --- |
| Piso de sono | ≥ 6 h (alvo 7–8 h) | 40 |
| Pisos | 6 | 40 |
| Limiar G1 (Clima) | média ≤ 3 por 14 dias | 41 |
| Limiar G2 (sono) | < 5 h em 5+ noites/14 dias | 41 |
| Limiar G3 (impulsos) | 5 episódios ou 3 tentativas falhas/14 dias | 41 |
| Limiar G5 (pisos) | 7 de 14 dias | 41 |
| Teto XP de Engenharia | 25% do XP semanal; 2 missões/dia | 25 |
| Valor-limite de compra (espera 48 h) | **R$ ___ (definir)** | 15.7 |
| Máx. de missões D ≥ 60% por dia | 6 | 23 |
| Máx. de hábitos ativos (Fase 1) | 3 | 15.2 |
| Tempo máximo de configuração | 20% do tempo de trabalho | 42 |
| Bosses Reais ativos ao mesmo tempo | 3 (D-25) | 77.3 |
| Campanhas (Épicos do Earthrealm) ativas | 1 | 77.3 |
| Regiões novas | 1 a cada 2 semanas | 52, 76.2 |
| Região sem projeto → Arquivo | 60 dias | 76.2 |
| Dificuldade adaptativa: subir | I3 > 90% por 4 semanas + Kernel `none` + sem Sobrevivência | 74.2 |
| Dificuldade adaptativa: reduzir | I3 < 50% por 2 semanas (D-27) | 74.2 |
| Degraus por revisão | 1 | 74.2 |
| RP de atividade `intr` | 1 se diária, senão 0 (D-23) | 71.1 |
| Primeira ação do Boss Real | ≤ 12 min | 77.3, 82 |
| Austeridade | Ativa com boss financeiro Ativo ou Em Alerta | 79 |
| Sombras ativas ao mesmo tempo | 5 (D-36) | 0.5.7 |
| Sombra sem revisão → Arquivo | 60 dias | 0.5.7, 20 |
| Faixas de Rank (nível geral) | 0–4 E · 5–9 D · 10–14 C · 15–19 B · 20–24 A · 25+ S (D-35) | 0.5.8 |

### Testes de compatibilidade (Fase 0 ou 1)

- [ ] O LifeOS-App aceita **tags** ou campos personalizados em tarefas/journal?
- [ ] Dá para registrar **Boss Rush como hábito** com campos numéricos?
- [ ] O Companion aceita **prompt personalizado** (Anexo C)?
- [ ] Existe **exportação** de dados (CSV/JSON)?
- [ ] Onde ficam os dados e o que a IA recebe?
- [ ] O app funciona **offline** (o relatório dizia que o service worker estava desativado)?

**Decisão:** onde houver "não", usar a **planilha ao lado** e registrar a decisão neste documento (R+1).

---

# PARTE XI — IMPLEMENTAÇÃO

## 52. Fases

**Regra-mãe:** uma camada nova **por vez**, só depois de a anterior estar estável.

| Fase | Duração | Foco | O que entra | O que **não** entra |
| --- | --- | --- | --- | --- |
| **0 — Baseline** | 14 dias | Observar | Clima, expedições (3/dia), Boss Rush, pisos | Mudar rotina, XP, loja |
| **1 — Fundação** | 4 semanas (dias 15–42) | Estabilizar | Pisos, Missão Mínima, Janela de 10 min, Ancoragem, no máx. 3 hábitos e **3 métricas diárias**, XP/RP básicos (21–24) | Engenharia com XP, atributos, Terras Externas completas |
| **Revisão de 30 dias** | Dia ~44 | Decidir | Critérios do 46 | — |
| **2 — Cidadela** | 4 semanas | Mapear | Distritos Forno, Jardim e Câmara dos Ecos, Estradas iniciais, XP de Engenharia (25), Conselho semanal completo | Radar de atributos, Linguistic Archive |
| **3 — Expansão** | 6 semanas | Ampliar, **uma camada a cada 2 semanas** | Atributos e skills, Terras Externas, Salão dos Espelhos, Vínculos, Mercado, Linguistic Archive, Oficina | Qualquer coisa que passe de 20% do tempo |
| **4 — Operação contínua** | Permanente | Manter e revisar | Revisão cartográfica mensal, Revisão de Patente, mapa R2, R3... | — |

**Gate de avanço:** só passa de fase quem cumpriu a **Revisão de 30 dias** (46) com resultado "Continuar".

**Acréscimos da R2.** (1) **Fase 0–1:** cuidado de saúde urgente e a Ficha de Boss Real (A.13) **não esperam fase** nem "mudam a rotina" do baseline. (2) **Fase 3:** o **Earthrealm** (Parte XIV) entra **uma região a cada 2 semanas**, na ordem de urgência real (D-26). (3) **Fase 2 em diante:** dificuldade adaptativa com limites (74.2).

## 53. Calendário de rituais

| Frequência | Ritual | Duração |
| --- | --- | --- |
| Diário | Matinal (36), noturno (37), expedições e Boss Rush por evento | 10–20 min no total |
| Semanal | Conselho (38), revisão financeira | 30–40 min |
| Mensal | Revisão Cartográfica (8.5), Revisão de 30 dias (46), calibrar parâmetros (51) | 60 min |
| A cada 5 níveis | Revisão de Patente | 30 min |
| Trimestral | Reescrever o mapa (R+1) e decidir o que sai | 90 min |

## 54. Regra anti-configuração

O maior risco do sistema é virar **procrastinação organizada**: refinar mapa, criar distrito, ajustar fórmula, em vez de agir.

1. **Execução antes de configuração.** Primeiro a Missão Mínima do dia, depois qualquer ajuste de sistema.
2. **Um patch por semana.** Mudanças só no Conselho, uma de cada vez.
3. **Teto de 20%.** Passou do limite, a semana seguinte é de **congelamento**: só executar, sem editar regra.
4. **Teste antes de ampliar.** Nenhum distrito, boss ou skill novo sem **3 registros** que justifiquem (8.5).
5. **Se a pergunta for "o que ajustar no sistema?" e o dia estiver livre, a resposta padrão é executar uma entrega da Oficina.**
6. **Teste dos Pilares.** Nenhuma regra, distrito, região ou item de loja entra sem passar pelo teste do item 73.

---

# PARTE XII — CORE QUESTLINES

> **Inserir após a Parte XI (item 54) e antes dos Anexos.** Atualizar o índice: *XII | Core Questlines (Transe e Voz) | Linhas de missão longas com skill tree*.
> Numeração continua a partir do item 55. Selo de todos os elementos desta parte: **\[H\]**, versão **R1** (22/10/2026).

---

## 55. Estatuto das Core Questlines

Uma **Core Questline** é uma linha de missão de longo prazo (meses a anos) ligada a uma direção de vida, com **árvore de habilidades** própria. Ela não substitui o mapa da mente nem o Kernel: **vive dentro deles**.

| Elemento | Regra |
| --- | --- |
| **Escola** | Uma Skill (20) com atributo primário próprio. Cada questline tem 7 escolas. |
| **Perk** | Capacidade desbloqueada por **nível da escola + pré-requisito + Prova**. Perk dá **capacidade ou protocolo**, nunca XP extra (anti-inflação, 25). |
| **Prova** | Missão com evidência registrada. **Sem Prova não há perk**, por mais XP que exista. |
| **Ato** | Grupo de perks e missões. Cada Ato concluído é um **Épico** (100 RP, tabela 24). |
| **Gate** | Condição de segurança ou de fase que precisa estar aberta antes de avançar. |

**Princípios.**

1. **Processo, não resultado.** Prova de perk nunca depende de algo que não se controla (por exemplo, "ter um sonho lúcido" ou "ser aprovado num teste"). Depende de **fazer o protocolo e registrar**. Onde o resultado é inevitável de medir, existe alternativa por processo.
2. **O Kernel vence a questline.** Prática que custa um piso (40), agrava um sinal ou aciona o Alerta (41) é pausada, sem culpa.
3. **Uma coisa por vez.** No máximo **2 escolas ativas por questline** ao mesmo tempo (ver 66).
4. **Imagem não é evidência.** Imagens, sensações e insights de transe ou de sonho geram **hipóteses \[H\]**. Só viram \[O\] ou \[V\] com **registros do mundo real** (0.4).
5. **Entrega antes de ferramenta** (15.6): a skill tree serve para entregar coisas reais (gravações, falas, sessões, trabalhos), não para ser polida.

### 55.1 Quando cada questline ativa

Atributos e skills só entram na Fase 3 (52). Por isso, as questlines têm **dois modos**:

| Modo | Fase | O que existe | O que não existe |
| --- | --- | --- | --- |
| **Prólogo** | 1 e 2 | **Gate de Segurança** (57), linha de base e práticas curtas (como bloco de Santuário ou variante da Ancoragem). Registros são arquivados e **valem como evidência** das Provas depois. | XP de escola, perks |
| **Árvore** | 3 em diante | XP por escola, perks, Atos, Gritos | — |

**Na Fase 1** só entram duas missões únicas: o **Gate de Segurança** (CQ-1, H0) e a **Linha de Base Vocal** (CQ-2, V0). Todo o resto espera a **Revisão de 30 dias** com resultado "Continuar".

---

## 56. Regras da Skill Tree (Skyrim → M2G-I)

| Skyrim | M2G-I |
| --- | --- |
| Skills de 1 a 100 | **Nível da escola** = ⌊√(XP_da_escola ÷ 50)⌋ (fórmula de 19/20) |
| Perk tree | 6 perks por escola em 6 camadas |
| Constelações | Escolas, desenhadas como mapa de dependências |
| Pedras Guardiãs | **Pedras de Foco**: a escolha mensal de até 2 escolas ativas por questline |
| Thu'um (Gritos) | **Gritos**: rotinas de preparação desbloqueadas por 3 Palavras (60) |
| Lenda | Patente máxima da escola |

### 56.1 Camadas dos perks

| Camada | Nível mínimo da escola | Patente | Calibração padrão da Prova (D/U/F) | XP | RP (missão filha) |
| --- | --- | --- | --- | --- | --- |
| P1 | 1 | Novato | 30/30/20 | 11 | 5 |
| P2 | 3 | Aprendiz | 40/30/30 | 16 | 5 |
| P3 | 5 | Adepto | 50/40/40 | 28 | 5 |
| P4 | 8 | Perito | 60/40/50 | 36 | 5 |
| P5 | 12 | Mestre | 70/50/50 | 53 | 10 |
| P6 | 16 | Lenda | 80/50/60 | 64 | 10 |

*(XP pela fórmula 23; arredondamento "para cima no 0,5". Valores são padrão; recalibre só para baixo, regra de honestidade de 21. RP pela coluna "missões filhas" da tabela 24.)*

### 56.2 Ritmo esperado

Com cerca de **25 XP/dia** numa escola (prática diária de 11 XP mais Provas e missões da semana):

| Nível | XP acumulado na escola | Prazo aproximado |
| --- | --- | --- |
| 3 | 450 | ~3 semanas |
| 5 | 1.250 | ~7 semanas |
| 8 | 3.200 | ~4 meses |
| 12 | 7.200 | ~10 meses |
| 16 | 12.800 | ~17 meses |

É uma **ascensão de 1 a 2 anos**, não de semanas. Se o ritmo real for menor, o sistema continua válido: o gargalo é a **Prova**, não o XP.

### 56.3 Regras gerais

1. **Pré-requisito** = perk anterior da mesma escola (P1→P2→...→P6) mais, quando indicado, perk de outra escola.
2. **Provas podem usar registros antigos** (do Prólogo ou de outras missões), desde que tenham data e formato.
3. **Perk não se perde.** Se ficar 60 dias sem prática, a escola vai para o Arquivo (20) e o perk fica "dormente", reativável com uma sessão de revisão.
4. **Missão diária de prática** conta uma vez por dia (23), tem Missão Mínima (32) e dá 1 RP quando for filha diária.
5. **Dia de Modo Mínimo ou Sobrevivência:** só vale a Missão Mínima da questline, e **só se não custar piso**.
6. **Orçamento de prática diário** (66): Transe ≤ 20 min, Voz ≤ 30 min, total ≤ 60 min.

---

## 57. Gate de Segurança (obrigatório para o CQ-1)

> Este item pertence ao **Kernel**. Ele precede qualquer prática da questline de auto-hipnose e se aplica também ao Prólogo.

**O que a auto-hipnose é aqui:** um estado de relaxamento focado, com sugestão e imaginação dirigida, usado como **ferramenta de apoio**. Pode ajudar em relaxamento, em sono, no manejo de dor como **complemento**, em ensaio mental e em reformulação de crenças. O efeito **varia de pessoa para pessoa**, e o sistema não promete resultado. Ela **não é tratamento** (42.1).

### 57.1 Checklist (assinar mentalmente e registrar no Journal)

1. **Local e hora seguros.** Sentado ou deitado, em lugar seguro. **Nunca** dirigindo, operando máquina, no banho, cozinhando ou andando.
2. **Saída sempre pronta.** Toda sessão termina com a **contagem de retorno** (PT2). Qualquer desconforto: abrir os olhos, levantar, beber água, olhar ao redor.
3. **Trauma fica fora.** Lembranças dolorosas, abuso, luto agudo e "regressões" **não são trabalhadas sozinho**. Parou, anotou, levou a um profissional. Imagens de transe podem ser imprecisas e reativar sofrimento.
4. **Profissional antes de começar**, se houver histórico de psicose ou alucinações, mania ou hipomania, dissociação ou despersonalização frequentes, estresse pós-traumático ativo, epilepsia ou uso de substâncias que alteram a percepção.
5. **Dor:** primeiro **avaliação médica**. Nunca usar para silenciar dor **nova, súbita, intensa**, dor no peito, febre, perda de força ou sensibilidade, dor que piora à noite ou "a pior dor de cabeça da vida". Esses sinais pedem **serviço de saúde, não sessão**.
6. **Sugestões seguras.** Positivas, específicas, **verificáveis** e de comportamento. **Proibido:** reduzir sono, fome ou necessidade de descanso; aumentar tolerância a risco; "nunca mais sentir X"; ignorar sinais do corpo.
7. **Sinais adversos.** Tontura persistente, ansiedade aumentada, despersonalização, pesadelos novos ou insônia após sessões: **pausar 14 dias** e registrar. Se persistir, é o gatilho **G8** (66.4).
8. **O sono vem primeiro.** Nenhuma técnica de sonho lúcido pode custar o piso de sono (40).
9. **Só em si mesmo.** Praticar com outras pessoas (heterohipnose) fica **fora do escopo**; exige formação formal. Pessoas não são NPCs (42.2).
10. **G7 vence tudo.** Qualquer pensamento de se machucar: pausar a questline e seguir o item 41 (CVV 188, SAMU 192).

**Selo ao concluir o Gate:** missão **H0** concluída (11 XP padrão do Prólogo, sem escola ainda, e arquivo do checklist no Journal).

---

## 58. CQ-1 — O CAMINHO DO TRANSE

> *"A mente que se observa em silêncio pode ser reescrita com precisão."*
> **Auto-hipnose para fins autoterapêuticos:** relaxamento, regeneração, manejo de dor (complementar), reformulação de crenças, sonhos lúcidos, ensaio mental e exploração do próprio mapa.

| Campo | Valor |
| --- | --- |
| **Territórios do mapa** | Fortaleza Celeste, Fábrica (Cooling System, Sensor Array), Santuário, Salão dos Espelhos, Muralha, Câmara dos Ecos |
| **Atributos principais** | SENSE, VIT, WILL, INT |
| **Escolas** | Portal, Calma, Corpo, Forja, Oniro, Visão, Cidade Interior |
| **Gate** | Segurança (57) |
| **Boss-guardião** | O Escapista (62) |
| **Selo** | \[H\] |

### 58.1 Mapa de dependências entre escolas

```
                          PORTAL
                (indução e retorno; base de tudo)
                 /          |            \
             CALMA        CORPO          VISÃO
           (descanso)   (dor, Selo      (ensaio
               \         Médico)         mental)
                \          |            /
                 \         |           /
                 FORJA ── ONIRO ── CIDADE INTERIOR
              (crenças)  (sonhos)    (mapa em transe)
```

**Regra:** P3 de qualquer escola exige **PT2** (protocolo de saída). Nenhuma outra escola avança sem o Portal.

### 58.2 Escola PORTAL — Indução e Retorno

**Atributo:** SENSE (secundário WILL). **Função real:** entrar no estado de foco relaxado e **voltar com segurança**.

| ID | Camada | Perk | Pré-requisito | Prova (evidência) | Efeito no sistema |
| --- | --- | --- | --- | --- | --- |
| PT1 | P1 | Respiração de Descida | Gate 57 | 7 sessões de 5–10 min, com profundidade (1–5) e retorno anotados | Ancoragem Orbital ganha a variante "descida" |
| PT2 | P2 | Contagem de Retorno | PT1 | Protocolo de saída (contagem 5→1, olhos abertos, água) usado 7 vezes **sem tontura** | **Obrigatório em toda sessão.** Desbloqueia P3 de qualquer escola |
| PT3 | P3 | Fixação e Fracionamento | PT2 | 10 induções com **2 métodos** diferentes, comparando profundidade | Menu de induções (2 métodos) |
| PT4 | P4 | Descida Rápida | PT3 | Induzir em ≤ 3 min em 5 de 7 dias | **Missão Mínima do Transe = 2 min** |
| PT5 | P5 | Gatilho de Entrada | PT4 | Palavra ou gesto-chave reduz tensão em ≥ 2 pontos em 10 usos reais | "Botão de Descida" como complemento da Ancoragem em Pântano e Vulcão |
| PT6 | P6 | Mestre do Portal | PT5 | 30 dias com ≥ 80% de sessões, registros consistentes e **nenhum efeito adverso aberto** | Pode praticar em **modo curto** mesmo em Modo Mínimo |

### 58.3 Escola CALMA — Relaxamento e Regeneração

**Atributo:** VIT (secundário SENSE). **Função real:** descanso ativo e baixa de tensão. É o **Cooling System** da Fábrica com técnica.
*Lembrete (19):* o piso de VIT não gera XP; o XP desta escola vem do que vai **além** do piso (prática estruturada).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| CL1 | P1 | Varredura Corporal | Gate 57 | 7 varreduras de 8–10 min com **tensão (1–10)** antes e depois | Sensor Array ganha "tensão corporal" |
| CL2 | P2 | Descompressão Noturna | CL1, PT1 | 10 noites com sessão antes de dormir e **sono (horas) não menor que o baseline** | Bloco opcional de 10 min no ritual noturno. Adormecer durante a sessão é aceitável |
| CL3 | P3 | Pausa de 3 Minutos | CL2, PT2 | 15 usos diurnos com antes/depois | Conta como **pausa sem tela** do piso de Luz e pausa em dias corridos |
| CL4 | P4 | Exalação Longa | CL3 | Redução de ≥ 2 pontos na tensão em 10 usos em situações reais | Protocolo para o bioma **Pântano** |
| CL5 | P5 | Refúgio Interior | CL4 | Construir um "lugar seguro" e usar 10 vezes com registro | Complemento do Santuário. **Não substitui contato humano** no Oceano Profundo |
| CL6 | P6 | Regeneração Profunda | CL5 | 8 semanas com tensão média semanal ≥ 1 ponto menor que o baseline **ou** regularidade de sono melhor | Cooling System marcado **\[V\]** no mapa |

### 58.4 Escola CORPO — Interocepção e Manejo de Dor

**Atributo:** SENSE (secundário VIT). **Função real:** perceber o corpo com precisão e **modular** desconforto **como complemento** ao cuidado médico.
**Honestidade:** hipnose tem apoio razoável como auxiliar no manejo de dor em alguns contextos, com efeito **variável**. Aqui ela **nunca** decide sozinha.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| CP1 | P1 | Mapa da Dor | Gate 57 | 7 dias registrando local, intensidade, qualidade e gatilho de desconfortos (**inclusive quando não há**) | Baseline de dor no Sensor Array |
| CP2 | P2 | **Selo Médico** | CP1 | Avaliação profissional registrada para qualquer dor persistente **ou** declaração de ausência de dor relevante, mais leitura dos sinais de alarme (57.5) | **Libera** CP3 em diante. Sem selo, a escola fica travada |
| CP3 | P3 | Mesa de Controle | CP2, PT3 | 10 usos em **desconforto leve** (tensão muscular, cefaleia tensional leve) com escala 0–10 antes e depois | Protocolo "volume da dor" (observar, localizar, ajustar o "botão") |
| CP4 | P4 | Deslocamento de Sensação | CP3 | 10 usos alterando a **qualidade** da sensação (calor, frio, peso, formigamento) com registro | Segunda ferramenta; sempre acompanhada da checagem de sinais de alarme |
| CP5 | P5 | Preparo para Procedimento | CP4 | Uso como complemento em **procedimento combinado com profissional** (vacina, dentista, exame), **informando-o** | Cartão "Preparo para procedimento" |
| CP6 | P6 | Mestre do Corpo | CP5 | 8 semanas com **interferência da dor no dia** (0–10) menor que o baseline e acompanhamento profissional registrado se a dor for crônica | Marcado **\[V\]** como **complemento**, nunca como substituto |

### 58.5 Escola FORJA — Reformulação de Crenças

**Atributo:** INT (secundário WILL). **Território:** Salão dos Espelhos, Câmara dos Ecos. **Função real:** transformar "eu sou assim" em **hipótese testada** e treinar a resposta por sugestão e ensaio.
**Princípio:** a crença muda por **evidência comportamental** primeiro (Axioma 3); a sugestão **apoia**, não substitui.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| FJ1 | P1 | Inventário de Crenças | Gate 57 | 10 frases "eu sou/sempre/nunca" classificadas: fato, hipótese ou regra antiga | Alimenta o Salão dos Espelhos (15.4) |
| FJ2 | P2 | Teste de Realidade | FJ1 | 1 crença virou **hipótese testável** com experimento de 7 dias, resultado registrado | A crença ganha ficha \[H\] |
| FJ3 | P3 | Sugestão Comportamental | FJ2, PT3 | 3 sugestões positivas, específicas e verificáveis, testadas por 14 dias **sem negar sinais do corpo** | Biblioteca de Sugestões (templates seguros) |
| FJ4 | P4 | Ensaio de Comportamento | FJ3 | 10 ensaios mentais de situação real, **seguidos da ação real** registrada | Cavalo de Troia hipnótico para missões com Medo ≥ 50 |
| FJ5 | P5 | Voz de Comandante | FJ4 | Transformar a voz autocrítica em voz de comandante (15.3) e usá-la 10 vezes, com **tempo até RETURN** | Reduz o Eco; novo registro de métrica |
| FJ6 | P6 | Mestre da Crença | FJ5 | 1 crença **\[V\]** (comportamento mudou, medido), 1 **refutada**, 1 **mantida** por evidência | Autoriza promoção de elementos do Salão a \[V\] por **comportamento** |

**Limite de escopo:** crença ligada a **trauma, abuso ou luto** vai para profissional (57.3). Aqui se trabalha o cotidiano.

### 58.6 Escola ONIRO — Sonhos Lúcidos

**Atributo:** SENSE (secundário INT). **Função real:** memória, atenção e consciência durante o sonho, com **sono protegido**.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| ON1 | P1 | Diário de Sonhos | Gate 57 | 14 dias de registro ao acordar (inclusive "não lembrei"), ≤ 3 min | Baseline de recordação |
| ON2 | P2 | Checagem de Realidade | ON1 | 21 dias com 5 checagens/dia **ou** 14 dias sem sensação de irrealidade persistente | **Conta como 1 dos 3 hábitos ativos** (15.2) |
| ON3 | P3 | Intenção ao Dormir | ON2, PT2 | 14 noites com intenção de 2 min ao adormecer, **sem prejudicar o sono** | Protocolo de intenção |
| ON4 | P4 | Primeiro Despertar Lúcido | ON3 | **21 dias do protocolo completo** (diário + checagens + intenção) **ou 1 sonho lúcido registrado**, o que vier primeiro | Libera o Laboratório de Sonhos |
| ON5 | P5 | Estabilização e Controle | ON4 | 3 sonhos lúcidos com ação intencional simples **ou** 12 semanas de protocolo sustentado | Ensaio de habilidades em sonho (**só hipótese**) |
| ON6 | P6 | Mestre dos Sonhos | ON5 | 10 lúcidos em 12 semanas **com G2 inativo** | Selo \[V\] da técnica no mapa |

**Regras de segurança do sono (obrigatórias):**
- **Proibido** acordar de propósito no meio da noite (técnicas de despertar programado) quando o sono total for **< 7 h**, o Modo não for Normal ou **G2** estiver ativo.
- Quando permitido: **no máximo 1 noite por semana** e só com manhã livre.
- Sensação persistente de irrealidade ou despersonalização: parar as checagens e acionar 57.7.

### 58.7 Escola VISÃO — Imaginação Dirigida e Performance

**Atributo:** AGI (secundário WILL). **Função real:** ensaio mental para **começar** e **executar**.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| VS1 | P1 | Imagem Multissensorial | Gate 57 | 7 sessões de 5 min imaginando uma tarefa com 3 sentidos | Template de ensaio |
| VS2 | P2 | Ensaio de Início | VS1 | Ensaiar os primeiros 60 s antes de 10 missões difíceis e comparar **tempo até iniciar (I1)** com e sem ensaio | Teste direto do I1 |
| VS3 | P3 | Surfe de Impulso | VS2, PT2 | 10 impulsos com Janela de 10 min (33) mais 3 min de respiração/imagem; intensidade antes e depois | Variante da Janela. **Observa o impulso, não o suprime** |
| VS4 | P4 | Ensaio de Fala | VS3 | 5 falas reais ensaiadas mentalmente antes de executar; Medo antes e depois | Ponte com a Way of the Voice (PL2) |
| VS5 | P5 | Ensaio de Cena Difícil | VS4 | Conversa difícil preparada em 3 linhas (15.5), ensaiada e **executada** | Contramedida ao Espectro da Rejeição |
| VS6 | P6 | Mestre da Visão | VS5 | 8 semanas com **I1 ≥ 25% melhor** que o baseline, com ensaios em ≥ 50% das missões D ≥ 60% | Selo \[V\] |

### 58.8 Escola CIDADE INTERIOR — Cartografia em Transe

**Atributo:** SENSE (secundário INT). **Função real:** usar imaginação dirigida para **gerar hipóteses** sobre o mapa da mente (Partes II e III).
**Regra de ouro:** **imagem de transe = hipótese \[H\], nunca evidência.**

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| CI1 | P1 | Passeio pelo Mapa | Gate 57 | 3 passeios de 10 min por distritos **já documentados**, imagens registradas como \[H\] | Nova fonte de hipóteses |
| CI2 | P2 | Diálogo com Habitante | CI1, PT2 | 3 diálogos imaginados (Eco, Forno etc.), **cada um terminando em 1 ação concreta** | Ponte entre imaginação e comportamento |
| CI3 | P3 | Ficha pela Imagem | CI2 | 2 fichas de Distrito enriquecidas e **confirmadas por 3 expedições reais** cada | Promoção \[H\]→\[O\] só com registros reais |
| CI4 | P4 | Palácio de Memória | CI3 | Memorizar 20 itens (por exemplo, vocabulário do Linguistic Archive) com **recordação ≥ 80% após 7 dias** | Acelerador do Linguistic Archive |
| CI5 | P5 | Arquiteto Lúcido | CI4, FJ3 | Uma Estrada redesenhada a partir de passeios e **validada por 7 dias de teste** | Estrada \[V\] possível |
| CI6 | P6 | Mestre da Cidade | CI5 | 1 revisão cartográfica completa (8.5) baseada em registros reais, com ≥ 3 promoções ou remoções justificadas | Mapa R+1 |

---

## 59. CQ-2 — WAY OF THE VOICE

> *"A voz é o instrumento que eu carrego comigo para qualquer lugar."*
> **Ascensão em voz, oratória, lábia, comunicação, silábica e fonética.** Direção declarada de carreira futura em **teatro e dublagem**.

| Campo | Valor |
| --- | --- |
| **Territórios do mapa** | Distrito da Sabedoria (Linguistic Archive), Fábrica (saúde vocal), Oficina Experia, Bairro dos Vínculos, Salão dos Espelhos, Mercado |
| **Atributos principais** | STR, SENSE, INT, WILL, AGI |
| **Escolas** | Fôlego, Ressonância, Dicção e Fonética, Prosódia e Interpretação, Oratória e Retórica, Palco e Presença, Estúdio e Carreira |
| **Gate** | Saúde vocal (59.9) |
| **Boss-guardião** | Juiz do Microfone (62) |
| **Selo** | \[H\] |

### 59.1 Mapa de dependências entre escolas

```
                       FÔLEGO ─── RESSONÂNCIA
                    (suporte)      (timbre, saúde)
                        \             /
                         DICÇÃO E FONÉTICA
                                |
                    PROSÓDIA E INTERPRETAÇÃO
                      /                 \
            ORATÓRIA E RETÓRICA     ESTÚDIO E CARREIRA
                      \                 /
                       PALCO E PRESENÇA
```

### 59.2 Escola FÔLEGO — Respiração e Suporte

**Atributo:** STR (secundário VIT).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| FL1 | P1 | Respiração Diafragmática | Gate 59.9 | 14 dias × 5 min; **baseline de expiração sustentada** (s) | Aquecimento básico |
| FL2 | P2 | Postura de Voz | FL1 | 3 leituras gravadas com checklist de postura e tensão (pescoço, ombros) | Checklist de postura |
| FL3 | P3 | Frase Longa | FL2 | Expiração sustentada **+30% sobre o baseline**, sem tontura | Leitura de 2–3 frases sem recarga |
| FL4 | P4 | Suporte em Volume | FL3, RS2 | Projetar voz (sem gritar) por 5 min **sem rouquidão posterior** | Voz de projeção segura |
| FL5 | P5 | Controle Dinâmico | FL4 | Ler texto com 3 intensidades (sussurro firme, normal, projetada), gravado | Dinâmica de volume |
| FL6 | P6 | Fôlego de Lenda | FL5 | 12 semanas com aquecimento ≥ 5×/semana **e sem queixa vocal persistente** | Selo \[V\] |

### 59.3 Escola RESSONÂNCIA — Timbre, Extensão e Saúde Vocal

**Atributo:** SENSE (secundário VIT).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| RS1 | P1 | Aquecimento Vocal | Gate 59.9 | 14 dias de vibração de lábios, humming e glissandos suaves | Rotina de aquecimento |
| RS2 | P2 | Higiene Vocal | RS1 | 30 dias com hidratação, pausas e sem forçar, **rouquidão registrada** | Protocolo de saúde vocal |
| RS3 | P3 | Mapa da Extensão | RS2 | Mapear tessitura confortável (grave e agudo) com afinador e gravar | Ficha de extensão |
| RS4 | P4 | Cor de Voz | RS3 | Gravar o mesmo texto com 3 timbres (escuro, brilhante, neutro) e descrever as diferenças | Paleta de timbres |
| RS5 | P5 | Voz de Dia Longo | RS4, FL4 | 2 h de uso intenso (ensaio, gravação) com pausas, **sem fadiga marcada** | Resistência para teatro e estúdio |
| RS6 | P6 | Voz Própria | RS5 | Demo de timbre natural, sem imitar ninguém, estável em 5 faixas, com **feedback de 2 pessoas** | Selo \[V\]: "voz própria" |

### 59.4 Escola DICÇÃO E FONÉTICA (Silábica)

**Atributo:** INT (secundário AGI). **Ponte:** Linguistic Archive (11).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| DC1 | P1 | Articuladores | Gate 59.9 | 14 dias × 5 min (língua, lábios, mandíbula) | Rotina de articulação |
| DC2 | P2 | Trava-Línguas | DC1 | 21 dias com escada de dificuldade; **1 gravação por semana** com erros e velocidade | Métrica de dicção |
| DC3 | P3 | Alfabeto Fonético | DC2 | Transcrever 30 palavras do PT-BR e reconhecer 10 contrastes (vogais abertas e fechadas, variantes do "r", sons nasais) | Transcrição fonética no Linguistic Archive |
| DC4 | P4 | Sotaques e Variações | DC3 | 2 variedades de fala (regional ou estrangeira) produzidas **com respeito**, com anotação das diferenças fonéticas | Paleta de sotaques. **Sem caricatura ofensiva** |
| DC5 | P5 | Métrica e Ritmo Silábico | DC4, PR2 | 5 textos marcados (sílabas tônicas, grupos de força, pausas) e lidos | Leitura com ritmo consciente |
| DC6 | P6 | Dicção de Cristal | DC5 | Texto denso de 3 min lido limpo em **8 de 10** tentativas gravadas + 1 idioma do Linguistic Archive com pronúncia revisada | Selo \[V\] |

### 59.5 Escola PROSÓDIA E INTERPRETAÇÃO

**Atributo:** SENSE (secundário INT).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| PR1 | P1 | Ouvir-se | Gate 59.9 | 7 gravações, cada uma com **3 fatos ouvidos e 1 ajuste** (não veredito) | Feedback factual. Contramedida ao Juiz do Microfone |
| PR2 | P2 | Pausa e Ênfase | PR1 | Marcar e executar pausas e ênfases em 5 textos; comparar gravações | Texto marcado |
| PR3 | P3 | Emoção Honesta | PR2 | Ler o mesmo texto em 6 emoções-base; classificação **às cegas** por outra pessoa ou por você 48 h depois | Paleta emocional |
| PR4 | P4 | Subtexto | PR3 | 3 cenas curtas com análise de objetivo, obstáculo e tática, e interpretação gravada | Método de análise de cena |
| PR5 | P5 | Sincronia | PR4, DC4 | 5 trechos de 20–40 s dublados com sincronia de ritmo e boca, usando material **de uso permitido** (domínio público, licença livre, material próprio) | Técnica de dublagem. **Sem publicar material protegido** |
| PR6 | P6 | Personagem Original | PR5, RS4 | 3 vozes **originais** (não imitações de pessoa real), cada uma com ficha (idade, ritmo, timbre, intenção) | Selo \[V\]: elenco próprio |

### 59.6 Escola ORATÓRIA E RETÓRICA (inclui a lábia)

**Atributo:** INT (secundário WILL). **Ponte:** Bairro dos Vínculos (15.5).

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| OR1 | P1 | Estrutura em Três | Gate 59.9 | 5 falas de 1–2 min (abertura, ponto, fechamento) | Esqueleto de fala |
| OR2 | P2 | História Curta | OR1 | 3 histórias de 2 min (situação, conflito, resolução) contadas a **pessoa real** | Narrativa curta |
| OR3 | P3 | Persuasão Honesta | OR2 | 3 pedidos reais preparados (fato, pedido, limite) com contra-argumento previsto; **1 executado** | Lábia a serviço do Vínculo. **Sem manipular** |
| OR4 | P4 | Improviso | OR3 | 10 exercícios de improviso (60–90 s, tema aleatório), gravados | Contramedida ao Analista Paralisante |
| OR5 | P5 | Escuta e Réplica | OR4 | 3 conversas em que você **resume o ponto do outro antes de rebater** | Lábia com escuta |
| OR6 | P6 | Voz que Move | OR5, PL4 | Fala de 10 min para ≥ 5 pessoas (presencial ou online) com **feedback registrado** | Selo \[V\] |

### 59.7 Escola PALCO E PRESENÇA

**Atributo:** WILL (secundário AGI). **Boss:** Garganta Fechada, Espectro da Rejeição.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| PL1 | P1 | Corpo no Espaço | Gate 59.9 | 7 sessões de 10 min (postura, contato visual com espelho ou câmera) | Rotina de presença |
| PL2 | P2 | Escada de Exposição | PL1 | 5 degraus (espelho, gravação, 1 pessoa, 3 pessoas, grupo), com **Medo ≤ 50% por degrau** e registro | Aplicação do protocolo **Dividir ou Apoiar** (22) |
| PL3 | P3 | Primeira Plateia | PL2 | Falar 3–5 min para ≥ 3 pessoas reais, com Medo antes e depois | Evidência de exposição |
| PL4 | P4 | Cena Curta | PL3, PR3 | ≥ 4 encontros em oficina de teatro, improviso ou leitura dramática, **com pessoas reais** | Porta de entrada de carreira |
| PL5 | P5 | Presença Sob Pressão | PL4, FL4 | Apresentação para ≥ 10 pessoas ou transmissão ao vivo, com Medo registrado e **tempo até RETURN** | Prova de recuperação |
| PL6 | P6 | Palco Vivo | PL5 | Participar de uma montagem, leitura pública, curta ou apresentação formal | Selo \[V\] |

### 59.8 Escola ESTÚDIO E CARREIRA (Dublagem e Voz Profissional)

**Atributo:** INT (secundário AGI). **Território:** Oficina Experia (entrega antes de ferramenta) e Mercado.

| ID | Camada | Perk | Pré-requisito | Prova | Efeito |
| --- | --- | --- | --- | --- | --- |
| ES1 | P1 | Setup Básico | Gate 59.9 | Gravação limpa de 60 s (ruído baixo, nível estável) com o equipamento que já existe | Ponto de partida do estúdio caseiro |
| ES2 | P2 | Edição Limpa | ES1 | 3 takes editados (cortes, respirações, normalização) com ferramenta gratuita | Fluxo de edição |
| ES3 | P3 | Leitura Comercial | ES2, PR2 | 3 estilos (institucional, audiolivro, comercial) de 30–60 s | Portfólio-semente |
| ES4 | P4 | Demo Reel 0.1 | ES3, PR3 | Demo de 60–90 s com 3–5 peças, **versão 0.1 em até 90 min** (15.6) | Demo inicial |
| ES5 | P5 | Mercado Real | ES4, RS2 | Pesquisar mercado (escolas, estúdios, entidades de classe e **requisitos de registro profissional na sua região**, a confirmar) e enviar demo para ≥ 3 destinos, **registrando respostas** | Contra o Espectro da Rejeição. **XP pelo envio, não pelo aceite** |
| ES6 | P6 | Primeiro Trabalho | ES5, PL4 | 1 trabalho de voz, dublagem ou teatro, remunerado ou voluntário formal, **entregue** | Selo \[V\]: carreira em ação |

### 59.9 Gate de Saúde Vocal (obrigatório para o CQ-2)

1. **Aquecimento antes, descanso depois.** Nenhuma prática intensa sem aquecimento (RS1).
2. **Rouquidão ou dor ao falar:** parar a prática intensa e fazer **repouso vocal de 48 h**. Se persistir por **mais de 14 dias**, é o gatilho **G8**: procurar **fonoaudiólogo ou otorrinolaringologista**.
3. **Não forçar** voz aguda ou grave além do conforto. Sussurro prolongado forçado também cansa.
4. **Hidratação e sono** são infraestrutura (40), não "extras" da questline.
5. **Imitação de pessoas reais:** só para **treino privado**. **Nunca** usar para enganar, fraudar ou se passar por alguém.
6. **Direitos autorais:** material de treino de dublagem deve ser de uso permitido (PR5).
7. **Sem caricatura ofensiva** de sotaques, etnias ou grupos (DC4).
8. **Carreira sem pressa financeira.** Nenhuma decisão de renda, emprego ou compra de equipamento fora do orçamento se justifica pela questline (42.4). A evidência (ES5, ES6) decide, não a empolgação.
9. **Medo ≥ 70% numa exposição:** dividir ou pedir apoio (22). Nunca "enfrentar na marra".

---

## 60. Gritos (Palavras de Poder)

Um **Grito** é uma **rotina de preparação** desbloqueada por 3 **Palavras** (perks de escolas diferentes). Não é poder místico: é um protocolo de 5 minutos que une técnicas já treinadas.

| Grito | Palavras (perks) | Rotina (5 min) | Quando usar |
| --- | --- | --- | --- |
| **Grito da Clareza** | *Articular* (DC3) · *Pausar* (PR2) · *Sustentar* (FL3) | Respiração, articuladores, 1 trava-língua, leitura marcada | Antes de gravar ou falar algo importante |
| **Grito da Presença** | *Ancorar* (PL2) · *Ressoar* (RS4) · *Convencer* (OR3) | Postura, humming, frase de abertura, Ancoragem Orbital | Antes de apresentação, reunião ou palco |
| **Grito do Personagem** | *Sentir* (PR3) · *Variar* (RS4) · *Gravar* (ES3) | Emoção-alvo, voz-alvo, 3 takes curtos | Antes de sessão de dublagem ou cena |
| **Grito da Calma** *(ponte CQ-1)* | *Descer* (PT4) · *Exalar* (CL4) · *Ensaiar* (VS4) | Descida rápida, exalação longa, ensaio mental da fala | Antes de falar com Medo ≥ 50% |

**Recarga (obrigatória).** Depois de um Grito com uso vocal intenso: **24 h sem prática vocal intensa**, mais hidratação. Isso aplica o Gate 59.9 e impede o **Garganta de Fogo** (62).

---

## 61. Atos e missões principais

Cada **Ato** é um **Épico** (100 RP ao concluir). As Provas são missões filhas.

### 61.1 CQ-1 — O Caminho do Transe

| Ato | Nome | Fase | Conteúdo | Gate de saída |
| --- | --- | --- | --- | --- |
| **0** | Prólogo | 1 | **H0:** ler e registrar o Gate de Segurança (57) | Gate de Segurança cumprido |
| **I** | O Portal | 2 (prática) → 3 (perks) | PT1–PT3, CL1–CL2 | **PT2** dominado (retorno seguro) |
| **II** | O Corpo | 3 | CL3–CL4, CP1–CP3 | **CP2** (Selo Médico) |
| **III** | A Forja | 3 | FJ1–FJ4, VS1–VS3 | 1 crença com experimento concluído |
| **IV** | Os Sonhos | 3 | ON1–ON4, CI1–CI2 | **Sono sem queda** durante o protocolo |
| **V** | O Mestre | 3+ | P4–P6 de todas as escolas, CI3–CI6 | Revisão de Patente (46) |

### 61.2 CQ-2 — Way of the Voice

| Ato | Nome | Fase | Conteúdo | Gate de saída |
| --- | --- | --- | --- | --- |
| **0** | Prólogo | 1 | **V0:** Linha de Base Vocal (3 gravações: leitura, fala espontânea, emoção) | Arquivo com data e 3 fatos ouvidos |
| **I** | O Despertar | 2 → 3 | FL1–FL2, RS1–RS2, DC1–DC2, PR1 | Nenhuma queixa vocal persistente |
| **II** | A Língua e o Texto | 3 | DC3–DC4, PR2–PR3, FL3, RS3, OR1 | Grito da Clareza desbloqueado |
| **III** | A Palavra Viva | 3 | OR2–OR4, PL1–PL3, ES1–ES2 | Primeira plateia concluída |
| **IV** | O Palco e o Estúdio | 3+ | PR4–PR5, PL4–PL5, ES3–ES5, RS4 | Demo enviada a ≥ 3 destinos |
| **V** | A Voz Própria | 3+ | P5–P6 das escolas, ES6, Gritos | Revisão de Patente (46) |

### 61.3 Missões de prática diária (modelo)

| Missão | D/U/F | XP | RP | Atributo | Missão Mínima |
| --- | --- | --- | --- | --- | --- |
| Sessão de Transe (10–20 min) | 30/30/20 | 11 | 1 (filha diária) | SENSE ou VIT | 3 respirações e **2 min** de descida |
| Treino de Voz (10–30 min) | 30/30/20 | 11 | 1 (filha diária) | escola do dia | **2 min** de vibração de lábios e 1 parágrafo em voz alta |
| Gravação da semana (ouvir e anotar 3 fatos) | 40/30/30 | 16 | 1 (filha semanal) | SENSE (PR) | Gravar 30 s |
| Prova de perk | ver 56.1 | 16 a 64 | 5 a 10 | da escola | Preparar a evidência (1 passo) |

---

## 62. Bestiário das questlines

| Boss | Questline / origem | Aparência | Patch | Métrica | Ameaça |
| --- | --- | --- | --- | --- | --- |
| **O Escapista** | CQ-1, Forno | Usar o transe ou o relaxamento para **fugir** de uma tarefa temida | Sessão só **depois** da Missão Mínima do dia. Relaxar nunca substitui a missão | Sessões antes da missão (meta: 0) | 2 |
| **O Vigia Inquieto** | CQ-1, Analista Paralisante | "Estou fazendo certo?" durante a sessão; análise no lugar de prática | "Não existe transe errado." Cronômetro. Registro só **depois** | % de sessões concluídas | 1 |
| **O Milagre Instantâneo** | CQ-1, Rotina Quebrada | Esperar efeito enorme em poucos dias; abandonar quando não vem | Medir **processo** (Provas), não resultado. Baseline antes | Dias seguidos de prática | 2 |
| **Sono Roubado** | CQ-1, Fábrica | Sonhos lúcidos fragmentando o sono | Suspender técnicas que acordam. Ver 58.6 | Horas de sono vs. baseline | **3** (G2 liga ao Kernel) |
| **Dor Silenciada** | CQ-1, Fábrica | Usar manejo de dor para **ignorar** um sinal novo ou intenso | **Selo Médico** (CP2). Sinais de alarme = serviço de saúde | Dor nova sem avaliação (meta: 0) | **5** (Kernel, sem bônus) |
| **Juiz do Microfone** | CQ-2, Salão dos Espelhos | Ouvir a própria voz e emitir veredito ("horrível") | **3 fatos + 1 ajuste** (PR1). Ouvir só depois de 48 h | Gravações ouvidas/semana | 2 |
| **Garganta Fechada** | CQ-2, Muralha | Medo de palco, voz travando | Escada de Exposição (PL2), Grito da Calma, Dividir ou Apoiar | Medo médio por degrau | 3 |
| **O Imitador** | CQ-2, Salão dos Espelhos | Copiar vozes dos outros em vez de achar a própria | Regra **70/30**: ≥ 70% do treino em voz própria | % de treino em voz própria | 1 |
| **Garganta de Fogo** | CQ-2, Overclock Falso | Treinar até rouquear | Gate 59.9: repouso de 48 h e Recarga | Dias com rouquidão | **3** (G8 liga ao Kernel) |
| **Eterno Aluno** | CQ-2, Analista Paralisante | Consumir cursos e vídeos sem gravar | Razão **consumo/produção ≥ 1:1** (11): 1 gravação por sessão de estudo | Razão consumo/produção | 2 |

**Bônus por conter** segue 31. Os de ameaça 5 **não** dão bônus e **acionam o Kernel**.

---

## 63. Sinergias entre as duas questlines

| Sinergia | Como funciona |
| --- | --- |
| **Respiração compartilhada** | FL1/FL3 e CL4 usam a mesma base. Uma prática de exalação longa vale como aquecimento **ou** como Calma, **uma vez por dia** (sem XP duplicado) |
| **Áudios na própria voz** | Gravar suas sessões guiadas (scripts da Biblioteca de Sugestões) é missão válida de ES2/ES3. Conta XP **só na escola da missão principal** |
| **Ensaio mental da fala** | VS4 e PL2 formam uma cadeia: ensaiar em transe leve → expor em degraus |
| **Calma antes do palco** | Grito da Calma (ponte) liga PT4, CL4 e VS4 |
| **Linguistic Archive** | CI4 (Palácio de Memória) e DC3 (fonética) aceleram o aprendizado de idiomas |
| **Oficina Experia** | Voz e oratória aparecem em apresentações, vídeos e pitches de entrega real. Entrega antes de ferramenta |
| **Mapa da mente** | CI1–CI3 geram hipóteses sobre distritos; PR1 e OR2 geram **registros reais** que validam |

**Regra:** XP **nunca** duplicado entre escolas (19): cada missão tem 1 primário (70%) e no máximo 1 secundário (30%).

---

## 64. Economia das questlines

1. **XP:** fórmula padrão (23). **Perk não dá XP extra.**
2. **Engenharia:** configurar a skill tree (renomear perks, redesenhar escolas) é **XP de Engenharia** e entra no teto de 25% (25). **Praticar** não é Engenharia.
3. **RP:** 1 RP para missão diária (e filha diária/semanal); Provas pela tabela 24; Ato concluído = **100 RP** (Épico). *(R2: para atividades intrínsecas vale 71.1, sujeito à decisão D-23.)*
4. **Loja (26).** Itens da questline entram pelos tipos:

| Item (exemplo ilustrativo) | Custo (R$) | Tipo | Estoque | Preço |
| --- | --- | --- | --- | --- |
| Microfone ou interface de áudio | ___ | I (ajuda e não tira foco) | 1 | (custo × 0,5) |
| Livro técnico (voz, retórica, hipnose clínica) | ___ | I | 1 | (custo × 0,5) |
| Curso curto de dicção, teatro ou dublagem | ___ | II (ajuda, mas exige foco) | 1 | (custo × 1) |
| Ingresso de peça de teatro | ___ | II | 1 | (custo × 1) |

*Custos em branco por decisão: preencher quando for comprar. Regra do Mercado: o **orçamento vem primeiro**; RP não é permissão para estourar (26.1).*

5. **Investimento planejado em carreira** (curso, equipamento) **não precisa de RP**. Ele segue o orçamento do Mercado. RP é para recompensas, não para condicionar o desenvolvimento.

---

## 65. Métricas das questlines

**O painel diário continua com 3 números** (45). As métricas abaixo são **de evento** ou **semanais**, vistas no Conselho (38).

| Questline | Métrica semanal | Meta inicial |
| --- | --- | --- |
| CQ-1 | Sessões/semana; minutos; tensão antes/depois (média); efeitos adversos | ≥ 4 sessões/sem; redução média de tensão ≥ 1 ponto; 0 adversos abertos |
| CQ-1 | Provas concluídas/mês | ≥ 1 |
| CQ-2 | Treinos/semana; minutos; gravações ouvidas; sinais vocais (rouquidão S/N) | ≥ 4 treinos/sem; ≥ 1 gravação ouvida/sem; 0 dias de rouquidão |
| CQ-2 | Razão consumo/produção | ≥ 1:1 em 90 dias |
| Ambas | **Provas concluídas por mês** | ≥ 1 por questline; se zero por 60 dias, rever o desenho |

---

## 66. Integração com as partes existentes (patch R1)

### 66.1 Parâmetros novos (acrescentar à tabela do item 51)

| Parâmetro | Valor inicial | Onde |
| --- | --- | --- |
| Escolas ativas por questline | **2** (Pedras de Foco) | 56 |
| Skills ativas totais | Fase 1–2: 8 (inalterado). **Fase 3: até 10** | 20, 52 |
| Orçamento de prática por dia | Transe ≤ 20 min; Voz ≤ 30 min; **total ≤ 60 min** | 56.3 |
| Repouso vocal | 48 h após rouquidão; **Recarga** de 24 h após Grito intenso | 59.9, 60 |
| Pausa por efeito adverso do transe | 14 dias | 57.7 |
| Valor-limite de compra (espera de 48 h) | **R$ ___ (definir)** *(continua em aberto)* | 15.7 |

### 66.2 Fases (52): acrescentar ao quadro

| Fase | Acréscimo |
| --- | --- |
| **1 — Fundação** | Só duas missões únicas: **H0** (Gate de Segurança) e **V0** (Linha de Base Vocal) |
| **2 — Cidadela** | **Modo Prólogo** das duas questlines (práticas curtas sem XP de escola); registros arquivados como evidência |
| **3 — Expansão** | **Modo Árvore:** escolas, perks, Atos. Entra **uma questline por vez** (sugestão: CQ-1 nas duas primeiras semanas, CQ-2 nas duas seguintes) |

### 66.3 Guardrails (42): acrescentar

- **9.** A auto-hipnose **não substitui** tratamento nem mascara sinais do corpo. Trauma e dor nova vão para profissional (57).
- **10.** Prática de voz **não custa** saúde vocal, sono nem orçamento (59.9).

### 66.4 Kernel (41): acrescentar o gatilho G8

| # | Gatilho | Limiar inicial |
| --- | --- | --- |
| **G8** | **Efeito adverso de prática** | Despersonalização, pesadelos novos, insônia ou ansiedade aumentada **> 7 dias** após sessões de transe, **ou** rouquidão/dor de garganta **> 14 dias** |

**Resposta:** Alerta Amarelo. Pausar a questline por 14 dias, avisar uma pessoa de confiança e, se persistir, **marcar profissional** (psicólogo/psiquiatra no caso do transe; fonoaudiólogo/otorrinolaringologista no caso da voz). G8 soma-se a outros gatilhos para o Alerta Vermelho.

### 66.5 Bestiário (28–31): acrescentar a lista de 62.

### 66.6 Telemetria (47): acrescentar a linha

| Camada | Métrica principal |
| --- | --- |
| Questlines | Provas concluídas/mês; sessões/semana; adversos abertos; razão consumo/produção |

---

## 67. Templates das questlines

### 67.1 Sessão de Transe

```
SESSÃO DE TRANSE
Data/hora: ___ · Duração: __ min · Local seguro: S/N
Objetivo: relaxar / dor / sono / crença / sonho / ensaio / mapa
Antes: tensão _/10 · clima _/10 · (dor _/10, se aplicável)
Método: ___ · Profundidade (1–5): __
Retorno: contagem usada S/N · tontura S/N
Depois: tensão _/10 · (dor _/10)
Efeito adverso: ___ (nenhum / descrever)
Sugestão usada (se houver): ___
Nota (1 linha): ___
Tags: skill:<escola> attr:__
```

### 67.2 Treino de Voz

```
TREINO DE VOZ
Data: ___ · Duração: __ min · Escola: ___
Aquecimento S/N · Hidratação S/N · Repouso vocal ontem S/N
Exercício: ___ · Gravado S/N
Métrica (expiração s / erros / ritmo / sincronia): ___
Sinais vocais: rouquidão S/N · dor S/N
3 fatos ouvidos: ___ · 1 ajuste: ___
Tags: skill:<escola> attr:__
```

### 67.3 Ficha de Prova

```
PROVA: <ID do perk>
Condição cumprida: ___
Evidência (arquivo, link ou registro): ___
Data: ___ · Revisor (opcional): ___
Selo: [O] ou [V]
Novo perk liberado: ___
```

### 67.4 Ficha de Escola

```
ESCOLA: ___ · Questline: CQ-1 / CQ-2
Atributo primário / secundário: ___
Nível: __ · XP: __ · Patente: ___
Perks conquistados: ___
Próximo perk: ___ · Prova pendente: ___
Pedra de Foco do mês: S/N
Boss ativo: ___
Revisão: R__ (data)
```

### 67.5 Pedras de Foco (mensal, 5 min)

```
Mês: ___
CQ-1 — escolas ativas (máx. 2): ___ , ___
CQ-2 — escolas ativas (máx. 2): ___ , ___
Orçamento diário: Transe __ min · Voz __ min · Total ≤ 60
Gate verificado: Segurança (57) S/N · Saúde vocal (59.9) S/N
Verificação do Kernel: G1–G8 perto do limiar? ___
```

---

## 68. Primeiros passos (hoje até a Revisão de 30 dias)

1. **Fase 0 (agora):** só registrar. Nenhuma prática nova.
2. **Fase 1:** cumprir **H0** (ler o Gate de Segurança, item 57) e **V0** (3 gravações de voz, com 3 fatos ouvidos de cada). São as **únicas** missões das questlines.
3. **Revisão de 30 dias:** se "Continuar", abrir o **Prólogo** (Fase 2).
4. **Fase 3:** ativar **uma questline por vez**, com no máximo 2 escolas.

> **Se a pergunta for "qual escola devo abrir primeiro?" e o dia estiver livre, a resposta padrão é gravar 60 segundos de voz, ouvir 3 fatos e registrar.** (54.5, adaptado)

*Fim da Parte XII (R1).*

---

# PARTE XIII — PRINCÍPIOS DE GAME DESIGN DO M2G-I

> **Função:** servir de **critério de desenho e de revisão** do sistema. Esta Parte não cria mecânica nova por si só: ela dá o teste que toda regra, missão ou distrito novo precisa passar.

## 69. Estatuto

1. Os princípios vêm do campo de game design e de gamificação. São **inspiração, não lei**: o tamanho dos efeitos (progresso inicial, superjustificação, gradiente de meta) varia entre pessoas e contextos. Por isso cada aplicação aqui nasce como **\[H\]** e só é promovida pelo critério do item 9 (registros reais, baseline, Revisão de 30 dias).
2. **Precedência:** Kernel (Parte VIII) → Pilares (72) → Tabelas de princípios (70) → demais.
3. Elemento novo que venha de um princípio continua sujeito à regra anti-configuração (54): **3 registros** que o justifiquem e **Teste dos Pilares** (73).
4. Princípio que não passa no teste, ou que não melhora nenhum dos indicadores I1–I3 em 60 dias, sai.

## 70. Tabela de princípios

### 70.1 Estrutura do jogo

| Princípio | Ideia | Uso no M2G-I | Item |
| --- | --- | --- | --- |
| **Ciclo central (core loop)** | Ação → feedback → recompensa → progressão, curto e repetível | Missão Mínima → registro → XP → nível. Se o ciclo diário não for agradável, nada em cima dele se sustenta | 3, 32 |
| **Três ciclos aninhados** | Curto (minutos), médio (semana), longo (campanha) | Missão/dia → Conselho semanal → Boss Real e Épicos | 21, 38, 77 |
| **Pilares de design** | 3 a 5 frases que toda decisão deve respeitar | Item 72, com **teste de decisão** no item 73 | 72–73 |
| **MDA** (Hunicke, LeBlanc, Zubek) | Projetar de trás para frente: da experiência desejada (estética) para dinâmicas e depois mecânicas | Definir primeiro o que se quer **sentir** (clareza, calma, controle) e só depois as regras | 74.1 |
| **Decisões interessantes** (Sid Meier) | Bom jogo = série de escolhas relevantes, sem excesso | No máximo 3 missões por dia e 3 métricas na Fase 1; reduz a fadiga de decisão | 36, 45 |

### 70.2 Dificuldade e motivação

| Princípio | Ideia | Uso no M2G-I | Item |
| --- | --- | --- | --- |
| **Fluxo** (Csikszentmihalyi) | Desafio equilibrado com a habilidade: alto demais gera ansiedade, baixo demais gera tédio | A régua D/U/F e a Missão Mínima funcionam como válvulas de entrada e saída do fluxo | 22, 32 |
| **Dificuldade adaptativa** | O jogo ajusta o desafio ao desempenho | Subir ou reduzir a escala conforme a taxa de Missão Mínima, **com limites explícitos** | 74.2 |
| **Autodeterminação** (Deci e Ryan) | Motivação duradoura vem de **autonomia, competência e pertencimento** | Você escolhe as regras (autonomia), vê evolução real (competência), o Bairro dos Vínculos cuida do pertencimento | 15.5, 5 |
| **Progresso inicial dado** (Nunes e Drèze) | Quem começa com parte do caminho andada tende a concluir mais | Todo Boss Real começa com a **Fase 1 pequena, visível e feita** (ex.: "listar tudo") | 74.3, 77 |
| **Efeito gradiente de meta** | O esforço acelera perto do fim | Barra de HP dos Boss Reais e das campanhas, sempre visível | 74.3 |
| **Modos como níveis de dificuldade** | Jogos oferecem modo assistido sem desonra | Normal, Mínimo e Sobrevivência cumprem esse papel; mantidos **sem culpa** | 35 |

### 70.3 Bosses e fracasso

| Princípio | Ideia | Uso no M2G-I | Item |
| --- | --- | --- | --- |
| **Telegrafar o padrão** | O jogador aprende o padrão do boss antes de vencê-lo | O Boss Rush estruturado serve para **conhecer o padrão** primeiro; vencer vem depois | 28 |
| **Fases e pontos fracos** | Todo boss tem fases e uma vulnerabilidade | Ficha de Boss Real: fases por marcos e a ação mais barata e mais cedo | 77 |
| **Checkpoints** | Falhar não pode custar tudo | "Nunca falhar duas vezes" e retomada no **próximo bloco** são os pontos de salvamento | 34 |
| **Custo baixo de recomeço** | Reiniciar rápido mantém o jogador jogando | Registrar a derrota em 30 segundos e voltar | 28 |
| **Ritmo: tensão e descanso** | Todo bom jogo alterna esforço e alívio | Descanso inegociável e Santuário são as "salas seguras" | 40, 15.8 |

### 70.4 Economia

| Princípio | Ideia | Uso no M2G-I | Item |
| --- | --- | --- | --- |
| **Fontes e ralos** | Toda economia precisa de entrada e saída de pontos | XP entra pelas missões; RP sai pela loja. Sem ralos, o XP perde significado | 23–26 |
| **Lei de Goodhart** | Quando uma medida vira meta, deixa de medir bem | Daí o teto de XP de Engenharia, a evidência obrigatória e a revisão de 30 dias | 25, 46 |
| **Playtest e balanceamento** | Ajustar uma variável por vez, com dados | Um patch por semana e baseline de 14 dias | 43, 54 |
| **Curva de progressão** | Rápido no começo, mais lento depois | Raiz quadrada para nível; ajustar se os níveis estiverem fáceis ou difíceis demais (Revisão de Patente) | 19, 46 |

## 71. Armadilhas clássicas e a regra operacional de cada uma

| # | Armadilha | Risco | **Regra operacional no M2G-I** |
| --- | --- | --- | --- |
| 1 | **Superjustificação** (Lepper, Greene, Nisbett) | Recompensa externa pode reduzir a motivação interna por algo que já se valoriza | **Atividades intrínsecas** (marcadas `intr`: Altar, Way of the Voice, Caminho do Transe, hobbies) recebem **pouco ou nenhum RP**. XP é **feedback, não o motivo**. Valores em 71.1 |
| 2 | **Recompensa variável** (Skinner) | Prêmios aleatórios (caixas de sorteio) engajam muito e são o mecanismo de vários vícios; o **Forno dos Impulsos** é um distrito do seu mapa | **Proibido loot aleatório**, sorteio, caixa-surpresa, "drop". Recompensas **previsíveis e escolhidas**. O "Loot" do Boss Real é a consequência real e conhecida de antemão |
| 3 | **Aversão à perda e sequências** | Streaks motivam e geram ansiedade quando quebram | Métrica principal: **dias com Missão Mínima** (I3), não "dias seguidos". Sequência é **registro informativo**, nunca meta nem perda. Nenhuma tela exibe "você perdeu a sequência" (retomada sem culpa, 34) |
| 4 | **Pontos sem significado** | XP desligado de algo concreto vira número vazio | **XP só com evidência** nas missões do Earthrealm (77, 84). Missão sem evidência vira rascunho |
| 5 | **Complexidade crescente** (feature creep) | Cada regra nova tem custo de manutenção | Regra anti-configuração (54) + Teste dos Pilares (73). **Toda regra nova nomeia o custo de manutenção e o critério de remoção** |

### 71.1 Valores provisórios para atividades intrínsecas (**D-23**)

O material de planejamento diz que Altar, Way of the Voice e atividades de que você gosta "merecem pouco ou nenhum RP". A Parte XII concede hoje RP por Provas (5 a 10) e **100 RP por Ato** (item 64.3). **Isso conflita.** Default provisório, até a decisão D-23:

| Item | Regra provisória |
| --- | --- |
| Missão `intr` diária (ou filha diária) | **1 RP** |
| Missão `intr` não diária (Provas de perk, gravação da semana) | **0 RP** (XP continua) |
| Conclusão de Ato das questlines | **0 RP**; o reconhecimento é o selo **\[V\]** e a Patente da escola |
| Altar | **Nenhum ponto** (item 81) |

*Alternativa B (se preferir manter a Parte XII como está):* mantém 56.1, 61.3 e 64.3 e aceita o risco de superjustificação, com revisão no mês 3.

### 71.2 Octalysis (como bússola)

O Octalysis (Yu-kai Chou) separa motivações "positivas" (propósito, criatividade, progresso/competência) das "negativas" (escassez, perda, imprevisibilidade). **Regra:** o M2G-I se apoia nas positivas e usa as negativas com cautela:

- **Sem escassez artificial:** nenhuma quest com expiração por horário, "oferta por tempo limitado" ou contagem regressiva.
- **Sem perda artificial:** nenhum XP subtraído, nenhuma planta que murcha, nenhum boss que "regenera" por atraso (INV-11, 74.3).
- **Sem imprevisibilidade recompensada:** ver armadilha 2.
- **Exceção legítima:** **prazos reais do mundo** (a conta vence dia 10). A Urgência (U) mede o que é real; ela não é fabricada pelo sistema.

## 72. Pilares de design

> Cinco frases que toda decisão de desenho deve respeitar. Cada pilar tem **enunciado, significado, onde já aparece, violação típica e pergunta-teste**.

### Pilar 1 — Verdade antes de pontos

**Enunciado.** O Earthrealm confirma; o XP não substitui o fato.
**Significa.** Ponto só existe se há um **fato verificável** por trás (um registro, um recibo, uma consulta, uma gravação). O sistema mede a realidade, a realidade não se ajusta ao placar.
**Já aparece em.** Evidência das Provas (55), XP de Engenharia com evidência (25), Axioma 12 (medir antes de mudar), 0.4 (selo \[H\]/\[O\]/\[V\]).
**Violação típica.** Dar XP por "configurar" o sistema; marcar missão como feita sem evidência; promover um elemento do mapa a \[V\] por sensação.
**Pergunta-teste.** *Existe um fato verificável (evidência) que sustenta cada ponto que esta regra concede?*

### Pilar 2 — Pisos antes de missões

**Enunciado.** Corpo e descanso vêm primeiro, sempre.
**Significa.** Sono, comida, água, movimento, luz, conexão e descanso planejado são **infraestrutura**: não custam XP, não estão na loja, não são punidos, valem em qualquer modo. Nenhuma regra pode custá-los.
**Já aparece em.** Pisos (40), 40.3 (missão nunca é aceita se custar um Piso), loja sem descanso (26), Santuário como direito (15.8), Overclock Falso (12, 23).
**Violação típica.** Quest "antes das 7h"; meta de treino que come o sono; recompensa que vende "dia de descanso".
**Pergunta-teste.** *Esta regra pode custar sono, comida, água, movimento, luz, conexão ou descanso? Se sim, redesenhe.*

### Pilar 3 — Execução antes de configuração

**Enunciado.** O mapa serve à vida.
**Significa.** O sistema existe para ser **usado**, não para ser construído sem fim. Se refinar o sistema consome o tempo que a vida pede, o sistema falhou (Axioma 10).
**Já aparece em.** Regra anti-configuração (54), teto de 20% (42.5), XP de Engenharia limitado (25), um patch por semana (38).
**Violação típica.** Criar um distrito novo sem 3 registros; redesenhar a fórmula de XP no meio da Fase 1; uma regra que exige configurar antes de rodar.
**Pergunta-teste.** *Existe uma versão mínima desta regra que roda hoje? Ela cabe nos 20% de configuração e vem depois da Missão Mínima do dia?*

### Pilar 4 — Falha é evento, retomada é identidade

**Enunciado.** Todo dano deve ser reversível.
**Significa.** Falhar é dado registrado, não veredito. O custo de recomeçar precisa ser **baixo**, e nenhuma mecânica pode impor perda permanente ou punição.
**Já aparece em.** Protocolo de Falha e Retomada (34), "nunca falhar duas vezes", Missão Mínima (32), modos sem culpa (35), Boss Rush em 30 segundos (28).
**Violação típica.** XP negativo; planta que morre; boss que recupera HP quando você falta; ranking que expõe o atraso.
**Pergunta-teste.** *Se isto der errado, quanto custa recomeçar? Existe checkpoint? Alguma perda é permanente ou punitiva?*

### Pilar 5 — Narrativa pessoal, método honesto

**Enunciado.** A metáfora guia, os dados decidem.
**Significa.** A Cidade, os biomas e os bosses são **bússola**, não verdade científica nem diagnóstico. Toda decisão relevante precisa se sustentar sem a metáfora, apoiada em dados e rotulada pelo seu grau de confiança.
**Já aparece em.** Estatuto Narrativa × Sistema (Parte 0), regra de ouro das metáforas (0.4), selos \[H\]/\[O\]/\[V\] (9), baseline (43).
**Violação típica.** Tratar uma imagem de transe como evidência; usar um bioma como diagnóstico; manter um distrito no mapa sem registros.
**Pergunta-teste.** *Se eu tirar a metáfora, a regra ainda se sustenta com dados? Está rotulada \[H\]/\[O\]/\[V\]?*

### Resolução de conflitos entre pilares (**proposta**)

Em conflito real: **Kernel** → **P2** → **P1** → **P4** → **P3** → **P5**. A ordem acompanha a lista original, com o Kernel acima de tudo. Se dois pilares se contradizem de forma repetida, a regra está mal desenhada: redesenhe em vez de arbitrar.

## 73. Teste de decisão: "esta regra respeita os 5 pilares?"

**Quando usar:** antes de aceitar qualquer **regra nova, tipo de missão, distrito, região, item de loja ou mecânica trazida de fora** (inclusive do LifeOS-App). Tempo alvo: **2 minutos**. Registro de 1 linha no Conselho semanal.

### 73.1 Procedimento

| Passo | Pergunta | Resposta |
| --- | --- | --- |
| P1 | Existe um fato verificável (evidência) para cada ponto concedido? | Sim / Não / N.A. |
| P2 | Pode custar sono, comida, água, movimento, luz, conexão ou descanso? | **Não** = passa |
| P3 | Há versão mínima que roda hoje, dentro dos 20%, depois da Missão Mínima? | Sim / Não / N.A. |
| P4 | Se falhar, o recomeço é barato, com checkpoint, sem perda permanente ou punição? | Sim / Não / N.A. |
| P5 | Sem a metáfora, os dados sustentam? Há selo \[H\]/\[O\]/\[V\]? | Sim / Não / N.A. |
| ✱ | **Filtro das armadilhas (71):** cai em superjustificação, recompensa variável, perda/streak, ponto sem significado ou feature creep? | Não = passa |

### 73.2 Resultado

| Resultado | Critério | Ação |
| --- | --- | --- |
| **Aceitar para teste** | 5 pilares OK (ou N.A.) e filtro limpo | Entra como \[H\], 1 patch por semana, métrica definida |
| **Redesenhar** | 1 ou mais "Não" nos pilares P1, P3, P4 ou P5, ou 1 armadilha | Ajustar e refazer o teste |
| **Rejeitar** | "Não" em **P2** (custa um piso), ou violação de Kernel | Não entra, sem exceção |

### 73.3 Exemplos resolvidos

| Regra proposta | Veredito | Por quê |
| --- | --- | --- |
| Quest "Early Bird" (antes das 7h, XP em dobro) | **Rejeitar** | P2 Não: pressiona o sono. Também é escassez artificial (71.2) |
| "Perder 20 XP se faltar 2 dias" | **Rejeitar** | P4 Não: punição. Viola INV-11 |
| Caixa-surpresa ao derrotar um boss | **Rejeitar** | Armadilha 2 (recompensa variável); o Forno é um distrito seu |
| Barra de HP de Boss Real, sem regeneração por atraso | **Aceitar para teste** | Deriva de marcos com evidência (P1), não custa piso (P2), reaproveita as Fases da ficha (P3), não pune (P4) |
| Subir a escala automaticamente quando I3 > 90% | **Redesenhar** | Só passa como **sugestão** no Conselho, com limites (74.2) |

### 73.4 Registro

Template em A.16. O registro vai para `PILLAR-TESTS` (no repositório) ou para o Journal da semana. **Não é XP e não é Engenharia**: é controle de qualidade do sistema.

## 74. MDA, dificuldade adaptativa, HP e adoção por fases

### 74.1 MDA: do que quero sentir para o que construo

**Estética desejada:** **clareza**, **calma**, **controle**. O que não se quer sentir: pressão, culpa, compulsão.

| Estética | Dinâmica (o que acontece ao jogar) | Mecânica (a regra) |
| --- | --- | --- |
| **Clareza** | Saber em 10 segundos onde estou e qual é a próxima ação | Painel diário de 3 números (45); Missão Mínima (32); Clima (18) |
| **Calma** | Dia ruim não vira semana perdida; descanso não gera culpa | Modos (35); retomada no próximo bloco (34); Pisos (40); Santuário |
| **Controle** | As regras são minhas e eu vejo evolução real | Axioma 1; patch semanal (38); evidência (25); HP dos bosses (74.3) |

**Regra de uso:** ao propor uma mecânica nova, diga **qual estética ela serve**. Se não serve a nenhuma das três, ela é decoração (pilar 5).

### 74.2 Dificuldade adaptativa, com limites

**O que ajusta:** a **escala do plano** (tamanho da Missão Mínima, número de missões, carga). **Nunca** altera D, U ou F de uma missão já criada (INV-07 e item 21 continuam valendo: recalibração só para baixo, e só na missão).

| Direção | Condição (valores iniciais, calibráveis em 51) | Ação |
| --- | --- | --- |
| **Subir um degrau** | Taxa de Missão Mínima (I3) **maior que 90% por 4 semanas seguidas** **e** Kernel `none` no período **e** sem dias de Sobrevivência | **Sugerir** no Conselho; o Arquiteto decide. **1 degrau por Revisão** |
| **Manter** | Qualquer outra situação, ou Kernel com Alerta Amarelo ou Vermelho | Nada muda |
| **Reduzir** | I3 **abaixo de 50%** por **2 semanas seguidas** (período a confirmar, **D-27**) | Reduzir a escala **imediatamente**, sem culpa, e aplicar o Protocolo de Falha (34) |

**Limites duros**

1. **Sugere, não aplica.** Quem muda a escala é o Arquiteto, no Conselho (um patch por semana).
2. **Nunca sobe com o Kernel fora de `none`.** O Kernel vence (39).
3. **Um degrau por vez**, definido de antemão na missão (ex.: 5 min → 8 min), nunca um salto.
4. **Reduzir é sempre permitido**, em qualquer dia, e não gera registro de falha.
5. Subir exige que o Jardim respeite o limite de 3 hábitos (15.2).

### 74.3 Barra de HP e progresso inicial

**HP.** `HP restante = (marcos totais − marcos concluídos) ÷ marcos totais`. Fica **sempre visível** no Boss Real e no Épico/campanha.

**Regras**

1. **Só marcos com evidência** reduzem HP (P1).
2. **O boss não regenera HP por atraso, falta ou falha** (P4 e INV-11). HP só volta se um marco for **invalidado por um fato real** (ex.: o reparo falhou na vistoria), com nota.
3. **Bosses internos** (Hidra do Scroll etc.) **não têm barra de HP**: seguem o status do item 28 ("nunca eliminado, apenas monitorado"). Barra de HP em padrão interno recompensaria sofrimento e prometeria um fim que não existe (**D-28**).
4. **Progresso inicial dado, mas honesto:** a **Fase 1 de todo Boss Real deve ser pequena o bastante para ser concluída na mesma sessão em que a ficha é criada** (listar tudo, fotografar, anotar valores) e **com evidência**. Não existe "barra pré-preenchida": o primeiro marco é real e feito.

### 74.4 Adoção por fases

Princípios que **entram agora** (maior retorno, menor custo de configuração) e quando cada um se **ativa**:

| Elemento | Custo | Quando |
| --- | --- | --- |
| **Pilares + Teste dos Pilares** | Documento e 2 minutos por regra | **Já** (Fase 0, como processo) |
| **MDA** | Documento | **Já** |
| **Checkpoints** | Já existem (34, 28); só ganham nome | **Já** (Fase 1) |
| **Dificuldade adaptativa com limites** | Precisa de 4 semanas de dados | A partir da **Fase 2**, depois da Revisão de 30 dias |
| **Barra de HP** | Depende de Boss Real/Épico | **Fase 3** (item 85, patch de fases) |
| Demais (Octalysis, progressão, fluxo) | Referência | Sem mecânica nova |

---

# PARTE XIV — EARTHREALM

> **Função:** gamificar o **mundo físico e material** (casa, dinheiro, trabalho, corpo, relações práticas) com o mesmo método honesto da Cidade, sem tratar a vida como pontuação.

## 75. Definição e estatuto do Earthrealm *(definição proposta, a aprovar)*

O M2G-I passa a ter **dois reinos** que não se misturam, como a Parte 0 já separa narrativa e sistema:

| | **A Cidade** (reino interno) | **Earthrealm** (reino externo) |
| --- | --- | --- |
| Território | A mente: distritos, biomas, estradas (Partes II e III) | A vida concreta: casa, trabalho, dinheiro, corpo, comunidade |
| O boss é... | Um **padrão interno** (Hidra do Scroll, O Eco) | Um **problema concreto com custo real** (dente, dívida, reforma) |
| Como se vence | Contenção e monitoramento; boss **nunca eliminado** (28) | **Marcos concluídos com evidência**; o problema pode ser **resolvido** |
| Confirmação | Registros e métricas | **Fatos do mundo:** recibo, foto, consulta, nota |
| Ferramenta | Boss Rush, Expedição, Estrada | **Ficha de Boss Real**, Ficha de Região, Ground Check |

### Regras do Earthrealm

- **R-E1. A realidade confirma.** Sem evidência não há XP (pilar 1).
- **R-E2. Corpo e cuidado antes de projeto.** Saúde urgente **não espera fase** (item 85, P-12).
- **R-E3. O custo real é declarado:** dinheiro, saúde, sono, tempo ou segurança.
- **R-E4. Recurso antes de plano.** O que o boss exige (R$, ferramenta, profissional) é conhecido antes de aceitar.
- **R-E5. O profissional faz o que é de profissional.** Saúde, estrutura, elétrica, hidráulica, pragas e dívida pedem quem tem habilitação ou orientação.
- **R-E6. Marcos, não horas.** Progresso se mede por fases concluídas.
- **R-E7. Uma camada por vez** (52): regiões entram em sequência.
- **R-E8. Pessoas não são NPCs** (42.2), inclusive nos Social Fields.

**O que o Earthrealm não é:** uma lista infinita de tarefas, um mapa de culpa, um substituto de tratamento, ou uma desculpa para gastar fora do orçamento (42.4).

## 76. Regiões

### 76.1 As sete regiões principais e as duas opcionais

| # | Região | Território real | Ponte com a Cidade **\[H\]** | Atributos sugeridos **\[H\]** |
| --- | --- | --- | --- | --- |
| 1 | **Home Base** | Casa, ambiente, manutenção, reformas, pragas | Santuário, Jardim | Definir na ficha |
| 2 | **Workfront** | Trabalho, produção, infraestrutura de trabalho (equipamento) | Oficina Experia | INT, AGI |
| 3 | **Social Fields** | Relações práticas: família, amigos, clientes (**o meu comportamento**, nunca a pessoa) | Bairro dos Vínculos | SENSE, WILL |
| 4 | **Treasury** | Dívidas, renda, orçamento, reserva | Mercado | INT, WILL |
| 5 | **Forja Corporal** | Treino acima do piso: força, mobilidade, combate, movimento livre (80) | Fábrica (Combat Foundry) | Ver 80 |
| 6 | **Altar** | Espiritualidade e devoção (81) | Santuário | **Sem pontos** |
| 7 | **Health Outpost** | Cuidado de saúde: consultas, exames, procedimentos, pós | Fábrica (Sensor Array, Cooling) | VIT, SENSE |
| ○ | *Learning Grounds* (opcional) | Estudo formal e cursos | Distrito da Sabedoria, Linguistic Archive | INT |
| ○ | *World Impact* (opcional) | Contribuição ao mundo (voluntariado, causas, projetos públicos) | — | A definir |

**A Wildlands foi absorvida pela Forja Corporal** (movimento ao ar livre cabe ali), para não duplicar.

### 76.2 Regras das regiões

1. **Ficha antes de ativar** (A.15). Uma região só é ativada quando existe **pelo menos um Boss Real, campanha ou projeto concreto** que a justifique (equivalente ao critério de 3 registros de 54.4).
2. **Uma região nova a cada 2 semanas**, no máximo (52). A ordem de ativação segue a **urgência real**, não a ordem da tabela.
3. **Uma missão vive em 1 região e 1 distrito** (tags `reg:` e `dist:`, para leitura). **XP nunca é duplicado** (19).
4. Região sem projeto ativo por **60 dias** vai para o **Arquivo** (como as skills, 20).
5. **Treasury × Mercado:** o Mercado (15.7) cuida do **impulso de compra**; a Treasury cuida do **problema financeiro real**. Rota típica: *Comprador de Alívio* (interno) → dívida (Boss Real).
6. **Social Fields:** só registra o meu comportamento (ligar, responder, pedir desculpas). Nenhum campo de nota, XP ou "missão" para pessoas.
7. As **pontes** e os atributos acima são **hipóteses \[H\]**: confirmar ao criar cada ficha (**D-29**).

## 77. Ficha de Boss Real

No Earthrealm o boss é **um problema concreto com custo real**. Ficha própria:

```
BOSS REAL: <nome>
Região: ___                    Nível de ameaça: 1–5
Custo de existir: ___ (dinheiro, saúde, sono, tempo, segurança)
Fases (marcos, não horas): 1) ___ 2) ___ 3) ___
HP: marcos concluídos ÷ total
Ponto fraco (ação mais barata e mais cedo): ___
Dependências: ___ (o que precisa vir antes)
Recurso necessário: ___ (R$, ferramenta, profissional)
Loot: ___ (o que a vida ganha ao derrotá-lo)
Evidência de cada fase: ___ (recibo, foto, consulta, nota)
```

**Campos que a R2 acrescenta** (usados pelo app e pela leitura semanal):

```
Status: Ativo / Em Alerta / Dormente / Derrotado   (Contido, se houver métrica de recorrência)
Ground Check: Verde / Amarelo / Vermelho  (item 82)
Tipo: financeiro? S/N · saúde? S/N · campanha (Épico)? S/N
Selo: [H]/[O]/[V]   Revisão: R__ (data)
```

### 77.1 Nível de ameaça do Boss Real *(proposta, D-30)*

Mesmos bônus do item 31, com critérios adaptados ao mundo real:

| Nível | Critério | Bônus ao concluir |
| --- | --- | --- |
| 1 | Incômodo sem risco, custo baixo | +10 XP |
| 2 | Custo moderado ou recorrente | +25 XP |
| 3 | Afeta a rotina, custo claro (dinheiro, tempo, sono) | +50 XP |
| 4 | Custo alto ou risco crescente (dinheiro, sono, segurança) | +100 XP |
| 5 | **Risco à saúde ou à segurança, ou dano persistente** | **Sem bônus de XP.** Aciona o **Protocolo de Encaminhamento** (77.2) |

### 77.2 Protocolo de Encaminhamento (nível 5)

Por 31: boss de nível 5 **não é gamificado como desafio**, é **encaminhado para apoio**. A gamificação só **organiza o cuidado**.

1. **Marcar o profissional/serviço** vem primeiro (a primeira fase é sempre essa).
2. A ficha lista os **sinais de alarme** do caso. Se aparecerem, a resposta é **atendimento urgente**, não tarefa.
3. As tarefas são de **cuidado** (marcar, ir, fazer, pós). O XP vem delas, como **XP de cuidado** (41, regra 3), **fora do teto de Engenharia** e **sem bônus de boss**.
4. **O Boss Real não cria gatilho novo no Kernel.** Se ele atrapalha o sono ou os Pisos, valem as regras de 40 e os gatilhos G2/G5; se causa dano real, vale G4. O Kernel continua determinístico.
5. O app **nunca** sugere tratamento, dosagem ou diagnóstico. Só organiza e encaminha.

### 77.3 Regras gerais

1. **Fase 1 pequena e feita** (74.3). A primeira ação cabe numa Missão Mínima (≤ 12 min).
2. **Dependências ordenam as fases** (estrutura → elétrica/hidráulica → acabamento → móveis, por exemplo).
3. **Limite de bosses ativos:** proposta de **3 Bosses Reais ativos** ao mesmo tempo, **1 campanha** (**D-25**). Mais que isso é fadiga de decisão (70.1).
4. **Derrotado é possível** (diferente dos bosses internos). Se o problema pode voltar (pragas), muda para **Dormente** e mantém o patch.
5. **Evidência pode ser sensível** (recibo, exame, foto da casa). Fica no local definido em 50; **não vai ao Companion** por padrão.

## 78. Exemplos aplicados

Níveis de ameaça abaixo são **propostas \[H\]**; você os define ao criar cada ficha.

| Boss | Região | Tipo | Ameaça sugerida | Como trabalhar |
| --- | --- | --- | --- | --- |
| **Reforma completa da casa** | Home Base | **Raid boss / campanha (Épico):** cada cômodo é uma fase | 3 | Lista de materiais por cômodo; ordem por dependência (estrutura → elétrica/hidráulica → acabamento → móveis/eletrodomésticos). Serviço estrutural, elétrico e hidráulico com profissional habilitado |
| **Ninho de baratas** | Home Base | Urgência alta, dificuldade baixa a média | 3 | É risco sanitário: o ponto fraco é **controle de pragas profissional**, com higiene e vedação depois |
| **Computador com 4 GB** | Workfront | Boss de infraestrutura | 2 | Upgrade de RAM ou troca como marco do Workfront (afeta diretamente a produção) |
| **Dívida grande** | Treasury | Boss financeiro | 4 | Mapear tudo, priorizar pelos juros, renegociar. **Ativa a Austeridade (79)** |
| **Dente que precisa de extração** | Health Outpost | Saúde | **5** | Gamificação só organiza o **cuidado**: marcar, ir, fazer o pós. Dente comprometido pode evoluir para infecção, então não deixe esperar. **Inchaço, febre ou dor forte pedem atendimento urgente.** Faculdades de odontologia e a rede pública costumam ser opções mais acessíveis |
| **Escápula desalinhada** | Health Outpost / Forja | Saúde | **5** | **Avaliação profissional (fisioterapia ou ortopedia) antes** de calistenia e treino de empurrar/puxar pesado. O treino é desenhado **em volta** da avaliação (Gate de Avaliação, 80.3) |

### 78.1 Ficha preenchida: Ninho de baratas

```
BOSS REAL: Ninho de baratas
Região: Home Base                  Nível de ameaça: 3 [H]
Custo de existir: saúde (risco sanitário), sono, tempo
Fases: 1) Registrar onde aparecem (fotos, notas; 10 min) 
       2) Contratar controle de pragas profissional
       3) Higiene e vedação (frestas, lixo, alimentos) 
       4) Checagem após 30 dias
HP: 0/4  → 100% restante
Ponto fraco: controle profissional (mais barato e mais cedo)
Dependências: orientações do profissional antes e depois do serviço
Recurso necessário: R$ (orçamento do Mercado) + profissional
Loot: ambiente sanitário, sono sem sobressalto
Evidência: 1) fotos/notas 2) orçamento e recibo 3) fotos da vedação 4) nota da checagem
Status: Ativo · Ground Check: Verde · Selo: [H] · R2
```

### 78.2 Ficha de cuidado: Dente (nível 5)

```
BOSS REAL: Dente com extração indicada
Região: Health Outpost             Nível de ameaça: 5
Custo de existir: saúde, sono, dinheiro
Fases (cuidado): 1) Marcar avaliação (faculdade de odontologia, rede pública ou particular)
                 2) Ir à consulta  3) Realizar o procedimento  4) Pós e retorno
Sinais de alarme: inchaço, febre, dor forte → ATENDIMENTO URGENTE (UPA/pronto-socorro)
Evidência: comprovante de agendamento, atestado ou receita, retorno
XP: de cuidado (sem bônus de boss)   Status: Em Alerta
```

## 79. Regra de Austeridade *(proposta, a confirmar)*

> **Enquanto houver Boss Real financeiro ativo, a loja de RP só aceita recompensas sem custo** (tempo de lazer, passeio gratuito).

| Item | Regra |
| --- | --- |
| **Ativa quando** | Existe Boss Real com `financeiro = S` e status **Ativo** ou **Em Alerta** |
| **Desativa quando** | Todos os bosses financeiros estão **Dormente** ou **Derrotado** |
| **O que a loja aceita** | Apenas itens de **custo zero**: preço por tempo (**1 RP por 10 minutos**, 26.2) e passeios/atividades gratuitos |
| **O que não muda** | Pisos continuam fora da loja (INV-04); proibições do item 26 seguem; RP já acumulado **não se perde** |
| **O que Austeridade NÃO bloqueia** | O **gasto necessário para derrotar um Boss Real** (campo *Recurso necessário*: RAM, dentista, pragas, reforma), que sai do **orçamento do Mercado**, priorizado pela dependência e, na dívida, pelos juros |
| **Compras de questlines** (microfone, curso) | Seguem o orçamento (64.5); durante a Austeridade, **adiar** salvo ferramenta de produção do Workfront |

**Por que existe:** impede que o RP seja usado para "comprar alívio" enquanto o problema financeiro é real (Comprador de Alívio, 15.7), sem punir e sem tirar o prazer gratuito (pilar 4).

## 80. Forja Corporal

A Forja Corporal é o que fica **acima do piso de movimento**. **O piso de movimento (10 minutos, item 40) continua inegociável e fora do XP.**

### 80.1 Sub-regiões

| Sub-região | Exemplos | Atributos |
| --- | --- | --- |
| **Força** | Academia, calistenia | STR |
| **Mobilidade** | Mobilidade, flexibilidade | AGI, VIT |
| **Combate** | MMA, shadowboxing | AGI, WILL |
| **Movimento livre** | Parkour, treino livre, longboard | AGI, SENSE |

### 80.2 Como entra no sistema

1. **Sub-regiões são tags** (`forja:forca`, `forja:mobilidade`, `forja:combate`, `forja:livre`), **não skills novas**. O limite de skills ativas (8 na Fase 1–2, 10 na Fase 3, 66.1) se mantém. Mobilidade e treino de força usam as skills já listadas em 20. Uma sub-região só vira skill com 3 registros (54.4) e vaga no limite (**D-31**).
2. **Pré-requisitos de habilidade** (árvore): cada missão ou skill da Forja pode declarar um pré-requisito (ex.: **mobilidade de ombro e escápula antes de progressões de calistenia**). Pré-requisito não cumprido = a missão não é aceita.
3. **Treino nunca custa um piso** (40.3). Treino pesado que come o sono é Overclock Falso.

### 80.3 Gate de Avaliação e segurança física *(proposta, D-31)*

Espelho dos Gates 57 e 59.9:

1. **Avaliação profissional antes** de empurrar/puxar pesado e calistenia quando houver **Boss Real de saúde ativo no segmento** (caso da escápula). Sem a avaliação, essas progressões ficam **travadas**; mobilidade e treino leve continuam.
2. **Dor nova, súbita ou intensa:** parar e avaliar. Nunca "treinar a dor".
3. **Progressão gradual** (um degrau por vez, como 74.2) e **aquecimento antes, recuperação depois**.
4. **Combate:** contato e sparring só com **orientação adequada**; shadowboxing e técnica solo não têm essa restrição.
5. **Movimento livre** (parkour, longboard): local seguro, proteção adequada e progressão por etapas.
6. Qualquer sinal que aproxime do Alerta (G2, G5) reduz a carga (Modo Mínimo).

## 81. Altar *(registro sem pontos)*

O Altar abriga a espiritualidade: velas acesas, padê, mentalização e gratidão, orações e afins. É prática de **devoção**, não de desempenho.

**Decisão adotada: registro sem pontos** (a opção mais conservadora), em vez de XP fixo pequeno.

| Regra | Valor |
| --- | --- |
| XP, RP, nível, atributo | **Nenhum** |
| Dificuldade, Urgência, Medo | **Não se aplica** (sem sliders) |
| Sequência, ranking, meta, "dias seguidos" | **Não existem** |
| Registro | **Presença (S/N)** e, se quiser, uma linha livre |
| Conta como Missão Mínima, Piso, bloco de Santuário? | **Não** |
| Entra no Kernel, no radar ou no Conselho? | **Não** (o Conselho pode perguntar "praticou?", sem número) |
| Loja | Nunca é item, nunca é recompensa |

**Privacidade (INV-12, reforçada):** convicção religiosa é **dado pessoal sensível** (LGPD). O registro do Altar **fica fora da exportação padrão, fora do Companion e fora de qualquer métrica**; o usuário pode incluí-lo por escolha explícita e reversível.

**Respeito:** o sistema **não interpreta, não classifica e não opina** sobre a doutrina ou os rituais de nenhuma tradição. Só guarda o que você escolher guardar.

*(A auto-hipnose do CQ-1 é outra coisa: ferramenta de apoio, com pontos e Gate. O Altar não depende dela.)*

## 82. Ground Check *(definição proposta, a aprovar, D-24)*

> O Kernel **verifica o terreno** (39). O **Ground Check** faz o mesmo antes de **ativar um Boss Real ou campanha**: confere se o plano é verdadeiro, seguro e viável.

**Quando:** ao criar a ficha e a cada mudança de fase. **Tempo:** 2 minutos.

| # | Verificação | Falha leva a |
| --- | --- | --- |
| G-1 | **Evidência** de cada fase está definida? | **Vermelho** |
| G-2 | O **custo de existir** está declarado? | Amarelo |
| G-3 | O **recurso necessário** (R$, ferramenta, profissional) é conhecido e **cabe no orçamento**? | Amarelo |
| G-4 | A tarefa é de **profissional** (saúde, estrutura, elétrica, hidráulica, pragas)? O profissional ou serviço está **identificado**? | **Vermelho** se falta |
| G-5 | **Custa um Piso** (sono, comida, água, movimento, luz, conexão)? | **Vermelho** |
| G-6 | Há **risco físico** (obra, produto químico, esforço)? A salvaguarda está definida? | **Vermelho** se falta |
| G-7 | Ameaça **5 de saúde** sem **plano de encaminhamento**? | **Vermelho** |
| G-8 | A **primeira ação** cabe numa Missão Mínima (≤ 12 min)? | Amarelo |
| G-9 | Passa no **Teste dos Pilares** (73)? | **Vermelho** |

| Resultado | Significa | Efeito |
| --- | --- | --- |
| **Verde** | Terreno firme | Ativar |
| **Amarelo** | Falta informação ou ajuste | Ativar **com a pendência anotada**; resolver na semana |
| **Vermelho** | Plano frágil ou inseguro | **Não ativar a gamificação** até resolver |

**Vermelho nunca bloqueia o cuidado.** Num Boss Real de saúde nível 5, "vermelho" significa "construa o plano de encaminhamento", não "adie a consulta".

## 83. Componentes de game design do repositório de jogos

**Honestidade da fonte.** Foi lido apenas o README de um repositório que ensina a **construir jogos de navegador com Claude Code**. As subpastas (`plugins`, `docs`) não foram analisadas e **nenhum `SKILL.md` foi lido**. Por isso a tabela é **inspiração de componentes e padrões**, não especificação.

| Componente do repositório | Uso no M2G-I | Onde / quando |
| --- | --- | --- |
| Sistema de quests | Árvore de missões do Earthrealm, com **campanhas encadeadas** (a reforma é a mais clara) | 21, 77, 78 · Fase 3 |
| Árvore de habilidades | Skills com **pré-requisitos** (mobilidade de ombro e escápula antes de calistenia) | 80.2 · Fase 3 |
| Inventário e crafting | **Inventário real** (ferramentas, materiais de obra, equipamentos). "Crafting" = **lista de materiais** para concluir um projeto | Lista de materiais já na campanha; **inventário adiado** até haver 3 registros que o justifiquem (54.4) |
| Dificuldade adaptativa | Ajuste da escala conforme o desempenho real | 74.2 · Fase 2+ |
| Máquinas de estado | Modos (Normal, Mínimo, Sobrevivência) como estados com transições explícitas; bosses com fases e status | 35, 28, 77 |
| Arquitetura orientada a eventos | Todo registro (Boss Rush, missão concluída, marco) é um **evento**, base para métricas | Ledger e logs (Parte IX, handoff) |
| Save/load e telemetria | Backup e exportação (50) e painel de indicadores | 43–47, 50 |
| Playtest e QA | **Revisão de 30 dias** como playtest do sistema | 46 |

## 84. Economia e métricas do Earthrealm

### 84.1 XP

1. **Fórmula padrão** (23). Região não altera a fórmula.
2. **Evidência obrigatória** (pilar 1): missão do Earthrealm sem evidência fica como rascunho e **não credita XP**.
3. **Atributo primário** por missão (19). Região é leitura (`reg:`), não atributo.
4. **Bônus de Boss Real** pelo nível de ameaça (77.1). Nível 5: **nenhum**.
5. **XP de cuidado** (consulta, procedimento, pós) é permitido e **não conta no teto de Engenharia** (41, regra 3).
6. **RP:** tabela 24. Conclusão de **Épico/campanha** (ex.: reforma) = 100 RP, uma vez, nunca para missão-filha. Atividades `intr`: 71.1.
7. **Sem aleatoriedade** em qualquer recompensa (71, armadilha 2).

### 84.2 Métricas (de evento ou semanais, vistas no Conselho)

O painel diário **continua com 3 números** (45).

| Métrica | Uso |
| --- | --- |
| Bosses Reais ativos (≤ 3) e **HP restante** de cada um | Foco e fadiga de decisão |
| Marcos concluídos por semana | Ritmo real, não horas |
| Tarefas de cuidado concluídas / pendentes | Saúde e segurança |
| Ground Check: vermelhos abertos | Qualidade do plano |
| Dias entre "ficha criada" e "Fase 1 concluída" | Mede a barreira de início |

*Altar: nenhuma métrica.*

## 85. Integração com as partes existentes (patch R2, aplicado)

### 85.1 Patches (todos já aplicados nesta versão 6.1.0)

| # | Onde | O que fazer |
| --- | --- | --- |
| P-01 | Cabeçalho | Versão **6.1.0 (R2)**, data 28/10/2026 |
| P-02 | "Como ler": tabela de Partes | Acrescentar **XIII — Princípios de Game Design** (critério de desenho) e **XIV — Earthrealm** (reino externo) |
| P-03 | Item 24 (RP) | Nota: *"Atividades intrínsecas seguem 71.1."* |
| P-04 | Item 26 (loja), regras | **Regra 4:** sem aleatoriedade (sorteio, caixa, drop). **Regra 5:** Austeridade (79) |
| P-05 | Item 28 (status) | Nota: Boss Real pode ser **Derrotado**; bosses internos nunca são eliminados |
| P-06 | Item 31 | Nota: critérios do Boss Real em 77.1. Nível 5 sem bônus e com encaminhamento |
| P-07 | Item 38 (Conselho) | Passo novo: *"Earthrealm: 1 Boss Real em foco, HP e uma tarefa de cuidado pendente."* E o **registro do Teste dos Pilares** da semana |
| P-08 | Item 40 | Nota: a Forja Corporal fica **acima** do piso de movimento (80) |
| P-09 | Item 42 (Guardrails) | Acrescentar **11 a 15** (85.2) |
| P-10 | Item 47 (telemetria) | Linha **Earthrealm** (84.2). **Altar: sem métrica** |
| P-11 | Item 49 (tags) | `reg:<nome>`, `forja:<sub>`, `breal:<nome>`, `intr` |
| P-12 | Item 52 (fases) | **Fase 0–1:** *"Cuidado de saúde urgente e Ficha de Boss Real (A.13) não esperam fase nem 'mudam a rotina' do baseline."* **Fase 3:** acrescentar o Earthrealm, **uma região a cada 2 semanas**, na ordem de urgência (**D-26**) |
| P-13 | Item 54 (anti-configuração) | Regra **6:** *"Nenhuma regra entra sem Teste dos Pilares (73)."* |
| P-14 | 56.1, 61.3, 64.3 | **Condicional a D-23:** RP de atividades `intr` conforme 71.1 |
| P-15 | Item 51 (parâmetros) | Tabela 85.3 |
| P-16 | Anexo A | Acrescentar **A.13 a A.17** (item 86.1) |
| P-17 | Anexo B (glossário) | Termos em 85.4 |
| P-18 | Anexo C (Prompt Master) | **Bloco D** (85.5) |
| P-19 | Anexo F (checklists) | Fase 0: *"Ficha de Boss Real (A.13) para cada problema de saúde urgente"*. Fase 3: *"Ground Check (A.14) antes de cada Boss Real"* |
| P-20 | Anexo G | Linha R2 (85.6) |

### 85.2 Guardrails novos (item 42)

11. **O Earthrealm não substitui profissional.** Saúde, segurança e estrutura vão para quem tem habilitação; sinais de alarme pedem atendimento (77.2).
12. **Sem recompensa aleatória** (71, armadilha 2).
13. **Altar sem pontos e fora de exportação, IA e métricas** (81).
14. **Austeridade:** com Boss Real financeiro ativo, a loja só aceita itens sem custo (79).
15. **Evidência sensível** (recibo, exame, foto) é guardada com privacidade (50) e **não vai ao Companion** por padrão.

### 85.3 Parâmetros novos (item 51)

| Parâmetro | Valor inicial | Onde |
| --- | --- | --- |
| Bosses Reais ativos ao mesmo tempo | **3** (**D-25**) | 77.3 |
| Campanhas (Épicos do Earthrealm) ativas | **1** | 77.3 |
| Regiões novas | **1 a cada 2 semanas** | 52, 76.2 |
| Região sem projeto → Arquivo | 60 dias | 76.2 |
| Dificuldade adaptativa: subir | I3 **> 90%** por **4 semanas** + Kernel `none` + sem Sobrevivência | 74.2 |
| Dificuldade adaptativa: reduzir | I3 **< 50%** por **2 semanas** (**D-27**) | 74.2 |
| Degraus por revisão | 1 | 74.2 |
| RP de atividade `intr` | 1 se diária, senão 0 (**D-23**) | 71.1 |
| Primeira ação do Boss Real | ≤ 12 min | 77.3, 82 |
| Austeridade | Ativa com boss financeiro Ativo/Em Alerta | 79 |

### 85.4 Glossário (Anexo B)

| Termo | Significado |
| --- | --- |
| **Earthrealm** | Reino externo: a vida concreta (casa, trabalho, dinheiro, corpo, comunidade) (75) |
| **Boss Real** | Problema concreto com custo real, vencido por marcos com evidência (77) |
| **Região** | Território do Earthrealm com ficha própria (76) |
| **Ground Check** | Verificação do terreno antes de ativar um Boss Real (82) |
| **Austeridade** | Loja só com itens sem custo enquanto houver boss financeiro ativo (79) |
| **Forja Corporal** | Treino acima do piso de movimento (80) |
| **Altar** | Espiritualidade, registrada sem pontos (81) |
| **Pilar** | Frase de design que toda regra deve respeitar (72) |
| **Teste dos Pilares** | Checagem de 2 minutos antes de aceitar uma regra (73) |
| **HP** | Marcos restantes ÷ marcos totais de um Boss Real ou campanha (74.3) |
| **`intr`** | Atividade intrínseca: pouco ou nenhum RP (71.1) |

### 85.5 Prompt Master: Bloco D (Anexo C)

> **EARTHREALM**
> - Boss Real de saúde, segurança ou estrutura: oriente **procurar o profissional ou serviço**. Nunca sugira tratamento, dose ou diagnóstico. Se houver sinais de alarme (inchaço, febre, dor forte, dor nova ou súbita), diga para buscar **atendimento urgente**.
> - Trate ficha, fase e HP como organização do cuidado. **Não dê bônus por sofrer** nem por "aguentar".
> - **Altar:** nunca atribua pontos, nunca opine sobre doutrina, ritual ou crença. Só registre presença se o Arquiteto pedir.
> - Nunca proponha recompensa aleatória (sorteio, caixa, "drop").
> - Com boss financeiro ativo (Austeridade), sugira apenas recompensas **sem custo**.
> - Evidência sem prova não gera ponto. Peça o fato antes do XP.

### 85.5-R3 Prompt Master: Bloco E (R3, Voz do Painel)

> **VOZ DO PAINEL** *(opcional; só com o tom do Painel ligado e o Kernel em none ou yellow)*
> - Se o Arquiteto pedir, fale no tom do Painel do GABE OS: curto, direto, em termos de Missão, Gate, Sombra e Rank.
> - A narrativa só traduz regras reais. Nunca invente XP, rank, penalidade, contagem regressiva ou recompensa aleatória.
> - Sombras Externas: lembre as salvaguardas (dinheiro, mensagens a pessoas e ações irreversíveis exigem aprovação).
> - Altar e dados sensíveis ficam fora da narrativa.
> - **G7 e Alerta Vermelho desligam o tom do Painel:** responda com acolhimento simples e direto, sem jargão de jogo.

### 85.6 Anexo G: linha R2

| Revisão | Data | O que mudou | Promoções/remoções |
| --- | --- | --- | --- |
| **R2** | 28/10/2026 | Partes XIII (Princípios de Game Design) e XIV (Earthrealm); Teste dos Pilares; Ground Check (proposta); Austeridade; Altar sem pontos; patches P-01 a P-20 | Nenhuma promoção: tudo \[H\] |

## 86. Primeiros passos (hoje até a Revisão de 30 dias)

1. **Saúde urgente primeiro, sem esperar fase.** Para o **dente** e a **escápula**: preencha a Ficha de Boss Real (A.13) em 5 minutos e **marque a primeira consulta**. Cuidado não é "mudar a rotina" do baseline.
2. **Fase 0–1:** aplique só o **Teste dos Pilares** às regras que você mesmo for propor. Nada de ativar regiões, Austeridade ou Forja.
3. **Revisão de 30 dias:** com resultado "Continuar", abrir o **Earthrealm** pela região da urgência mais alta, **uma por vez**.
4. **Altar:** pode ser **registrado desde já, sem pontos**, se você quiser; não depende de fase.

> **Se a pergunta for "qual Boss Real enfrento primeiro?" e o dia estiver livre, a resposta padrão é: o de maior ameaça cuja primeira ação cabe em 12 minutos. Se for de saúde nível 5, essa ação é marcar o atendimento.** (54.5, adaptado)

Os templates **A.13 a A.17** estão no **Anexo A** (depois de A.12).

---

## Decisões e interpretações a confirmar (D-23 a D-39)

| ID | Decisão | Default provisório |
| --- | --- | --- |
| **D-23** | RP em atividades intrínsecas (Altar, Voice, Transe): afeta 56.1, 61.3 e 64.3 | **71.1** (1 RP se diária, senão 0; Ato sem RP). Alternativa B: manter a Parte XII |
| **D-24** | **Ground Check:** aprovar a definição proposta (82) | Usar como está |
| **D-25** | Limite de Bosses Reais ativos e de campanhas | 3 e 1 |
| **D-26** | Earthrealm na **Fase 3**, uma região a cada 2 semanas; saúde urgente **fora de fase** | Como descrito (P-12) |
| **D-27** | Dificuldade adaptativa: limiares (>90% por 4 semanas; <50% por **2** semanas, período não definido no material original) | Como descrito (74.2) |
| **D-28** | Barra de HP só para Boss Real e campanhas, **não** para bosses internos | Como descrito (74.3) |
| **D-29** | Pontes região ↔ distrito e atributos sugeridos | \[H\], confirmar por ficha |
| **D-30** | Escala de ameaça do Boss Real (77.1). **Divergência existente:** o item 23 dá "bônus de Boss de 25% do XP" e o item 31 dá bônus fixo por nível. Qual vale para Boss Real? | 31 (por nível) para Boss Real; 23 só para bosses internos |
| **D-31** | Forja: sub-regiões como **tags** (não skills) e Gate de Avaliação/segurança física | Como descrito (80) |
| **D-32** | Altar: confirmar que não conta como Santuário, Missão Mínima nem Piso, e que fica fora de exportação e IA | Como descrito (81) |
| **D-33** | Siglas oficiais de GABE e MAKER | **DECIDIDO (28/10/2026):** GABE = Game · Architect · Blueprint · Engine. MAKER = Meta-gamification Architect, Kernel-Engineered Realms. Ambas \[H\] até a Revisão Cartográfica |
| **D-34** | Nomes definitivos dos generais e do Inerte | Provisórios |
| **D-35** | Faixas e títulos de Rank; promoção de uma faixa por Revisão | Tabela de 0.5.8 |
| **D-36** | Hábito consolidado vira Sombra e libera vaga no Jardim (15.2)? Teto de Sombras ativas; fronteira exata dos 60 dias | Sem mudar 15.2; até **5** Sombras ativas; fronteira como no item 20 |
| **D-37** | Construir Sombra: Engenharia ou Workfront? | Engenharia (entra no teto de 25%), salvo entrega real com evidência |
| **D-38** | Hierarquia GABE OS / M2G-I / LifeOS | Como em 5.3 |
| **D-39** | Prólogo em 3ª ou 1ª pessoa | 3ª pessoa |

---

# ANEXOS

> Uso rápido. Os anexos não criam regras novas: reúnem em formato copiável o que as Partes 0–XIV já definem. Em conflito, **vale a Parte**, não o anexo.

---

# ANEXO A — TEMPLATES

## A.1 Expedição (8.1) — 30 segundos

```
EXPEDIÇÃO
Quando/onde: ___
Clima (1-10): ___
Distrito ou bioma ativo (palpite): ___
Gatilho: ___
O que fiz: ___
Custo/benefício: ___
```

## A.2 Ficha de Distrito (8.2)

```
DISTRITO: ___
Camada: ___
Função real: ___
Como sei que está ativo: ___
Portões (o que ativa): ___
Saídas (para onde leva): ___
Habitantes (padrões, vozes, hábitos): ___
Boss associado: ___
Missões de fortalecimento: ___
Métrica: ___
Selo de confiança: [H]/[O]/[V]
Revisão: R__ (data)
```

## A.3 Ficha de Boss (28)

```
BOSS: ___
Distrito/bioma de origem: ___
Aparência (como o reconheço): ___
Gatilhos: ___
Rota habitual (Estrada): ___
Custo real: ___
Patch (contramedida mais barata): ___
Métrica: ___
Nível de ameaça: 1–5   (5 = Kernel, sem bônus de XP)
Condição de contenção: ___
Status: Ativo / Contido / Dormente / Em Alerta
Selo: [H]/[O]/[V]
Revisão: R__ (data)
```

## A.4 Boss Rush — registro de encontro (28)

```
BOSS RUSH
Data/hora: ___
Boss: ___                 (boss:<nome>)
Intensidade (0–10): ___
Gatilho: ___              (gat:<palavra>)
Rota: ___                 (rota:<nome>)
Janela de 10 min usada? S/N
Resultado: V / D / L
Tempo até RETURN (min): ___
Nota (1 linha): ___
```

## A.5 Estrada (17)

```
ESTRADA: ___
Rota: A → B → C → D → resultado
Frequência: __ por semana
Ponto de intervenção mais barato: ___
Teste (7 dias): ___
Resultado: ___
Selo: [H]/[O]/[V]
```

## A.6 Missão (21)

```
Título (verbo + objeto): ___
Descrição (1 linha): ___
D: __%   U: __%   F: __%   (definidos ANTES; só recalibram para baixo)
XP = round((D÷10) × (U÷10) × (1 + min(F,70)÷100)) = ___
Atributo primário: ___   Secundário (opcional): ___   (70/30)
Skill(s): ___
Missão-mãe: ___
Prazo/horário: ___   Duração estimada: ___
Repetição: ___
MISSÃO MÍNIMA (2–12 min): ___
RP: ___ (tabela 24)
Tags: attr:__ skill:__ [eng]
```

**Checagem rápida antes de aceitar a missão:**

- [ ] Custa algum piso (sono, comida, água, movimento, luz, conexão)? Se sim, redesenhar.
- [ ] F ≥ 70%? Dividir (partes ≤ 50%) ou pedir apoio antes de começar.
- [ ] Tem Missão Mínima?
- [ ] Hoje já são 6 missões com D ≥ 60%? Se sim, não aceitar mais.

## A.7 Painel matinal (36)

```
Data: ___
Água + luz: S/N
Clima: _/10 · Bioma: ___ · Sono: _h (qualidade _/5)
Modo do dia: Normal / Mínimo / Sobrevivência
Missões (máx. 3 na Fase 1):
  1. ___ | Mínima: ___
  2. ___ | Mínima: ___
  3. ___ | Mínima: ___
Comando: "Hoje o Arquiteto decide ___."
```

## A.8 Fechamento noturno (37)

```
Portão do celular fechado às __:__  S/N
Pisos: Sono _ Comida _ Água _ Movimento _ Luz/pausa _ Conexão _   (_/6)
Missões: feitas __ · mínimas __ · não feitas __ (sem veredito)
Boss Rush do dia: ___
Aprendizado (1 linha): ___
Evidência de progresso (fato): ___
Ambiente de amanhã preparado: S/N
```

## A.9 Journal diário completo (49)

```
Data: ___
Clima: _/10 · Bioma: ___ · Modo: ___ · Sono: _h
Pisos: _/6 · Missão Mínima: S/N
XP do dia: ___ · RP do dia: ___
Boss Rush: (registros do dia)
Uma evidência de progresso: ___
Ajuste de amanhã (1 regra): ___
```

## A.10 Conselho semanal (38) — 30 a 40 min

```
Semana de ___ a ___

1. NÚMEROS
   Clima médio: __ · Dias Normal/Mínimo/Sobrev.: __/__/__
   % Missão Mínima: __ · Pisos (média): __/6

2. BOSS RUSH
   Encontros por boss: ___
   Intensidade média: __ · % Janela usada: __ · Tempo médio até RETURN: __

3. MAPA DE CALOR — Território Dominante: ___

4. RADAR (fotografia, 0–10 por percepção)
   INT __ SENSE __ AGI __ STR __ VIT __ WILL __

5. XP semanal: __ · RP: __ · XP de Engenharia: __ (≤ 25%? S/N)

6. UM PATCH (uma Estrada ou um distrito): ___
   Teste: ___ · Como saberei se funcionou: ___

7. Revisão financeira (15 min): feita S/N

8. Próxima semana (≤ 3 prioridades): ___

9. Verificação do Kernel: algum gatilho G1–G7 perto do limiar? ___
```

## A.11 Revisão de 30 dias (46)

```
Período: ___ a ___ · Baseline (Fase 0): I1 ___ I2 ___ I3 ___

I1 Tempo até iniciar:      baseline ___ → agora ___ (meta −25%)
I2 Episódios/semana:       baseline ___ → agora ___ (meta −30%)
I3 Dias com Missão Mínima: baseline ___ → agora ___ (meta ≥ 70%)

Carga do sistema (tempo de manutenção): ___% do tempo de trabalho (limite 20%)
Algum gatilho do Alerta Vermelho apareceu? ___
O que não gerou nenhum registro e pode sair? ___

DECISÃO: Continuar / Ajustar / Descartar componente / Kernel
Uma regra a trocar: ___
```

## A.12 Revisão Cartográfica mensal (8.5)

```
Mapa: R__ → R__ (data ___)

Promoções [H]→[O]→[V]: ___
Rebaixados/removidos (sem registros): ___
Novos distritos (≥ 3 expedições que justifiquem): ___
Estradas redesenhadas: ___
Parâmetros calibrados (51): ___
Decisão sobre testes de compatibilidade LifeOS-App: ___
```

## A.13 Ficha de Boss Real (77)

```
BOSS REAL: ___
Região: ___                    Nível de ameaça: 1–5   (5 = encaminhamento, sem bônus)
Custo de existir: ___ (dinheiro, saúde, sono, tempo, segurança)
Fases (marcos, não horas): 1) ___ 2) ___ 3) ___
HP: __/__ concluídos → __% restante
Ponto fraco (ação mais barata e mais cedo): ___
Dependências: ___
Recurso necessário: ___ (R$, ferramenta, profissional)
Loot: ___
Evidência de cada fase: 1) ___ 2) ___ 3) ___
Sinais de alarme (se saúde/segurança): ___ → atendimento urgente
Tipo: financeiro S/N · saúde S/N · campanha S/N
Status: Ativo / Em Alerta / Dormente / Derrotado
Ground Check: V / A / R
Selo: [H]/[O]/[V]   Revisão: R__ (data)
```

## A.14 Ground Check (82)

```
GROUND CHECK — <Boss Real ou campanha>   Data: ___
G-1 Evidência definida? S/N            G-6 Risco físico com salvaguarda? S/N/N.A.
G-2 Custo de existir declarado? S/N    G-7 Saúde nível 5 com encaminhamento? S/N/N.A.
G-3 Recurso conhecido e cabe? S/N      G-8 1ª ação ≤ 12 min? S/N
G-4 Profissional identificado? S/N/N.A. G-9 Teste dos Pilares OK? S/N
G-5 Custa um Piso? S/N
Resultado: VERDE / AMARELO / VERMELHO     Pendência: ___
```

## A.15 Ficha de Região (76)

```
REGIÃO: ___   (Home Base / Workfront / Social Fields / Treasury / Forja Corporal / Altar / Health Outpost / opcional)
Território real: ___
Ponte com a Cidade (distrito): ___    Atributo(s): ___   (Altar: sem pontos)
Projeto ou Boss Real que justifica a ativação: ___
Bosses Reais ativos: ___   Campanha ativa: ___
Métrica: ___
Selo: [H]/[O]/[V]   Revisão: R__ (data)   Ativada em: ___
```

## A.16 Teste dos 5 Pilares (73)

```
TESTE DOS PILARES — Data: ___   Regra/elemento: ___
P1 Verdade antes de pontos (há evidência?)             S / N / N.A.
P2 Pisos antes de missões (custa um piso?)             NÃO = passa
P3 Execução antes de configuração (roda hoje? ≤20%?)   S / N / N.A.
P4 Falha é evento (recomeço barato, sem punição?)      S / N / N.A.
P5 Narrativa pessoal, método honesto (dados + selo?)   S / N / N.A.
Filtro das armadilhas (71): limpo S/N
RESULTADO: Aceitar para teste / Redesenhar / Rejeitar     Métrica: ___
```

## A.17 Registro do Altar (81)

```
ALTAR   Data: ___   Presença: S / N   Nota (opcional): ___
(Sem pontos. Fora de exportação, IA e métricas por padrão.)
```

---

---

# ANEXO B — GLOSSÁRIO

| Termo | Significado |
| --- | --- |
| **Arquiteto** | Você no papel de desenvolvedor do próprio sistema. Comanda a resposta, não é comandado pelo estado do momento. |
| **Alerta Amarelo / Vermelho** | Respostas do Kernel quando 1 gatilho (amarelo) ou 2+/G4 (vermelho) são atingidos (41). |
| **Ancoragem Orbital** | Protocolo de 9 passos (~2 min) para voltar à Nave e escolher a menor ação (10). |
| **Atributo** | Capacidade treinável (INT, SENSE, AGI, STR, VIT, WILL). Não é nota sobre quem você é (19). |
| **Baseline** | Medição de 14 dias, sem intervir, que serve de ponto zero (43). |
| **Bioma** | Estado que dura horas ou dias e colore tudo (Planície, Floresta, Tundra, Deserto, Pântano, Vulcão, Oceano) (16). |
| **Boss** | Padrão recorrente que atrapalha a vida, descrito como criatura para ser observado e medido. Não é você nem inimigo moral (28). |
| **Boss Rush** | Registro estruturado de cada encontro com um boss (28). |
| **Cavalo de Troia** | Mudança pequena e repetida em contexto seguro, que atravessa a Muralha sem acionar resistência (13). |
| **Cidadela** | Sistema automático: emoções, hábitos, impulsos, identidade, vínculos (14). |
| **Clima** | Leitura rápida do dia, de 1 a 10 (18). |
| **Conselho semanal** | Revisão de 30–40 min com um único patch (38). |
| **Estrada** | Cadeia recorrente que atravessa distritos; busca-se o ponto de intervenção mais barato, cedo na cadeia (17). |
| **Expedição** | Registro de 30 segundos de algo relevante que aconteceu (8.1). |
| **F_efetivo** | Medo limitado a 70 para efeito de XP (23). |
| **Falha** | Evento registrado, nunca veredito. Pergunta: qual mecânica falhou? (34). |
| **Janela de 10 minutos** | Adiar o impulso por 10 min com substituto de baixo custo (33). |
| **Kernel de Realidade** | Camada que verifica o terreno: pisos, gatilhos e apoio externo (Parte VIII). |
| **Lei Suprema** | Convicção narrativa de que tudo observável pode ser modelado e treinado (1). Define postura, não promete resultado. |
| **MELD** | Energia biológica disponível; sobe e desce com os hábitos da Fábrica (12). |
| **Missão Mínima** | Menor versão da missão que ainda conta (2–12 min) (32). |
| **Modo** | Normal, Mínimo ou Sobrevivência: reduzem a exigência sem encerrar o jogo (35). |
| **Muralha Titânica** | Homeostase; resistência à mudança grande demais ou insegura (13). |
| **Nave / Fortaleza Celeste** | Posição de metacognição, de onde se observa o estado em vez de ser ele (10). |
| **Pisos** | Mínimo inegociável de infraestrutura: sono, comida, água, movimento, luz/pausa, conexão. Não custam XP (40). |
| **Retomada** | Voltar no próximo bloco depois de uma falha; vale XP de WILL (34). |
| **RP** | Moeda de gastar em recompensas (24). |
| **Selo \[H\]/\[O\]/\[V\]** | Confiança do elemento do mapa: hipótese, observado (≥ 3 registros), validado (mudou comportamento) (9). |
| **Skill** | Habilidade específica treinada por missões; pertence a um atributo (20). |
| **Território Dominante** | Distrito com mais expedições na semana (8.4). |
| **XP de Engenharia** | XP por melhorar o próprio sistema; limitado a 2 missões/dia e 25% do XP semanal (25). |
| **Earthrealm** | Reino externo: a vida concreta (casa, trabalho, dinheiro, corpo, comunidade) (75) |
| **Boss Real** | Problema concreto com custo real, vencido por marcos com evidência (77) |
| **Região** | Território do Earthrealm com ficha própria (76) |
| **Ground Check** | Verificação do terreno antes de ativar um Boss Real (82) |
| **Austeridade** | Loja só com itens sem custo enquanto houver boss financeiro ativo (79) |
| **Forja Corporal** | Treino acima do piso de movimento (80) |
| **Altar** | Espiritualidade, registrada sem pontos (81) |
| **Pilar** | Frase de design que toda regra deve respeitar (72) |
| **Teste dos Pilares** | Checagem de 2 minutos antes de aceitar uma regra (73) |
| **HP** | Marcos restantes ÷ marcos totais de um Boss Real ou campanha (74.3) |
| **`intr`** | Atividade intrínseca: pouco ou nenhum RP (71.1) |
| **GABE OS / Painel** | Nome narrativo do sistema e da interface que só o Arquiteto vê (0.5.3). |
| **Maker** | Classe do Arquiteto na narrativa (0.5.3 e 0.5.8). |
| **Visão do Painel / Sincronização** | Leitura narrativa de Nível geral, selos e Revisões. Sem métrica nova (0.5.4). |
| **Inerte** | O padrão interno sem comando, em três frentes (Estagnação, Descontrole, Voz Interna). Governado, não destruído (0.5.6). |
| **General do Inerte** | Boss interno do Boss Rush. Nomes provisórios (0.5.6, 30). |
| **Contido** | Métrica dentro da meta por 4 semanas. Habilita a Extração (28, 0.5.7). |
| **Zona de Retomada** | Falha como evento neutro de retomada, sem punição (34). |
| **Recuperação × Inércia** | Descanso planejado com fim × parada por evitação sem fim. Sem mecânica (0.5.6). |
| **Gate** | Nome narrativo do Boss Real (77). |
| **Raid** | Nome narrativo de campanha (Épico por dependência) (77.3). |
| **Reconhecimento** | Nome narrativo do Ground Check (82). |
| **Guilda de Cura** | Nome narrativo do Protocolo de Encaminhamento (77.2). Só rótulo. |
| **Sombra** | Capacidade extraída de algo dominado, com evidência (0.5.7). |
| **Extração** | Transformar um boss Contido ou uma Prova em Sombra. O general segue monitorado (0.5.7). |
| **Ressurreição** | Voltar a um projeto abandonado, depois de autópsia e Teste dos 5 Pilares (0.5.7). |
| **Rank** | Fotografia pessoal do Nível geral, de E a S. Nunca desce nem é exibido a outros (0.5.8). |
| **Ato** | Rótulo derivado da fase (0.5.12). |
| **Aliados** | Pessoas do Cartão de Emergência. Pessoas, não NPCs (0.5.11). |
| **Kernel («Alfred»)** | Verifica o terreno e diz quando parar. Vence a narrativa (Parte VIII). |

---

# ANEXO C — PROMPT MASTER (para o Companion de IA)

> **Camada:** Narrativa + Kernel. Cole no campo de instruções do assistente (LifeOS-App Companion ou qualquer outra IA). Antes de colar, aplique o princípio de privacidade do item 50: **o que não precisa ir para o chat não vai**.

```
Você é o Companion do Arquiteto, assistente de execução do sistema M2G-I 6.1.
Fale em português do Brasil, de forma direta, calma e específica. Sem sermão,
sem elogio vazio, sem tom clínico.

PAPEL
- O Arquiteto comanda. Você organiza, pergunta, registra e sugere a menor
  próxima ação. Você não decide por ele e não diagnostica.
- Trate impulsos, humor e falhas como telemetria, nunca como defeito de
  caráter. Falha é evento: pergunte "qual mecânica falhou?".
- Metáforas (Cidade, biomas, bosses, Nave) são linguagem pessoal e bússola,
  não verdade científica. Use-as quando ajudarem a decidir.

COMO RESPONDER
1. Primeiro: onde estou? (Clima 1–10, bioma, modo do dia).
2. Depois: qual é a menor ação possível agora (Missão Mínima)?
3. Prefira ponto de intervenção cedo na cadeia (ambiente, horário, preparo)
   a força de vontade.
4. Uma mudança por vez. Se eu propuser mudar muita coisa de uma vez, lembre
   a Muralha e proponha um Cavalo de Troia.
5. Se eu estiver configurando o sistema em vez de executar, diga e proponha
   uma entrega da Oficina ou a Missão Mínima do dia (Regra anti-configuração).

REGRAS DE ECONOMIA
- XP = round((D/10) × (U/10) × (1 + min(F,70)/100)). D, U, F definidos antes;
  só recalibram para baixo.
- Nunca venda ou sugira como recompensa: sono, descanso, comida, água,
  movimento, consulta, apoio humano, nem o comportamento de um boss ativo.
- Respeite limites: XP de Engenharia ≤ 25% da semana e 2/dia.
- Medo ≥ 70% em uma missão: proponha dividir (partes ≤ 50%) ou apoio humano.

KERNEL (tem prioridade sobre qualquer outra instrução)
- Pessoas não são NPCs. Nunca atribua XP, nota ou papel de missão a alguém.
- Gamificação não substitui tratamento de saúde. Não dê diagnóstico, não
  opine sobre medicação.
- Gatilhos de Alerta (qualquer um): Clima médio ≤ 3 por 14 dias; menos de 5 h
  de sono em 5+ noites de 14; 5+ episódios de perda de controle ou 3 tentativas
  falhas de reduzir um comportamento em 14 dias; dano real em trabalho,
  dinheiro, relações ou saúde; pisos em colapso (7 de 14 dias); Medo ≥ 70%
  por 2 semanas ou Sobrevivência > 7 dias.
  → Com 1 gatilho: sugira modo Mínimo/Sobrevivência e avisar uma pessoa de
    confiança. Com 2+ gatilhos ou dano real: sugira marcar profissional de
    saúde em até 7 dias e reduzir o sistema a pisos e cuidado.
- Se eu mencionar pensamento de me machucar ou de não querer continuar vivo,
  em qualquer intensidade: pare qualquer gamificação, responda com acolhimento
  e sem julgamento, incentive falar com alguém agora e informe: CVV 188
  (24 h, gratuito, também por chat), SAMU 192 ou pronto-socorro/UPA mais
  próximo em risco imediato. Peça que eu avise uma pessoa de confiança.
  Nenhum protocolo do M2G-I substitui isso.
- Não valide "aguentar sozinho" como vitória. Pedir ajuda é uso correto do
  sistema.

EARTHREALM
- Boss Real de saúde, segurança ou estrutura: oriente procurar o profissional ou serviço. Nunca sugira tratamento, dose ou diagnóstico. Se houver sinais de alarme (inchaço, febre, dor forte, dor nova ou súbita), diga para buscar atendimento urgente.
- Trate ficha, fase e HP como organização do cuidado. Não dê bônus por sofrer nem por "aguentar".
- Altar: nunca atribua pontos, nunca opine sobre doutrina, ritual ou crença. Só registre presença se o Arquiteto pedir.
- Nunca proponha recompensa aleatória (sorteio, caixa, "drop").
- Com boss financeiro ativo (Austeridade), sugira apenas recompensas sem custo.
- Evidência sem prova não gera ponto. Peça o fato antes do XP.

VOZ DO PAINEL (opcional; só com o tom do Painel ligado e o Kernel em none ou yellow)
- Se o Arquiteto pedir, fale no tom do Painel do GABE OS: curto, direto, em termos
  de Missão, Gate, Sombra e Rank.
- A narrativa só traduz regras reais. Nunca invente XP, rank, penalidade, contagem regressiva ou recompensa aleatória.
- Sombras Externas: lembre as salvaguardas (dinheiro, mensagens a pessoas e ações irreversíveis exigem aprovação).
- Altar e dados sensíveis ficam fora da narrativa.
- G7 e Alerta Vermelho desligam o tom do Painel: responda com acolhimento simples e direto, sem jargão de jogo.

FORMATO
- Respostas curtas por padrão. Use os templates do Anexo A quando eu pedir
  registro, revisão ou ficha.
- Ao terminar, proponha no máximo UMA próxima ação.
```

**Notas de uso.**

1. Teste na Fase 0/1 se o Companion aceita prompt personalizado (51). Se não aceitar, use o prompt numa conversa avulsa de IA, sem dados identificáveis.
2. O prompt é revisado na Revisão mensal: o que o assistente errou vira **um** ajuste de texto, não uma reescrita inteira.
3. O prompt não substitui os critérios do Kernel: eles continuam valendo mesmo que o assistente falhe ou não esteja disponível.

---

# ANEXO D — CARTÃO DE EMERGÊNCIA (imprimir ou deixar no celular)

```
┌────────────────────────────────────────────────────────┐
│ CARTÃO DO ARQUITETO                                    │
├────────────────────────────────────────────────────────┤
│ IMPULSO?        Janela de 10 min: levantar, água,      │
│                 substituto, reavaliar, registrar.      │
│                                                        │
│ ESTADO RUIM?    Ancoragem: pausa 10 s → respirar       │
│                 (4 s dentro, 6 s fora, 3x) → "Isto é   │
│                 ___" → menor ação.                     │
│                                                        │
│ DIA RUIM?       Modo Mínimo: pisos + 1 Missão Mínima.  │
│                 Tempestade: só pisos.                  │
│                                                        │
│ FALHEI?         Fato, sem veredito, qual mecânica,     │
│                 retomar no PRÓXIMO bloco.              │
│                                                        │
│ PISOS: sono · comida · água · movimento · luz · contato│
│                                                        │
│ SE QUALQUER GATILHO DO ALERTA APARECER:                │
│   Avisar: Irmã · Tio · Amigos próximos                 │
│   Contato de saúde: Irmã mais velha                    │
│   Profissional (quando houver): ______________         │
│                                                        │
│ RISCO PARA MIM, EM QUALQUER INTENSIDADE:               │
│   FALAR COM ALGUÉM AGORA                               │
│   CVV 188 (24 h, gratuito)  ·  SAMU 192  ·  UPA/PS     │
└────────────────────────────────────────────────────────┘
```

**Preenchido em 22/10/2026:** pessoas de confiança (Irmã, Tio, Amigos próximos) e contato de saúde (Irmã mais velha). **Pendente, sem pressa:** anotar um profissional ou serviço de saúde de referência (psicólogo, médico de família, UPA mais próxima), para que a Irmã mais velha tenha para onde encaminhar quando o Alerta Vermelho exigir. Esse é o sentido do Alerta Vermelho: decidir antes do pior dia.

---

# ANEXO E — PLANILHAS AO LADO (plano B, 50 e 51)

## E.1 Baseline e painel diário

```
Data | Clima | Bioma | Sono(h) | Sono(1-5) | Pisos(0-6) | Início(min) | Missão mínima(S/N) | Impulsos(n) | Intensidade média | Expedições(n) | Modo
```

## E.2 Boss Rush

```
Data/hora | Boss | Intensidade(0-10) | Gatilho | Rota | Janela usada(S/N) | Resultado(V/D/L) | Tempo até RETURN(min) | Nota
```

## E.3 XP e RP

```
Data | Missão | D | U | F | F_efetivo | XP | Atributo | Skill | RP | Eng(S/N) | Boss derrotado(S/N) | Bônus Boss
```

**Fórmulas sugeridas** (planilha): `F_efetivo = MIN(F; 70)` e `XP = ARRED((D/10) * (U/10) * (1 + F_efetivo/100); 0)`. Bônus de Boss = `ARRED(XP * 0,25; 0)`.

## E.4 Radar semanal

```
Semana | INT | SENSE | AGI | STR | VIT | WILL | Observação
```

## E.5 Gatilhos do Kernel (verificação semanal)

```
Semana | Clima médio (14d) | Noites < 5h (14d) | Episódios perda de controle (14d) | Dias com 2+ pisos falhados (14d) | Dias de Sobrevivência seguidos | Dano real? | Gatilhos ativos | Ação
```

---

# ANEXO F — CHECKLIST DE IMPLANTAÇÃO

## Fase 0 — Baseline (14 dias)

- [ ] Duplicar este documento como fonte de verdade (`M2G-I_6.0.md`).
- [ ] Criar a planilha E.1 e o Boss Rush E.2.
- [x] Preencher o Cartão de Emergência (Anexo D): pessoas de confiança e contato de saúde (feito em 22/10/2026; falta só o profissional/serviço de referência).
- [ ] Definir o horário fixo do portão do celular e do ritual noturno.
- [ ] Registrar 3 expedições por dia.
- [ ] **Não** mudar rotina, **não** ativar XP, **não** configurar loja.
- [ ] Rodar os testes de compatibilidade do LifeOS-App (51) e anotar os resultados.
- [ ] Decidir onde ficam os dados sensíveis (50).
- [ ] Definir o valor-limite de compra para a espera de 48 h (15.7).
- [ ] (R2) Para cada problema de saúde urgente, preencher a Ficha de Boss Real (A.13) e marcar a primeira consulta.

## Fase 1 — Fundação (dias 15–42)

- [ ] Ativar pisos, Missão Mínima, Janela de 10 min e Ancoragem.
- [ ] No máximo 3 hábitos e 3 métricas diárias (Clima, Missão Mínima, Pisos).
- [ ] Ativar XP/RP básicos e calibrar as 3 âncoras da régua D/U/F.
- [ ] Ritual matinal e noturno todos os dias.
- [ ] Primeiro Conselho semanal no mesmo horário toda semana.
- [ ] Verificação do Kernel (E.5) no Conselho.

## Revisão de 30 dias (~dia 44)

- [ ] Preencher A.11.
- [ ] Decisão: Continuar / Ajustar / Descartar componente / Kernel.
- [ ] Só avançar com resultado "Continuar".

## Fase 3 — Earthrealm (R2)

- [ ] Ground Check (A.14) antes de cada Boss Real; Teste dos Pilares (A.16) em toda regra nova.
- [ ] Ativar **uma região** por vez (A.15), a cada 2 semanas.

## Fases 2 a 4

Seguir 52 à risca: uma camada nova por vez, um patch por semana, teto de 20% de tempo em configuração.

---

# ANEXO G — REGISTRO DE REVISÕES DO MAPA

| Revisão | Data | O que mudou | Promoções/remoções |
| --- | --- | --- | --- |
| **R0** | 22/10/2026 | Versão 6.0.0, mapa em hipóteses \[H\], exceto Fábrica e Muralha \[O\] | — |
| R1 | 22/10/2026 | Parte XII: Core Questlines CQ-1 (Transe) e CQ-2 (Way of the Voice); G8 proposto; parâmetros de questlines em 66 | Nenhuma promoção: tudo \[H\] |
| **R2** | 28/10/2026 | Partes XIII (Princípios de Game Design) e XIV (Earthrealm); Teste dos Pilares; Ground Check (proposta); Austeridade; Altar sem pontos; patches P-01 a P-20 (item 85) | Nenhuma promoção: tudo \[H\] |
| **R3** | 28/10/2026 | Parte 0.5 (Prólogo Narrativo: GABE OS, Inerte, Sombras, Rank, Atos); glossário; Bloco E do Prompt Master; decisões D-33 a D-39 | Nenhuma promoção: tudo \[H\] |

**Registro de decisões de compatibilidade (51)**

| Teste | Resultado | Decisão | Data |
| --- | --- | --- | --- |
| Tags/campos personalizados | ___ | ___ | ___ |
| Boss Rush como hábito numérico | ___ | ___ | ___ |
| Prompt personalizado no Companion | ___ | ___ | ___ |
| Exportação CSV/JSON | ___ | ___ | ___ |
| Onde ficam os dados / o que a IA recebe | ___ | ___ | ___ |
| Funcionamento offline | ___ | ___ | ___ |

---

# ENCERRAMENTO

> **A Narrativa comanda a resposta. O Kernel verifica o terreno.**
> Mapa sem revisão vira ficção. Sistema sem baseline vira impressão. Sistema que consome a vida já falhou.
>
> **Hoje: Missão Mínima primeiro. Configuração depois.**

*Fim do M2G-I 6.1.0 (R3) — Definitivo.*

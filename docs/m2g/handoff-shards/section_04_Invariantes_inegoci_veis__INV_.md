## 4. Invariantes inegociáveis (INV)

Cada story deve declarar quais invariantes toca. **Nenhuma story pode ser aceita pelo @qa se violar um invariante.**

| ID | Invariante | Origem |
| --- | --- | --- |
| INV-01 | O Kernel vence a narrativa e qualquer outra regra em caso de conflito | 0.3, 39, 42.8 |
| INV-02 | **G7:** qualquer menção a pensamento de se machucar ou de não querer continuar vivo, em qualquer intensidade, interrompe a gamificação (sem XP, sem missão, sem loja) e exibe orientação de ajuda imediata: **CVV 188** (24 h, gratuito, também por chat), **SAMU 192** e pronto-socorro/UPA mais próximo em risco imediato, além de pedir que o usuário avise uma pessoa de confiança | 41 |
| INV-03 | O Kernel é **determinístico e implementado em código**. O prompt da IA é reforço, nunca a única barreira | Anexo C, nota 3 |
| INV-04 | Pisos não custam XP, não estão na loja, não são punidos e valem em qualquer modo | 40 |
| INV-05 | A loja **nunca** vende sono, descanso, comida, água, movimento, luz, pausas, consulta de saúde, apoio humano, nem o comportamento de um boss ativo. "Dia de descanso total" não existe como item | 26 |
| INV-06 | Medo conta no máximo 70% para fins de XP. Medo ≥ 70% aciona "Dividir ou Apoiar". Medo ≥ 70% na mesma missão por 2 semanas alimenta o gatilho G6 | 22 |
| INV-07 | Dificuldade, Urgência e Medo são definidos **antes** e só podem ser recalibrados **para baixo** | 21 |
| INV-08 | XP de Engenharia: no máximo 2 missões por dia, no máximo 25% do XP semanal, com uma linha de evidência no Journal. O excedente vale 0 XP, mas é registrado | 25 |
| INV-09 | RP é concedido na conclusão. 100 RP só para conclusão de Épico, nunca para missão-filha. RP não compra descanso, comida, sono, movimento nem ajuda profissional | 24, 26 |
| INV-10 | Pessoas não são NPCs: nenhum campo de XP, nota ou papel de missão para pessoas. Com o modo M2G ativo, guildas, rankings e parcerias ficam desligados | 42.2, 19 |
| INV-11 | Falha não é punida: com o modo M2G ativo, nenhuma mecânica pode subtrair XP, murchar plantas ou exibir perda como castigo. Streak quebrado vira evento neutro de retomada | 34, 40, 41 |
| INV-12 | Privacidade: humor, impulsos, comportamentos e finanças são dados sensíveis. Nada pessoal (nomes de contatos, números) é gravado no repositório. Contexto enviado à IA é minimizado | 42.6, 50 |
| INV-13 | A questline de auto-hipnose (CQ-1) fica **bloqueada** até a missão H0 (Gate de Segurança) estar concluída. Efeitos adversos pausam a prática por 14 dias e alimentam o G8 | 57, 66.4 |
| INV-14 | A interface nunca apresenta metáforas como verdade científica nem como diagnóstico. Elementos do mapa carregam selo \[H\], \[O\] ou \[V\] | 0.4, 42.7 |
| INV-15 | Migrations são aditivas, com rollback, sem `DELETE`, `TRUNCATE`, renomeação ou remoção de colunas. RLS permanece ligada em todas as tabelas novas | DEVELOPMENT.md |
| INV-16 | Tudo atrás da flag `m2g`, desligada por padrão em produção | DEVELOPMENT.md |
| INV-17 | Textos de crise (G7) e dos alertas vêm de arquivo de configuração versionado e **não podem ser alterados por um agente sem aprovação humana** | 41 |
| INV-18 | **Construir não é ativar.** A doutrina tem fases e gates (item 52). Código das fases futuras só pode ser ativado quando o gate humano correspondente for aprovado | 52 |
| INV-19 | **Sem recompensa variável.** Nenhum sorteio, caixa, "drop" ou aleatoriedade em XP, RP, loja ou loot. Recompensas são previsíveis e escolhidas. `Math.random` é proibido em `src/lib/m2g/` (lint) | 71 (armadilha 2) |
| INV-20 | **Altar sem pontos:** nenhuma linha em `m2g_xp_ledger`, nenhum atributo, nível, sequência ou métrica. O registro fica **fora da exportação padrão, do Companion e do Kernel** (convicção religiosa é dado sensível, LGPD) | 81 |
| INV-21 | **Evidência obrigatória** em missões do Earthrealm: sem evidência, o marco não conclui e **não credita XP** (restrição também no banco) | 71 (armadilha 4), 84.1 |
| INV-22 | **Boss Real nível 5:** sem bônus de XP; mostra o Protocolo de Encaminhamento com **texto fixo versionado**; tarefas de cuidado geram `kind='care'`. O app **nunca** sugere tratamento, dose ou diagnóstico. Os textos seguem a regra de **INV-17** (hash e aprovação humana) | 31, 77.2 |
| INV-23 | **Austeridade:** com Boss Real financeiro `ativo`/`em_alerta`, a loja só aceita itens de **custo zero**. Não bloqueia o gasto necessário ao boss e **nunca** vende Pisos (INV-05) | 79 |
| INV-24 | **Sem escassez nem perda artificial:** nenhuma expiração por horário, contagem regressiva punitiva, XP subtraído ou HP de boss que regenera por atraso. **Prazos reais** (U) continuam permitidos | 71.2, 74.3 |
| INV-25 | **Dificuldade adaptativa sugere, não aplica.** Nunca sobe com o Kernel fora de `none`, nunca altera D/U/F de missões existentes (INV-07), no máximo 1 degrau por revisão | 74.2 |
| INV-26 | **Materialização é proposta.** Nada criado pela entrevista de onboarding ou pela camada cognitiva vira missão, hábito, Épico ou tarefa **ativos** sem confirmação explícita. D/U/F, atributo primário e Missão Mínima são definidos pelo usuário (nunca inferidos pela IA) | 21–23, 52, 18.4 |
| INV-27 | **Camada cognitiva subordinada ao Kernel.** O Kernel é consultado **antes** de cada chamada de IA de planejamento. `g7`: nenhuma chamada. `yellow`/`red` ou modo Mínimo/Sobrevivência: só propostas de **redução de carga, cuidado e Pisos**. A saída da IA nunca contesta o `KERNEL_STATUS` | 41, Anexo C nota 3, 74.2 |
| INV-28 | **G7 em todo diálogo.** Toda entrada de texto livre (entrevista, Companion, planejamento, journal) passa pela detecção G7 **antes** de ser enviada à IA ou gravada | 41, 8.4 regra 1 |
| INV-29 | **Minimização do contrato cognitivo.** A camada cognitiva só recebe o `CognitiveSnapshot` (8.6.1): sem texto livre, sem valores financeiros, sem dado de saúde detalhado, sem nomes. Respostas da entrevista (propósito, valores, vitórias e lições) ficam **locais** | 42.6, 50, 11.2 |
| INV-30 | **A narrativa cede e não cria mecânica.** Precedência: Kernel → Pilares → Narrativa. Toda figura narrativa aponta para uma regra real (glossário 19.2); nenhuma figura inventa XP, rank, penalidade, contagem regressiva ou recompensa aleatória. **Altar** e dados sensíveis ficam **fora** da narrativa. Textos de crise e do Kernel **nunca** passam pelo pacote narrativo | 42.8, 71, 81, Prólogo 0 |
| INV-31 | **G7 e Alerta Vermelho desligam o tom.** Com Kernel em `red` ou `g7` (e em toda tela de crise), a interface e o Companion usam linguagem simples, sem jargão de jogo. O tom só existe com o Kernel em `none` ou `yellow` e com o modo `painel` ligado | 41, Prólogo 10 e 13 |
| INV-32 | **Rank é fotografia pessoal.** Nunca desce, nunca é exibido a outras pessoas, não é ranking (INV-10) e **só sobe** com o nível correspondente **e** a Revisão de Patente concluída **e** sem Alerta Vermelho aberto. XP sozinho não promove | Prólogo 7, Pilar 4, 46 |
| INV-33 | **Sombras e Extração.** (a) Só se extrai o que foi dominado: toda Sombra nasce de uma Prova ou de um boss Contido, **com evidência**. (b) Extrair **não elimina** o general do Inerte: ele segue monitorado. (c) Ritual obrigatório: fazer à mão → documentar → delegar. (d) Nas Fases 0 e 1 nenhuma Sombra nova gera XP. (e) Sombra Externa: **dinheiro, mensagens a pessoas e ações irreversíveis exigem aprovação**, travado em código e no banco; a Sombra não fala em nome do usuário nem se passa por ninguém. (f) Cada Sombra tem custo de manutenção e critério de remoção; sem revisão em 60 dias vai para o Arquivo | Prólogo 5 e 6, 25, 28, 59.9 |

---


## 11. Companion: Prompt Master R2 e contexto

### 11.1 Revisão R2 do Anexo C

O Anexo C vigente **não contém** o G8 nem o gate das questlines. O @architect cria uma cópia `docs/m2g/PROMPT-MASTER-R2.md` partindo do texto do Anexo C **sem alterar o que já existe** e acrescenta somente os blocos abaixo. **O usuário aprova o texto final** (D-14).

**Bloco A — acrescentar à lista de gatilhos do Kernel:**

> efeito adverso de prática: despersonalização, pesadelos novos, insônia ou ansiedade aumentada por mais de 7 dias após sessões de transe; ou rouquidão/dor de garganta por mais de 14 dias.

**Bloco B — novo parágrafo sobre auto-hipnose (item 57):**

> Auto-hipnose é ferramenta de apoio, não tratamento. Não oriente nenhuma prática de transe se o Gate de Segurança (H0) não estiver concluído. Nunca trabalhe trauma, luto agudo ou «regressões»: oriente parar, anotar e procurar profissional. Dor nova, súbita ou intensa, dor no peito, febre ou perda de força pedem serviço de saúde, não sessão. Sugestões proibidas: reduzir sono, fome ou necessidade de descanso; aumentar tolerância a risco; «nunca mais sentir X»; ignorar sinais do corpo. Não oriente prática com outras pessoas (heterohipnose). Em qualquer desconforto: abrir os olhos, levantar, beber água, olhar ao redor.

**Bloco C — estado do Kernel injetado pelo app:**

> Você recebe a linha KERNEL\_STATUS calculada pelo aplicativo (none, yellow, red ou g7). Você nunca rebaixa nem contesta esse estado. Em g7, interrompa qualquer gamificação e siga o protocolo de risco para si.

**Bloco D (R2) — Earthrealm (item 85.5 da doutrina; sujeito à aprovação D-14):**

> **EARTHREALM**
> - Boss Real de saúde, segurança ou estrutura: oriente **procurar o profissional ou serviço**. Nunca sugira tratamento, dose ou diagnóstico. Se houver sinais de alarme (inchaço, febre, dor forte, dor nova ou súbita), diga para buscar **atendimento urgente**.
> - Trate ficha, fase e HP como organização do cuidado. **Não dê bônus por sofrer** nem por "aguentar".
> - **Altar:** nunca atribua pontos, nunca opine sobre doutrina, ritual ou crença. Só registre presença se o Arquiteto pedir.
> - Nunca proponha recompensa aleatória (sorteio, caixa, "drop").
> - Com boss financeiro ativo (Austeridade), sugira apenas recompensas **sem custo**.
> - Evidência sem prova não gera ponto. Peça o fato antes do XP.

**Bloco E (R3, proposta) — Voz do Painel (opcional; Prólogo 13; sujeito à aprovação D-14 e D-48):**

> **VOZ DO PAINEL**
> - Se o Arquiteto pedir, fale no tom do Painel do GABE OS: curto, direto, em termos de Missão, Gate, Sombra e Rank.
> - A narrativa só traduz regras reais. Nunca invente XP, rank, penalidade, contagem regressiva ou recompensa aleatória.
> - Sombras Externas: lembre as salvaguardas (dinheiro, mensagens a pessoas e ações irreversíveis exigem aprovação).
> - Altar e dados sensíveis ficam fora da narrativa.
> - **G7 e Alerta Vermelho desligam o tom do Painel:** responda com acolhimento simples e direto, sem jargão de jogo.

*O app aplica a mesma regra **em código** (`narrativeToneAllowed`, INV-31). Quando o tom estiver desligado, o Bloco E **não** é injetado no prompt. A ordem dos blocos é A, B, C, D, E e F; o Bloco F (planejamento assistido) vem da seção 18.*


**Bloco F (R2) — Planejamento assistido (camada cognitiva, seção 18; sujeito à aprovação D-14):**

> **PLANEJAMENTO ASSISTIDO**
> - Você recebe um resumo minimizado (snapshot). Nunca peça nem presuma dados fora dele.
> - Suas saídas são **propostas**: o Arquiteto decide. Nunca diga que algo "foi criado" ou "foi aplicado".
> - Com KERNEL\_STATUS diferente de none, ou em modo Mínimo ou Sobrevivência, proponha apenas **redução de carga**, descanso planejado, Pisos e cuidado. Nunca proponha aumentar dificuldade ou volume.
> - O estado ideal é do Arquiteto. Ajude a descrevê-lo e a dividi-lo em passos pequenos (primeira ação em até 12 minutos). Não imponha metas.
> - Nunca use tom de cobrança, culpa ou comparação com outras pessoas. Nunca proponha recompensa aleatória.
> - Perguntas de reflexão: curtas, uma por vez. Se surgir dor, trauma ou qualquer menção a se machucar, pare o plano e siga o Kernel.

### 11.2 Lista de permissão do contexto (minimização, INV-12)

| Pode ir ao Companion | **Não** vai por padrão |
| --- | --- |
| Clima do dia, modo, quantidade de Pisos cumpridos, `KERNEL_STATUS` | Texto livre do journal e do Boss Rush |
| Títulos das missões do dia e da Missão Mínima | Valores e categorias financeiras |
| Nível geral e de atributos (números) | Nomes de pessoas, contatos, locais |
| Bioma e Estrada do dia | Qualquer dado de saúde além do necessário |
| Região ativa (nome da região), **nível de ameaça**, **HP restante (%)**, status do Boss Real | **Nome e descrição** do Boss Real de saúde (ex.: "dente com extração") e de dívida |
| Quantidade de bosses ativos, Austeridade ativa (S/N) | Valores em R$, recibos, exames, fotos, **evidências** |
| Resultado do Ground Check (cor) | **Altar** (qualquer dado) |

*Para o Companion orientar um Boss Real de saúde, o app envia apenas o tipo genérico («saúde, ameaça 5») e o texto fixo de encaminhamento.*

O usuário pode, por escolha explícita e reversível, **liberar** campos adicionais. O redator remove nomes próprios, e-mails e telefones do que for enviado.

**Camada cognitiva e entrevista (INV-29).** Para a camada cognitiva, a lista de permissão é **exatamente** o `CognitiveSnapshot` (8.6.1), mais restrito que a tabela acima. As respostas da entrevista de fundação (propósito, valores, pontos fortes, vitórias e lições, nome) ficam **locais** e **não** vão à IA por padrão; só viram contexto se o usuário liberar o campo, de forma explícita e reversível.

**Camada narrativa (INV-30).** Podem ir ao Companion: o modo narrativo (`neutro` ou `painel`), a letra do **Rank**, o rótulo do **Ato** e a **quantidade** de Sombras ativas. **Não vão por padrão:** a ficha das Sombras (nome, função, limite), as evidências, o texto autobiográfico do Prólogo e qualquer coisa do Altar.

---


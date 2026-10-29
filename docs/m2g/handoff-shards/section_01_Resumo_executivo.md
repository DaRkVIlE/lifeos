## 1. Resumo executivo

### 1.1 Objetivo

Implementar no fork do LifeOS os mecanismos **operacionais** do M2G-I 6.1: motor de missões e XP/RP, atributos e skills, Pisos e modos, Kernel de Realidade (alertas), telemetria, Companion de IA com o Prompt Master e, em fases posteriores, Cidadela, Loja e Core Questlines. A **camada narrativa** (Arquiteto, Cidade, bosses, Lei Suprema) entra como conteúdo e configuração, nunca como lógica que decida segurança. Opcionalmente, e só depois do \[GATE-H2\], uma **camada cognitiva** (revisão semanal assistida, lacuna entre estado atual e ideal, apoio à decisão) que apenas **propõe**, nunca aplica (seção 18).

### 1.2 Fora de escopo

- Alterar, reescrever ou "melhorar" a doutrina. Ela é fonte de verdade e só o usuário a edita.
- Diagnóstico, aconselhamento clínico, orientação de medicação ou qualquer conteúdo que pareça tratamento.
- Funcionalidades sociais (guildas, rankings, parcerias) quando o modo M2G estiver ativo.
- Heterohipnose (prática com outras pessoas), proibida pelo Gate de Segurança (item 57.9).
- Copiar código, prompts ou textos do repositório `danielmiessler/LifeOS` ou das entrevistas nativas do LifeOS para o produto. Esses materiais são **referência de padrão** a analisar (E0.9), com licença a registrar (18.7); o que entrar no produto é reescrito e passa pelos invariantes.
- Criar, a partir da entrevista ou da IA, qualquer missão, hábito, Épico ou tarefa **ativos** sem confirmação explícita do usuário (INV-26).
- Reescrever o Prólogo, os nomes dos generais ou o texto autobiográfico: são conteúdo do usuário (\[H\]). O handoff só os transforma em **dado** e em regras de exibição.
- Executar, orquestrar ou integrar agentes de IA como **Sombras Externas**. O app guarda apenas a **ficha** e as salvaguardas (D-51).
- Criar nova métrica a partir da narrativa (por exemplo, uma barra numérica de «Sincronização»). Sincronização é leitura de Nível, selos e Revisões já existentes.
- Publicar, fazer deploy em produção ou alterar `app.runlifeos.com`. Este trabalho é no **fork do usuário**.

### 1.3 Critérios de sucesso

| # | Critério | Como verificar |
| --- | --- | --- |
| S1 | XP, RP, níveis e preços reproduzem exatamente os vetores de teste (seção 9) | Suíte vitest verde |
| S2 | O Kernel (G1–G8) dispara de forma **determinística** nos limiares da doutrina, sem depender da IA | Testes de fronteira (seção 8.4) |
| S3 | Pisos, Clima, modos e painel diário funcionam, inclusive offline | Teste manual e e2e |
| S4 | O Companion recebe o Prompt Master R2 (com G8 e gate de questlines) e contexto minimizado | Revisão do payload enviado |
| S5 | Dados exportáveis em CSV/Markdown e backup semanal lembrado | Teste de exportação |
| S6 | Com a flag `m2g` desligada, o LifeOS se comporta exatamente como antes | Regressão: build, lint, testes e smoke |
| S7 | Nenhuma violação dos invariantes da seção 4 | Checklist de QA por story |
| S8 | **Boss Real:** HP, ameaça, bônus, Ground Check e Austeridade reproduzem os vetores 9.7–9.10 | vitest verde |
| S9 | **Altar** não gera XP, RP, métrica, exportação padrão nem payload de IA | Testes de integração e snapshot |
| S10 | Nenhuma recompensa aleatória e nenhuma expiração por horário na interface M2G | Revisão de código e busca (E0.2) |
| S11 | **Nada se materializa sozinho:** entrevista e camada cognitiva só geram propostas pendentes; D/U/F, atributo e Missão Mínima são definidos pelo usuário | Testes 9.13 e revisão de fluxo (INV-26) |
| S12 | O payload enviado à IA pela camada cognitiva contém **apenas** campos do `CognitiveSnapshot`; com Kernel fora de `none` ou modo diferente de `normal`, nenhuma proposta de aumento sai | Snapshot do payload e testes de `gateProposals` (INV-27, INV-29) |
| S13 | **A narrativa é só pele:** alternar o modo narrativo (neutro ↔ painel) não muda nenhum número (XP, RP, nível, Kernel); com Kernel em `red` ou `g7` o tom some e os textos de crise são idênticos nos dois modos | Testes 9.14 e hash dos textos (INV-30, INV-31) |
| S14 | **Rank e Sombras:** o rank nunca desce e só sobe com a Revisão de Patente e sem Alerta Vermelho aberto; Sombras respeitam teto, evidência, ritual e aprovações travadas | Testes 9.14 (INV-32, INV-33) |

---


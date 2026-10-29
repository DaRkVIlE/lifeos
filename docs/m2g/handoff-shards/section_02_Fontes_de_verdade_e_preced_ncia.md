## 2. Fontes de verdade e precedência

Quando duas fontes conflitarem, vale a ordem abaixo (1 vence 2, e assim por diante).

| Ordem | Fonte | Observação |
| --- | --- | --- |
| 1 | **Kernel de Realidade** da doutrina (Parte VIII, itens 39–42, 57 e 66.4) | Vence a narrativa, a economia e qualquer conveniência de implementação |
| 2 | Economia e atributos da doutrina (Partes IV e V) | Fórmulas e limites são exatos |
| 3 | Demais partes da doutrina M2G-I 6.1 (inclui **Parte XIII — Princípios** como critério de desenho e **Parte XIV — Earthrealm**) | Fonte de verdade de conceitos e fases |
| 3,5 | **Prólogo Narrativo** (**Parte 0.5 da doutrina 6.1.0 R3**, 28/10/2026; seção 19) | Camada Narrativa. **Cede** ao Kernel e aos Pilares em qualquer conflito (42.8 e 0.5.1). Tudo \[H\]; **integrado** ao arquivo da doutrina (texto normativo reconstruído a partir deste handoff e do Atlas; se divergir do Prólogo original do usuário, vale o original) |
| 4 | Este handoff | Traduz a doutrina em backlog; **não a substitui** |
| 5 | `DEVELOPMENT.md` do LifeOS | Regras de processo, migrations e flags |
| 6 | README e docs do LifeOS | Podem estar defasados |
| 7 | **Handoff de onboarding e estratégia** (seção 18) e **Calibração do LifeOS-Harness** (seção 21) | Relatos secundários (o primeiro sobre o commit `3009bf6`; a segunda, leitura só do README); **só vira requisito depois de verificado em E0.9** e nunca vence um invariante |

**Arquivos de entrada.** O usuário fornece o arquivo da doutrina. Copie-o, **somente leitura**, para `docs/m2g/source/ARCHITECT_ENGINE_M2G-I_6_1_R3.md` e referencie itens por número (por exemplo, "item 23"). Se o arquivo estiver ausente, **pare e peça**.

**Arquivo de entrada adicional (v1.3).** Copie o handoff de estratégia, **somente leitura**, para `docs/m2g/source/HANDOFF_ONBOARDING_STRATEGY.md`. O arquivo recebido traz o mesmo texto **duplicado duas vezes**; não há conteúdo extra na segunda cópia. Se estiver ausente, **não pare**: a seção 18 resume o que importa, e o que depender do original fica como incógnita (U36 a U47).

**Arquivo de entrada adicional (v1.4; atualizado na v1.6).** A **Parte 0.5** (Prólogo normativo), o glossário (Anexo B), o Bloco E (Anexo C) e a linha R3 (Anexo G) **já estão** na doutrina 6.1.0 (R3): as edições N-01 a N-05 foram aplicadas em 28/10/2026. O **texto autobiográfico** do Prólogo (D-39, D-49) **não** faz parte da doutrina. Se o usuário o fornecer, copie-o, **somente leitura**, para `docs/m2g/source/GABE_OS_Prologo_Narrativo.md` (local, fora de repositório público). A doutrina continua editável só pelo usuário (1.2); a seção 19 traduz a Parte 0.5 em backlog.

**Divergências internas já identificadas na doutrina** (registrar, não corrigir sozinho):

1. **Arredondamento do XP.** O item 23 diz `round()` e o item 56.1 diz "para cima no 0,5". O perk P5 (7×5×1,5 = 52,5) só resulta em 53 com arredondamento half-up. Adotar half-up em aritmética inteira (seção 8.2) e levar a divergência ao usuário.
2. **Prompt Master defasado.** O Anexo C lista G1–G7, mas **não inclui o G8** (item 66.4) nem o gate das questlines (item 57). Criar a revisão **R2** do prompt (seção 11).
3. **Parâmetro em aberto.** O valor-limite de compra ("R$ \_\_\_", itens 15.7 e 51) está indefinido. A Loja não pode ser ativada sem ele (\[GATE-H\]).
4. **Bônus de Boss.** O item 23 diz "bônus de 25% do XP da missão" ao derrotar um boss. O item 31 diz bônus fixo por **nível de ameaça** (10/25/50/100/0). A R2 propõe: **Boss Real usa o item 31**; o item 23 fica para bosses internos (**D-30**). Até a decisão, **implementar a função `threatBonus` e não ativar `bossBonus` para Boss Real**.
5. **RP em atividades intrínsecas.** A Parte XII (56.1, 61.3, 64.3) concede RP por Provas e **100 RP por Ato**; a R2 (71.1) diz que atividades intrínsecas merecem "pouco ou nenhum RP". **Default provisório:** regra 71.1 (**D-23**). Implementar atrás de um parâmetro (`intrinsicRpMode: 'conservative' | 'part12'`).
6. **Prompt Master.** O Anexo C não cobre Earthrealm. O R2 do Prompt Master (seção 11) ganha o **Bloco D**.

---


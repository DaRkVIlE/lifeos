## 13. Definition of Done e portões de qualidade

**Por story (todas as condições):**

1. Critérios de aceite atendidos, com evidência (teste ou registro manual).
2. `npm run build`, lint, `tsc --noEmit` e `vitest run` verdes; nenhuma regressão em relação ao baseline de E0.3.
3. Cobertura ≥ 95% em `src/lib/m2g/` quando houver lógica nova.
4. Invariantes tocados declarados e verificados pelo @qa.
5. Migrations aditivas, com rollback testado e Migration Log atualizado.
6. Textos de crise e alertas inalterados, ou alteração aprovada por humano.
7. Sem dados pessoais, segredos ou contatos no repositório.
8. Commits no formato `feat:`, `fix:`, `schema:`, `docs:` do `DEVELOPMENT.md`.
9. PR com descrição objetiva, lista de arquivos e resultado dos testes.
10. Toda story com interface passa pela checklist de defeitos da live (seção 16.9).
11. **Teste dos 5 Pilares** (doutrina A.16) anexado ao PR, com resultado «Aceitar para teste».
12. Se a story toca recompensa ou loja: **nenhuma aleatoriedade** (INV-19) e Austeridade respeitada (INV-23).
13. Se toca Boss Real de saúde: **textos de encaminhamento inalterados** ou com aprovação humana (INV-22).
14. Se toca onboarding, Companion ou camada cognitiva: toda entrada de texto livre passa pela detecção G7 (INV-28), o payload contém só a lista de permissão (INV-29), nada se materializa sem confirmação (INV-26) e o Kernel é consultado antes da IA (INV-27).
15. Se toca narrativa, Rank ou Sombras: o pacote narrativo tem as mesmas chaves do neutro, **nenhum** texto de crise ou de Kernel passa por ele, o tom some com Kernel em `red` ou `g7` (INV-31), nenhum número novo aparece (INV-30), o rank nunca desce (INV-32) e as salvaguardas das Sombras valem em código **e** no banco (INV-33).

**Rollback de emergência:** desligar a flag `m2g`; se uma migration causar problema, aplicar o rollback correspondente e voltar ao último `develop` estável, conforme o `DEVELOPMENT.md`.

**Regra anti-configuração (item 54) aplicada ao desenvolvimento:** o objetivo é um sistema que o usuário **use**, não um sistema que o usuário **construa indefinidamente**. O @pm só libera uma story nova quando a anterior estiver aceita, e propõe «congelamento» (só executar o que já existe) se o trabalho de configuração ultrapassar o teto de 20% do tempo.

---


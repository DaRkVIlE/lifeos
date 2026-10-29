## 12. Matriz de agentes e autoridade

| Agente | Responsabilidade neste projeto |
| --- | --- |
| @analyst | Epic 0: reconhecimento, auditoria, inventário de incógnitas; **E0.9** (onboarding nativo e repositório conceitual) |
| @architect | ADRs (inclui ADR-11 a ADR-14), esquema de dados, decisão de dados/privacidade, desenho do Kernel, do Companion e das migrations do Earthrealm; **ADR-15 a ADR-17**, contrato de snapshot e propostas, decisão sobre reaproveitar ou não `SetupDialogue`; **ADR-18 a ADR-20** e as salvaguardas das Sombras no banco |
| @pm | Roadmap, relatórios de gate, escopo por fase |
| @po | Aceite de produto por story; guarda dos invariantes e dos gates humanos; **guarda do Teste dos 5 Pilares** em todo PR (E1.11); guarda de INV-26 (nada se materializa sozinho) na entrevista e no Epic 7; guarda de INV-30 (a narrativa cede e não cria mecânica) e do Teste dos 5 Pilares nos rótulos novos |
| @sm | Conversão do backlog em stories nativas; detalhamento dos Epics 2 a 5 e das stories E7.4 a E7.6 |
| @dev | Implementação, testes, migrations; **não** faz push |
| @qa | QA gate por story; verificação de invariantes (inclui INV-19 a INV-33); fluxo G7, Boss Real nível 5 e Altar exploratórios |
| @devops | Push, PR e integração, **se a constituição local mantiver essa exclusividade** (confirmar em E0.1) |

---


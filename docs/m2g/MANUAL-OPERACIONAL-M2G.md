# Manual Operacional M2G-I 6.1 (R3) no LifeOS

**Destinatário:** O Arquiteto (Dono do Produto)  
**Versão:** 1.0.0 (Compatível com Doutrina 6.1.0 R3 e Handoff v1.7)  
**Status do Sistema:** Fase 0 (D-60 Baseline Ativo)  
**Governança:** AIOX Framework (@analyst / @pm)  

---

## 1. Visão Geral e Princípios Fundamentais

O módulo **M2G-I 6.1 (R3)** no LifeOS é uma infraestrutura de suporte cognitivo e comportamental baseada no método M2G (Mind-to-Goal) e na doutrina do Arquiteto. Ele combina mecânicas de nivelamento progressivo com um **Kernel de Realidade determinístico** em código TypeScript puro, projetado para combater a inércia, a paralisia decisória e o esgotamento biológico sem expor dados pessoais ou criar fricções artificiais.

### Os Três Pilares Operacionais:
1. **Dignidade e Realidade:** A vida real sempre prevalece sobre a pontuação. Se um piso biológico for violado, não há recompensa de XP (INV-04 / INV-05).
2. **Minimização e Soberania:** O sistema funciona 100% offline. Dados pessoais, dívidas, dados de saúde e registros de oração nunca são enviados para LLMs externos nem persistidos em repositórios de código (INV-12, INV-20, INV-29).
3. **Respeito ao Tempo:** O ritual diário foi calibrado para durar **menos de 2 minutos** (Item 45).

---

## 2. Rituais Diários e Modos de Operação

### 2.1 O Ritual Diário de 2 Minutos (Check-in Matinal / Noturno)
O check-in diário foi sintetizado em um modal acessível pelo botão **"Registro Diário (2 min)"** na barra superior do módulo M2G (`/m2g`):

1. **Avaliação do Clima Subjetivo (1 a 10):**
   - `1 - 3 (Tempestuoso / Baixo)`: Aciona o Alerta Amarelo ou Vermelho preventivo do Kernel (G3/G4).
   - `4 - 6 (Nublado / Moderado)`: Sugere modo de Recuperação.
   - `7 - 8 (Estável / Produtivo)`: Operação normal padrão.
   - `9 - 10 (Radiante / Alto)`: Pico produtivo.

2. **Verificação dos 6 Pisos Inegociáveis (Fase 0 - D-60):**
   - **Sono:** Descanso restaurador adequado.
   - **Água:** Hidratação mínima necessária.
   - **Movimento:** Atividade física leve ou exercício estruturado.
   - **Leitura:** Estudo ou leitura contemplativa.
   - **Altar:** Tempo de devoção e alinhamento espiritual (sagrado e não pontuado).
   - **Sobriedade:** Autocontrole e moderação química / comportamental.

3. **Micro-Journaling Opcional:** Uma ou duas frases rápidas de alinhamento com a realidade.

### 2.2 Modos de Operação (Item 45 / Anexo D)
- **Normal:** Operação equilibrada; missões de complexidade regular liberadas.
- **Foco:** Imersão concentrada; redução de distrações visuais e bloqueio de multitarefas.
- **Recuperação:** Recomendado quando o Clima está baixo ou o sono foi insuficiente. Reduz metas e prioriza regeneração fisiológica.
- **Sobrevivência:** Modo ativado automaticamente sob crise ou Alerta Vermelho. Toda gamificação é pausada, o tom narrativo do painel é desativado e apenas o cumprimento dos pisos vitais é monitorado.

---

## 3. Criação e Calibração de Missões M2G

### 3.1 As Três Réguas (Escala de 10 a 100)
Cada tarefa criada com metadados M2G recebe três notas de 10 a 100 em passos de 10:
- **Dificuldade (D):** Complexidade cognitiva ou esforço técnico exigido.
- **Urgência (U):** Sensibilidade temporal e impacto imediato do adiamento.
- **Medo / Atrito Psicológico (F):** Nível de ansiedade, resistência emocional ou incerteza.

### 3.2 A Trava de Medo Alto (F $\ge$ 70 — INV-06)
Quando o Medo for avaliado em 70 ou mais, o sistema **bloqueia o salvamento direto** até que o Arquiteto selecione uma estratégia de enfrentamento:
- **Dividir:** Quebrar a missão em sub-missões menores e imediatas.
- **Pedir Apoio:** Delegar, solicitar auxílio ou envolver outra pessoa.

> ⚠️ **Invariante Matemático (INV-06):** Na fórmula de XP, o fator do Medo é limitado no cálculo a no máximo 70 ($f_{eff} = \min(F, 70)$), impedindo que o sistema incentive a procrastinação gerando recompensas inflacionadas pelo excesso de pânico.

### 3.3 Missão Mínima Inegociável (2 a 12 Minutos)
Toda missão exige a definição de uma **micro-ação de partida** realizável entre 2 e 12 minutos (ex.: *"5 min: abrir a IDE e planejar a arquitetura"*). Esta regra elimina a barreira de ativação e desarma a inércia do córtex pré-frontal.

### 3.4 Regra de Não-Recalibração Inflacionária (INV-07)
A calibração inicial de uma missão é conservadora. Após a conclusão, os valores de D, U e F só podem ser **reduzidos**, jamais aumentados, prevenindo viés retrospectivo de autoengano.

---

## 4. O Kernel de Realidade e Segurança Humana

O **Kernel de Realidade** avalia continuamente o estado do sistema através de 8 regras determinísticas (G1 a G8):

| Gatilho | Condição Detectada | Reação do Sistema |
| --- | --- | --- |
| **G1** | 3 ou mais dias consecutivos de Modo Sobrevivência | Transição forçada para Recuperação; notificação ao usuário |
| **G2** | Violação de Piso Biológico (sono ou água) em 2 dias consecutivos | Alerta Vermelho; zeramento de XP do dia (INV-04) |
| **G3** | Clima $\le 3$ por 2 dias seguidos | Alerta Amarelo de acolhimento |
| **G4** | Clima $\le 2$ em dia único | Alerta Amarelo de recomendação de pausa |
| **G5** | 7 dias seguidos de Modo Foco contínuo | Alerta Amarelo; recomendação de descanso neural |
| **G6** | Sequência ininterrupta excessiva de horas de tela | Alerta visual de descompressão |
| **G7** | Detecção de termos de crise pessoal/desespero ou botão de emergência | Interrupção imediata, modal de suporte humano digno, CVV 188 / SAMU 192 (INV-17) |
| **G8** | Acúmulo de tarefas atrasadas de alta urgência | Sugestão de triagem e redistribuição |

### Botão Permanente de Ajuda Imediata (INV-01 / INV-17)
Disponível no canto superior do painel M2G, aciona imediatamente o protocolo G7, silencia notificações do aplicativo e exibe canais de suporte humanitário e mensagem pré-formatada para um contato de confiança.

---

## 5. Soberania de Dados e Backups Semanais

### 5.1 Exportação em 1 Clique (JSON / CSV)
Na barra superior do M2G (`Backup M2G`) ou na aba **Settings > Data & Privacy > Scope: M2G Engine**, o Arquiteto pode exportar todo o estado do sistema:
- **`lifeos-m2g-backup-YYYY-MM-DD.json`**: Arquivo estruturado contendo metadados de schema (`1.0.0`), versão da doutrina (`6.1.0-R3`) e as 5 tabelas satélites.
- **`lifeos-m2g-backup-YYYY-MM-DD.csv`**: Formato tabular legível por planilhas eletrônicas.

### 5.2 Sanitização do Altar e Earthrealm (INV-12 / INV-20)
- Registros da região `altar` e anotações devocionais de micro-journal são automaticamente higienizados e expurgados do backup regular para preservar a intimidade e a confidencialidade do Arquiteto.
- Identificadores de usuário (`user_id`) são mascarados como `[REDACTED]`.

---

## 6. Navegação e Atalhos

- **Rota Principal:** `/m2g` (ícone da Bússola na barra lateral).
- **Atalhos Rápidos:**
  - `Registro Diário`: Abre o modal de verificação dos 6 pisos.
  - `Nova Missão M2G`: Abre o configurador de réguas D/U/F com preview em tempo real.
  - `Backup M2G`: Gera download imediato do snapshot de segurança offline.
  - `Ajuda Imediata`: Aciona a intervenção de repouso e suporte G7.

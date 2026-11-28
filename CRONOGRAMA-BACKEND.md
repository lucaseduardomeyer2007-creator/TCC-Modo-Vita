# Modo Vitta: Cronograma do Back-end e Banco de Dados

**Período:** 20/01/2027 a 12/02/2027
**Aulas:** segundas, quartas e sextas
**Tecnologias:** Angular (telas), Python + FastAPI (API) e MySQL (banco de dados)

---

## Sprint 1: Planejamento e base (20/01 a 22/01)

Preparar a estrutura do sistema antes de começar as funções.

| Aula | Atividade | O que será feito |
|---|---|---|
| Qua, 20/01 | Levantamento dos dados | Listar quais informações cada tela do aplicativo precisa guardar |
| Qua, 20/01 | Modelo do banco de dados | Definir as tabelas (usuários, famílias, tarefas, finanças...) e como elas se ligam |
| Qua, 20/01 | Lista de rotas da API | Definir quais caminhos a API terá para cada tela (ex.: criar tarefa, listar tarefas) |
| Sex, 22/01 | Criação do banco | Criar o banco e as tabelas no MySQL |
| Sex, 22/01 | Criação da API | Criar o projeto em Python com FastAPI e organizar as pastas |
| Sex, 22/01 | Conexão API e banco | Ligar a API ao MySQL e testar se consegue ler e gravar dados |

---

## Sprint 2: Usuários e família (25/01 a 29/01)

Permitir que as pessoas criem conta, entrem no aplicativo e montem sua família.

| Aula | Atividade | O que será feito |
|---|---|---|
| Seg, 25/01 | Cadastro de usuário (API) | Criar a rota que salva novos usuários no banco |
| Seg, 25/01 | Segurança da senha | Guardar a senha criptografada, nunca em texto puro |
| Seg, 25/01 | Tela de Cadastro | Ligar a tela de Cadastro do Angular à API |
| Qua, 27/01 | Login (API) | Conferir e-mail e senha e liberar o acesso com um token |
| Qua, 27/01 | Proteção das rotas | Bloquear o uso do sistema para quem não está logado |
| Qua, 27/01 | Tela de Login | Ligar a tela de Login do Angular à API |
| Qua, 27/01 | Perfil | Permitir ver e editar os próprios dados |
| Sex, 29/01 | Família (API) | Criar a família e definir quem é o responsável |
| Sex, 29/01 | Membros da família | Adicionar e remover membros |
| Sex, 29/01 | Tela de Família | Ligar a tela de Família e o seletor "Sua família" do menu à API |

---

## Sprint 3: Funções do dia a dia (01/02 a 05/02)

Fazer as principais funções do aplicativo salvarem dados de verdade.

| Aula | Atividade | O que será feito |
|---|---|---|
| Seg, 01/02 | Tarefas (API) | Criar, editar, concluir e excluir tarefas |
| Seg, 01/02 | Tela de Tarefas | Ligar a tela de Tarefas à API |
| Seg, 01/02 | Rotina (API) | Registrar as atividades do dia de cada membro, com horário |
| Seg, 01/02 | Tela de Rotina | Ligar a tela de Rotina à API |
| Qua, 03/02 | Calendário (API) | Salvar os compromissos da família, com data e hora |
| Qua, 03/02 | Tela de Calendário | Ligar a tela de Calendário à API |
| Qua, 03/02 | Financeiro (API) | Registrar receitas e despesas por categoria |
| Qua, 03/02 | Saldo do mês | Calcular quanto entrou, quanto saiu e quanto sobra no mês |
| Qua, 03/02 | Tela de Financeiro | Ligar a tela de Financeiro à API |
| Sex, 05/02 | Notificações (API) | Criar lembretes e avisos para a família |
| Sex, 05/02 | Leitura de notificações | Marcar avisos como lidos |
| Sex, 05/02 | Tela de Notificações | Ligar a tela de Notificações e o sininho do topo à API |
| Sex, 05/02 | Configurações | Salvar as preferências do usuário |
| Sex, 05/02 | Suporte / Contato | Salvar as mensagens enviadas pelo "Fale com a gente" |

---

## Sprint 4: Finalização (10/02 a 12/02)

Completar o sistema, testar tudo e preparar a entrega.

| Aula | Atividade | O que será feito |
|---|---|---|
| Qua, 10/02 | Home | Mostrar o resumo real do dia (tarefas, saldo, compromissos) |
| Qua, 10/02 | Relatórios | Juntar dados de tarefas, rotina e finanças em resumos |
| Qua, 10/02 | Segurança dos dados | Garantir que cada família só vê os próprios dados |
| Qua, 10/02 | Validações | Mostrar mensagens claras quando um campo estiver vazio ou errado |
| Qua, 10/02 | Testes | Testar todas as rotas da API e as telas |
| Sex, 12/02 | Correções finais | Corrigir os últimos erros encontrados nos testes |
| Sex, 12/02 | **Entrega final do TCC** | Apresentar o sistema completo funcionando |

---

> Segunda, 08/02: não haverá aula (Carnaval).

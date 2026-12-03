# Modo Vitta: novas telas (Família, Tarefas, Rotina, Calendário e Financeiro)

Este arquivo explica o que foi criado e o que foi alterado nesta etapa.

## Decisões combinadas

| Pergunta | Decisão |
|---|---|
| Dados das telas | **Só visual, vazio**: as telas começam sem dados, como a Home, até existir back-end. |
| Ritmo de entrega | **Todas de uma vez**: as 5 telas foram feitas juntas para revisão no final. |
| Nome da marca | **Modo Vitta** foi mantido (as imagens mostravam "vitta integra"). |
| Tecnologias | Só Angular: HTML, CSS (SCSS) e TypeScript. Nenhuma biblioteca nova foi instalada. |

## Como as telas funcionam sem back-end

Todas as telas seguem o mesmo padrão da Home:

1. No `.ts` de cada página, os dados ficam em `signal`s **vazios** (ex.: `membros = signal<Membro[]>([])`).
2. Cada `signal` tem uma `interface` que descreve o formato do dado (ex.: `Membro`, `Tarefa`, `Despesa`). Quando o back-end existir, basta preencher esses `signal`s com a resposta da API.
3. No `.html`, as listas usam `@for ... @empty`: enquanto não há dados, aparece uma mensagem amigável ("Ninguém na família ainda", "Nenhuma despesa registrada neste mês" etc.).
4. Os botões de ação **abrem um pop-up de sucesso** (veja a seção "Pop-ups de sucesso" abaixo). Nada é salvo de verdade.

O que **funciona** são só controles visuais, que não criam nem guardam dados:
- **Abas** (Todas/Pendentes/Concluídas, Minha família/Só minhas atividades, Visão geral/Transações/Metas) trocam o destaque.
- **Rotina**: as setas trocam a semana, o botão "Hoje" volta para a semana atual e dá para clicar num dia.
- **Calendário**: as setas trocam o mês, o botão "Hoje" volta ao mês atual e dá para clicar num dia.
- As datas são calculadas a partir da data de hoje, com o objeto `Date` do próprio navegador.

## Pop-ups de sucesso (simulação)

Pedido depois da primeira entrega: os botões de ação precisavam pelo menos abrir uma janela dizendo que funcionou.

- Foi reaproveitado o pop-up que já existia no Login e no Cadastro (`src/app/shared/popup-sucesso`). Nenhum componente novo foi criado.
- Cada página ganhou um `aviso = signal<Aviso | null>(null)` e um método `avisar('Título')`. Quando `aviso` tem valor, o pop-up aparece. O botão **OK** fecha o pop-up.
- A mensagem é sempre a mesma: *"Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto."*

| Tela | Botão / link | Título do pop-up |
|---|---|---|
| Família | Convidar pessoa | Convite enviado com sucesso! |
| Família | Enviar convite (formulário) | Convite enviado com sucesso! |
| Família | Editar permissões | Permissões atualizadas! |
| Família | Editar (Combinados da casa) | Combinados atualizados! |
| Família | Ver perfil e permissões (aparece quando houver membros) | Perfil aberto! |
| Tarefas | Nova tarefa | Tarefa criada com sucesso! |
| Rotina | Adicionar atividade | Atividade adicionada com sucesso! |
| Rotina | Configurar lembretes | Lembretes configurados! |
| Rotina | Gerenciar (Combinados que se repetem) | Combinados atualizados! |
| Calendário | Novo compromisso | Compromisso criado com sucesso! |
| Calendário | Ver detalhes | Detalhes do compromisso abertos! |
| Calendário | Configurar (faixa de aviso) | Calendário configurado! |
| Financeiro | Nova transação | Transação registrada com sucesso! |
| Financeiro | Editar orçamento | Orçamento atualizado! |

Na Rotina, os botões **Ver tarefas** e **Ver compromissos** passaram a navegar de verdade para `/tarefas` e `/calendario`.

Quando houver back-end, cada `avisar(...)` deve ser trocado pela chamada real (ex.: abrir o formulário e salvar na API) e só depois mostrar o pop-up.

## Arquivos criados

### Páginas (`src/app/pages/`)

Cada página tem 3 arquivos: `.ts` (dados e lógica), `.html` (estrutura) e `.scss` (estilo).

| Rota | Pasta | O que tem na tela |
|---|---|---|
| `/familia` | `familia/` | Cabeçalho + "Convidar pessoa"; cards dos membros; tabela "Permissões da família"; formulário "Convide alguém para o seu espaço"; "Combinados da casa"; card "Organização compartilhada". |
| `/tarefas` | `tarefas/` | Cabeçalho + "Nova tarefa"; 3 cards de resumo (Tarefas de hoje, Concluídas, Pendentes); abas com contagem; botões "Ver por pessoa" e "Hoje"; lista "Tarefas de hoje"; painel de detalhe da tarefa selecionada; "Distribuição de hoje". |
| `/rotina` | `rotina/` | Cabeçalho + "Adicionar atividade"; abas Minha família/Só minhas; faixa com os 7 dias da semana e navegação; colunas Manhã, Tarde e Noite; "Hoje, em números" (barra de progresso); "Prepare o amanhã"; "Lembretes do seu jeito"; "Combinados que se repetem". |
| `/calendario` | `calendario/` | Cabeçalho + "Novo compromisso"; calendário do mês (6 semanas, começando na segunda) com navegação; legenda de cores (Saúde, Escola, Casa, Família); agenda do dia selecionado; "Próximo compromisso"; faixa de aviso. |
| `/financeiro` | `financeiro/` | Cabeçalho + mês de referência + "Nova transação"; 4 cards de resumo (Receitas, Despesas, Saldo, Orçamento); abas; tabela "Despesas do mês"; gráfico de rosca "Para onde vai o dinheiro" (desenhado em SVG puro); "Planejamento do mês"; "Reserva da família"; "Próximos vencimentos". |

### Arquivos compartilhados (`src/app/shared/`)

| Arquivo | Para que serve |
|---|---|
| `_paginas.scss` | Estilos usados por várias páginas: cabeçalho da página, cards, cards de resumo, listas, tags, estados vazios, botões (`btn-verde`, `btn-contorno`, `btn-icone-pequeno`), abas, barra de progresso, campos de formulário e tabelas. Fica dentro de `.conteudo` e por isso não afeta Login e Cadastro. |
| `datas.ts` | Funções de data em TypeScript puro, usadas pela Rotina e pelo Calendário: nomes dos dias e meses, início da semana, somar dias, comparar dias, "5 de outubro de 2026". |

## Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/app/app.routes.ts` | Registradas as rotas `/familia`, `/financeiro`, `/rotina`, `/calendario` e `/tarefas`, dentro do `LayoutApp`. O título da aba do navegador também foi definido para cada uma (ex.: "Família \| Modo Vitta"). |
| `src/app/shared/layout-app/layout-app.ts` | Os itens Família, Financeiro, Rotina, Calendário e Tarefas do menu lateral agora têm rota e navegam. Foi criado `paginaAtual`, que acompanha a URL e mostra o nome da página na trilha do topo. O `Router` passou a ser obtido com `inject()`. |
| `src/app/shared/layout-app/layout-app.html` | A trilha do topo ("Seu espaço familiar / **Home**") mostrava sempre "Home". Agora mostra a página atual. |
| `src/app/shared/icone/icone.ts` | 18 ícones novos: `mais`, `enviar`, `editar`, `cadeado`, `repetir`, `check`, `chevron-esquerda`, `relogio`, `filtro`, `exportar`, `cofre`, `info`, `escudo`, `lua`, `nuvem-sol`, `grafico`, `tendencia-cima` e `tendencia-baixo`. |
| `src/styles.scss` | Importa o novo `_paginas.scss` (`@use './app/shared/paginas'`). |
| `src/app/shared/popup-sucesso/popup-sucesso.ts` | Agora exporta a interface `Aviso` (título + mensagem), usada pelas páginas. O visual do pop-up não mudou. |
| `README.md` | A lista de telas prontas foi atualizada. |

### Home (ajuste pedido depois)

| Arquivo | O que mudou |
|---|---|
| `src/app/pages/home/home.html` | Os botões e links da Home agora navegam: **Ver rotina de hoje** leva para `/rotina`, **Abrir calendário** para `/calendario`, e **Ver todas** e **Abrir tarefas** para `/tarefas`. Antes eles não faziam nada. |
| `src/app/pages/home/home.ts` | Importa o `RouterLink`, que é o que faz os links navegarem. |
| `src/app/pages/home/home.scss` | O botão "Ver rotina de hoje" agora é um link, então foi tirado o sublinhado dele. |

## O que ficou de fora (próximos passos)

- **Saúde, Notificações e Relatórios** continuam "Em breve" no menu.
- **Ações dos botões** (criar, editar, convidar, salvar): hoje só mostram o pop-up de sucesso. Os formulários e o salvamento de verdade vão depender do back-end.
- **Dados reais**: quando houver API, cada página deve buscar os dados e preencher os `signal`s que já existem. As `interface`s mostram o formato esperado.
- O **detalhe da tarefa** (Tarefas) e a **agenda do dia** (Calendário) já mostram o estado vazio. Depois vão exibir a tarefa ou o compromisso escolhido.

## Verificação

- `ng build` concluído **sem erros e sem avisos**. Os estilos de todas as páginas ficaram abaixo do limite de 8 kB por componente.
- As 5 telas foram abertas no navegador: elas carregam pelo menu, a trilha do topo mostra a página certa e o console não tem erros.
- Os pop-ups foram testados no navegador: "Convidar pessoa" e "Nova transação" abrem o pop-up, e o botão OK fecha.

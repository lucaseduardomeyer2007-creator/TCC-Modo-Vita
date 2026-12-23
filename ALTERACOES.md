# Modo Vitta: novas telas e campos obrigatórios no Login e no Cadastro

Este arquivo explica o que foi criado e o que foi alterado em cada etapa. A primeira parte trata das telas Família, Tarefas, Rotina, Calendário e Financeiro. A última seção trata dos campos obrigatórios no Login e no Cadastro.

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

---

## Etapa seguinte: campos obrigatórios no Login e no Cadastro

### 1. Atualização do projeto e execução

- Foi feito o `git pull` do GitHub. Entrou o commit `5ab261e` ("Telas de Família, Tarefas, Rotina, Calendário e Financeiro"), explicado nas seções acima.
- O `package.json` não mudou nesse commit, então não foi preciso rodar `npm install` de novo.
- O projeto foi iniciado com `npm start` (`ng serve`) e abriu em **http://localhost:4200**. A compilação terminou sem erros e o console do navegador não mostrou erros.

### 2. Campos obrigatórios

Antes, só o **e-mail** era obrigatório. Os outros campos podiam ficar vazios e o formulário era enviado mesmo assim.

Agora **todos os campos** do Login e do Cadastro são obrigatórios. Se algum estiver vazio ou inválido, o formulário não é enviado: o campo fica com a borda vermelha e uma mensagem aparece logo abaixo dele. Esse é o mesmo padrão que o e-mail já usava.

#### Login

| Campo | Regra | Mensagem de erro |
|---|---|---|
| E-mail | Obrigatório e em formato válido (já existia) | "Informe seu e-mail." / "Digite um e-mail válido (ex.: nome@email.com)." |
| Senha | **Obrigatória** (novo) | "Informe sua senha." |

No Login a senha só precisa estar preenchida. Não há regra de tamanho, porque quem entra usa uma senha que já foi criada.

#### Cadastro

| Campo | Regra | Mensagem de erro |
|---|---|---|
| Nome completo | **Obrigatório** (novo). Um nome só com espaços também é recusado. | "Informe seu nome." |
| E-mail | Obrigatório e em formato válido (já existia) | "Informe seu e-mail." / "Digite um e-mail válido (ex.: nome@email.com)." |
| Senha | **Obrigatória** (novo), com **no mínimo 8 caracteres, com letras e números** | "Crie uma senha." / "A senha precisa ter no mínimo 8 caracteres, com letras e números." |
| Termos de uso e Política de privacidade | **A caixinha precisa estar marcada** (novo) | "É preciso aceitar os Termos de uso e a Política de privacidade." |

A tela de Cadastro já mostrava a dica "Use no mínimo 8 caracteres, com letras e números.", mas não cobrava a regra. Agora ela é cobrada. A dica continua aparecendo e só é trocada pela mensagem de erro quando a senha não cumpre a regra.

### Como funciona

A validação usa só o que o Angular já oferece (`FormsModule`, formulários com `ngModel`). Nenhuma biblioteca nova foi instalada.

- `required` em cada campo torna o campo obrigatório. Na caixinha dos Termos, o `required` exige que ela esteja marcada.
- `pattern` define o formato aceito:
  - Nome: `.*\S.*` (precisa ter pelo menos um caractere que não seja espaço).
  - Senha do Cadastro: `^(?=.*[A-Za-z])(?=.*\d).{8,}$` (pelo menos uma letra, pelo menos um número, 8 caracteres ou mais).
- Cada campo ganhou uma referência (`#nomeCtrl`, `#senhaCtrl`, `#termosCtrl`). Ela é usada para pintar a borda de vermelho (classe `invalido`) e para mostrar a mensagem certa.
- As mensagens só aparecem **depois que a pessoa clica em Entrar / Criar a conta** (`form.submitted`). Assim a tela não começa cheia de erros.
- No `.ts`, o método `entrar()` / `criarConta()` já tinha a linha `if (form.invalid) return;`. Como agora todos os campos entram nessa validação, ela passou a bloquear qualquer campo faltando. Só o comentário dessa linha foi atualizado.

### Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/app/pages/login/login.html` | Campo Senha com `required`, borda vermelha e a mensagem "Informe sua senha." |
| `src/app/pages/login/login.ts` | Comentário da validação atualizado. |
| `src/app/pages/cadastro/cadastro.html` | Nome, Senha e Termos com `required`. A Senha também ganhou o `pattern` da regra de 8 caracteres com letras e números. Foram adicionadas as mensagens de erro de cada um, e a caixinha dos Termos foi colocada dentro de um `div.campo` para a mensagem aparecer embaixo dela. |
| `src/app/pages/cadastro/cadastro.ts` | Comentário da validação atualizado. |

Nenhum estilo novo foi criado. As classes `.invalido`, `.erro` e `.dica` já existiam em `src/app/shared/_auth-form.scss`.

### Verificação (feita no navegador)

- **Login vazio** → clicar em "Entrar": continua na página e mostra "Informe seu e-mail." e "Informe sua senha."
- **Cadastro vazio** → clicar em "Criar a conta": continua na página e mostra os 4 erros (nome, e-mail, senha e termos).
- **Cadastro com senha "abc"** → mostra o aviso da regra de senha.
- **Cadastro preenchido corretamente** (nome, e-mail válido, senha `senha1234` e termos marcados) → mostra o pop-up de sucesso e vai para a Home.

### O que ficou de fora

- A validação é só visual, no navegador. Quando houver back-end, ele também deve validar esses dados, porque a validação do navegador pode ser burlada.

---

## Etapa seguinte: modal "Convidar pessoa" (tela Família)

Antes, o botão **Convidar pessoa** só mostrava o pop-up de sucesso. Agora ele abre um modal com um formulário de convite.

O passo a passo completo de como o modal foi feito, para servir de modelo para os próximos, está em [PASSO-A-PASSO-MODAL.md](PASSO-A-PASSO-MODAL.md).

### Como funciona

- O modal é um componente próprio, em `src/app/pages/familia/modal-convite/`. Ele fica dentro da pasta `familia` porque só essa tela usa.
- A página Família guarda se o modal está aberto num `signal`: `mostrarConvite = signal(false)`. O botão faz `mostrarConvite.set(true)` e o HTML usa `@if (mostrarConvite())` para mostrar o modal.
- O modal **não decide nada sozinho**. Ele avisa a página por dois `output`s:
  - `fechar`: a pessoa clicou em Cancelar, no X, fora da caixa ou apertou **Esc**. A página fecha o modal.
  - `enviar`: o formulário é válido. O modal manda os dados (`Convite`: nome, e-mail, parentesco e papel), a página fecha o modal e mostra o pop-up "Convite enviado com sucesso!".
- Como o modal é criado e destruído pelo `@if`, os campos começam vazios toda vez que ele abre.

### Campos

| Campo | Regra | Mensagem de erro |
|---|---|---|
| Nome | Obrigatório (só espaços é recusado) | "Informe o nome da pessoa." |
| E-mail da pessoa | Obrigatório e em formato válido | "Informe o e-mail da pessoa." / "Digite um e-mail válido (ex.: nome@email.com)." |
| Parentesco | Obrigatório (Mãe, Pai, Filho(a), Cônjuge, Avô/Avó, Irmão(ã), Outro) | "Escolha o parentesco." |
| Permissão inicial | Membro (padrão) ou Administrador | — |

### Arquivos

| Arquivo | O que mudou |
|---|---|
| `src/app/pages/familia/modal-convite/modal-convite.ts` | **Novo.** Componente do modal: campos, interface `Convite`, outputs `fechar` e `enviar`, e a tecla Esc. |
| `src/app/pages/familia/modal-convite/modal-convite.html` | **Novo.** Fundo escuro, caixa, formulário com validação e botões Cancelar / Enviar convite. |
| `src/app/pages/familia/modal-convite/modal-convite.scss` | **Novo.** Visual do modal. Campos e botões reaproveitam `_paginas.scss`. |
| `src/app/pages/familia/familia.ts` | Importa o modal, cria o `mostrarConvite` e o método `convidar()`. |
| `src/app/pages/familia/familia.html` | O botão "Convidar pessoa" abre o modal, e o modal foi colocado no fim da página. |

O card "Convide alguém para o seu espaço", no meio da página, continua como estava (só mostra o pop-up).

### Verificação (feita no navegador)

- Enviar vazio mostra os 3 erros e o modal continua aberto.
- Enviar preenchido fecha o modal, mostra o pop-up de sucesso e registra o convite no console.
- Esc, clique fora e Cancelar fecham. Clique dentro da caixa não fecha.
- Ao abrir de novo, os campos estão vazios.

---

## Etapa seguinte: topo e barra de rolagem do menu em verde

Pedido: deixar a barra do topo e a barra de rolagem do menu lateral verdes, na paleta do app. Tudo foi feito em `src/app/shared/layout-app/layout-app.scss`, então vale para todas as páginas logadas.

| Parte | Antes | Agora |
|---|---|---|
| Barra do topo (`.topo`) | Branca, com linha cinza embaixo | `var(--verde-escuro)`, o mesmo verde do banner "Tudo conectado" da Home |
| Trilha ("Seu espaço familiar / **Home**") | Cinza e preto | Branco (o nome da página em branco forte, o resto em branco 75%) |
| Busca | Fundo cinza com borda | Fundo branco, para se destacar no verde. Ao clicar, borda `--verde-claro`. |
| Sino de notificações e botão de menu (celular) | Cinza | Branco. No hover, um fundo branco transparente. |
| Barra de rolagem do menu lateral (`.lateral`) | Cinza padrão do navegador | Fina, com a alça `--verde-medio` e o trilho `--verde-suave` (`scrollbar-color` e `scrollbar-width`) |

O avatar do topo não mudou (círculo verde-claro), porque já combina com o fundo verde.

Verificação: a Home foi aberta no navegador e as cores conferidas.

### Ajuste seguinte: menu lateral também em verde

Pedido depois: o menu lateral também deveria combinar com o topo. Agora ele tem o mesmo fundo `var(--verde-escuro)`, e topo e menu formam uma moldura verde em volta do conteúdo.

| Parte do menu | Agora |
|---|---|
| Fundo | `var(--verde-escuro)`, sem a borda cinza da direita |
| Logo | Texto branco. O quadradinho do coração ficou branco, com o coração verde. |
| "Sua família" | Card em branco transparente, com texto branco |
| Itens do menu | Texto e ícones em branco (78%). No hover, fundo branco transparente. |
| Página atual (`.ativo`) | "Pílula" `--verde-suave` com texto `--verde-escuro`, que se destaca bem no fundo escuro |
| "Família em sintonia" | Card em branco transparente, título em `--verde-claro` |
| Perfil e botão Sair | Texto branco, linha divisória em branco transparente |
| Barra de rolagem | Alça `--verde-claro` e trilho transparente. O trilho `--verde-suave` da etapa anterior ficava claro demais no fundo escuro. |

Os tons de branco transparente ficaram em variáveis SCSS no topo da seção do menu (`$branco-texto`, `$branco-suave`, `$branco-hover`, `$branco-linha`), para facilitar ajustes.

Verificação: a tela Financeiro foi aberta no navegador para conferir o menu com um item ativo.

### Ajuste seguinte: topo em verde-suave

Com o menu e o topo no mesmo verde-escuro, a tela ficou pesada. Foi escolhido o **verde-suave** para o topo, que contrasta com o menu escuro e continua na paleta.

| Parte do topo | Agora |
|---|---|
| Fundo | `var(--verde-suave)`, com uma linha `#cfe9d9` (verde clarinho) embaixo |
| Trilha | "Seu espaço familiar /" em `--verde`, e o nome da página em `--verde-escuro` |
| Busca | Fundo branco com borda `#cfe9d9`. Ao clicar, a borda fica `--verde-medio`. |
| Sino e botão de menu (celular) | `--verde-escuro`. No hover, um fundo verde transparente. |
| Avatar do topo (`.avatar-topo`) | Cores invertidas: fundo `--verde` e ícone branco. Sem isso, o círculo verde-suave sumiria no fundo verde-suave. |

O menu lateral continua verde-escuro.

Verificação: a Home foi aberta no navegador para conferir.

---

## Etapa seguinte: retirada da área de Saúde

Pedido: retirar a página de Saúde. Ela ainda não existia (era um item "Em breve" no menu), então foram retirados o item do menu e o que dependia dessa área.

| Arquivo | O que mudou |
|---|---|
| `src/app/shared/layout-app/layout-app.ts` | O item **Saúde** saiu da lista `menu`. |
| `src/app/pages/familia/familia.html` | A tabela "Permissões da família" perdeu a coluna **Saúde** (o `colspan` da linha vazia passou de 4 para 3). O aviso "Informações de saúde são privadas..." virou "Cada pessoa só acessa as áreas para as quais tiver permissão." |
| `src/app/pages/familia/familia.ts` | A interface `PermissaoMembro` perdeu o campo `saude`. |
| `README.md` | Saúde saiu da lista de próximos passos. |

**O que continua:**
- A categoria **Saúde** do Calendário (legenda e cor `cat-saude`). Ela é um tipo de compromisso, como uma consulta médica, e não a página.

Verificação: o build passou sem erros, e no navegador o menu aparece sem Saúde e a tabela da Família com 3 colunas.

---

## Etapa seguinte: Notificações, Perfil, Configurações, Suporte / Contato e Relatórios

Pedido: finalizar as páginas que faltavam, com um commit para cada tela. Todas seguem o mesmo padrão das anteriores: dados em `signal`s vazios até existir back-end, mensagens amigáveis quando não há dados e botões de ação abrindo o pop-up de simulação.

| Rota | Pasta | O que tem |
|---|---|---|
| `/notificacoes` | `notificacoes/` | Abas Todas / Não lidas / Lembretes; "Marcar todas como lidas"; lista de notificações (vazia); cards "Lembretes inteligentes" e "Você escolhe o que recebe". |
| `/perfil` | `perfil/` | Cartão com avatar e "Alterar foto"; "Sua privacidade"; formulário de informações pessoais; preferências (idioma e fuso); segurança da conta; "Minha participação". |
| `/configuracoes` | `configuracoes/` | Abas Geral / Lembretes / Privacidade; aparência e acessibilidade; lembretes e notificações com interruptores liga/desliga; integração com calendário; privacidade; "Sua conta" ("Sair da conta" volta ao login). |
| `/suporte` | `suporte/` | Busca que filtra as perguntas frequentes; perguntas que abrem e fecham; "Primeiros passos"; "Cuidado com seus dados"; formulário "Fale com a equipe" (só envia com a autorização marcada); outras formas de contato. |
| `/relatorios` | `relatorios/` | Abas Financeiro / Rotina e tarefas; "Exportar relatório"; 4 cards de resumo do mês; gráfico de barras de receitas e despesas (a legenda liga/desliga cada série); gráfico de rosca das despesas; tabela "Resumo por categoria"; card "Para o seu planejamento". |

**Navegação:**
- Notificações e Relatórios do menu lateral, o sino do topo, o bloco do perfil no fim do menu, o avatar do topo, Configurações, Suporte / Contato e "Ajuda" do rodapé agora navegam.
- A trilha do topo também mostra o nome de Perfil, Configurações e Suporte / Contato (lista `outrasPaginas` em `layout-app.ts`).

**Ícones novos:** `camera`, `monitor`, `cesta`, `documento`, `livro`, `email` e `chevron-cima`. O ícone `saude`, que não era mais usado, foi apagado.

**Atenção:** o e-mail de suporte `suporte@modovitta.com.br` (em `suporte.ts`) é provisório. Troque pelo endereço real.

Verificação: o build passou sem erros e cada tela foi aberta no navegador.

---

## Etapa seguinte: modais de Tarefas, Calendário, Financeiro e Rotina

Pedido: fazer os modais que faltavam, só no front-end. Os botões de criar, que antes só mostravam o pop-up de sucesso, agora abrem um modal com formulário. Todos seguem o roteiro de [PASSO-A-PASSO-MODAL.md](PASSO-A-PASSO-MODAL.md): o modal só avisa a página por `output`s, a página guarda o aberto/fechado num `signal`, e ao enviar a página registra os dados no console (F12), fecha o modal e mostra o pop-up de sucesso. **Nada é salvo** e nada aparece nas listas até existir back-end.

| Tela | Botão | Pasta do modal | Campos | Evento de envio |
|---|---|---|---|---|
| Tarefas | Nova tarefa | `tarefas/modal-tarefa/` | Tarefa, Responsável, Horário, Repetição | `criar` (`NovaTarefa`) |
| Calendário | Novo compromisso | `calendario/modal-compromisso/` | Compromisso, Data, Horário, Responsável, Categoria | `criar` (`Compromisso`) |
| Financeiro | Nova transação | `financeiro/modal-transacao/` | Despesa ou Receita, Descrição, Valor, Data, Categoria, Responsável, Situação (só despesa) | `registrar` (`NovaTransacao`) |
| Rotina | Adicionar atividade | `rotina/modal-atividade/` | Atividade, Dia, Horário, Responsável, Repetição | `adicionar` (`NovaAtividade`) |

**Detalhes de cada um:**
- **Novo compromisso** e **Adicionar atividade** recebem a data inicial da página por um `input` (`[dataInicial]="diaSelecionado()"`): o campo de data já começa no dia que estava selecionado. O Novo compromisso também recebe as categorias da legenda (`[categorias]`), então a lista é sempre a mesma do calendário.
- **Nova transação** tem uma escolha Despesa / Receita no topo. A lista de categorias muda conforme o tipo, o campo "Situação" (A pagar / Pago) só aparece para despesas, e o botão vira "Registrar despesa" ou "Registrar receita". O valor precisa ser maior que zero.
- **Adicionar atividade** mostra embaixo dos campos em qual turno a atividade vai aparecer (Manhã até 12h, Tarde até 18h, Noite depois), e manda o `turno` junto com os dados.

**Arquivos compartilhados:**

| Arquivo | O que mudou |
|---|---|
| `src/app/shared/_modal.scss` | **Novo.** O visual comum dos modais (fundo, caixa, topo, `.linha`, `.nota`, botões do rodapé, validação e animações), que antes estava só no `modal-convite.scss`. Cada modal importa com `@use '../../../shared/modal';`. |
| `src/app/pages/familia/modal-convite/modal-convite.scss` | Agora só importa o `_modal.scss`. O visual não mudou. |
| `src/app/shared/datas.ts` | Duas funções novas para o `<input type="date">`: `paraCampoData(data)` (Date → "2026-10-05") e `deCampoData(texto)` ("2026-10-05" → Date no fuso local). |
| `PASSO-A-PASSO-MODAL.md` | Diz que o estilo foi para `_modal.scss` e que os 4 modais já foram feitos. |

Verificação: o build passou sem erros. No navegador, em cada uma das 4 telas: enviar vazio mostra os erros e o modal continua aberto; enviar preenchido fecha o modal, mostra o pop-up e registra os dados no console; o Esc fecha o modal.

---

## Etapa seguinte: os modais que faltavam

Pedido: fazer o resto dos modais, **só no front-end**. O back-end e o banco de dados vêm depois. Os botões e links que antes só mostravam o pop-up de sucesso agora abrem um modal. Todos seguem o roteiro de [PASSO-A-PASSO-MODAL.md](PASSO-A-PASSO-MODAL.md): ao enviar, a página registra os dados no console (F12), fecha o modal e mostra o pop-up de sucesso. **Nada é salvo** e nenhuma lista ou valor da tela muda até existir back-end. Cada lugar está marcado no código com o comentário "quando houver back-end, ... aqui".

| Tela | Botão ou link | Pasta do modal | O que tem | Evento |
|---|---|---|---|---|
| Financeiro | Editar orçamento | `financeiro/modal-orcamento/` | Limite de gastos do mês (maior que zero) e meta da reserva (opcional). Abre com os valores atuais e avisa se o limite passa das receitas. | `salvar` (`Orcamento`) |
| Família | Editar permissões | `familia/modal-permissoes/` | Tabela com o nível de cada pessoa em Rotina e tarefas e em Financeiro. Sem ninguém na família, mostra uma mensagem. | `salvar` (`PermissaoMembro[]`) |
| Família | Ver perfil e permissões | `familia/modal-membro/` | Dados da pessoa clicada, papel e permissões. | `salvar` (`AlteracaoMembro`) |
| Família | Novo combinado (antes "Editar") | `familia/modal-combinado/` | Combinado, detalhes (opcional) e ícone. | `criar` (`Combinado`) |
| Perfil | Alterar foto | `perfil/modal-foto/` | Escolha da imagem com prévia redonda. Aceita JPG, PNG ou WebP de até 5 MB. | `salvar` (`File`) |
| Perfil | Alterar senha | `perfil/modal-senha/` | Senha atual, nova (8 caracteres, com letras e números) e confirmação igual. Opção de mostrar as senhas. **As senhas nunca vão para o console.** | `salvar` (`TrocaSenha`) |
| Perfil | Revisar compartilhamento | `perfil/modal-compartilhamento/` | Caixas de marcar com o que a família pode ver (e-mail, telefone, nascimento, cidade, saúde). | `salvar` (`Compartilhamento`) |
| Configurações | Configurar integração | `configuracoes/modal-integracao/` | Agenda (Google, Outlook, iCloud), direção da sincronização e categorias (pelo menos uma). Nada é conectado de verdade. | `conectar` (`Integracao`) |
| Configurações | Solicitar exclusão da conta | `configuracoes/modal-exclusao/` | Motivo (opcional), "Entendi" obrigatório e a palavra EXCLUIR digitada. Botão vermelho. | `confirmar` (motivo) |
| Relatórios | Exportar relatório | `relatorios/modal-exportar/` | PDF ou Planilha, período e partes do relatório. As partes mudam conforme a aba aberta. Nenhum arquivo é gerado. | `exportar` (`Exportacao`) |
| Notificações e Rotina | Ajustar lembretes / Configurar lembretes | `shared/modal-lembretes/` | Antecedência de cada tipo, onde receber (app e e-mail) e horário sem avisos. | `salvar` (`AjusteLembretes`) |
| Rotina | Novo combinado (antes "Gerenciar") | `rotina/modal-atividade/` (reaproveitado) | O mesmo "Adicionar atividade", com o título "Novo combinado" e a repetição já em "Toda semana". | `adicionar` (`NovaAtividade`) |
| Calendário | Ver detalhes | `calendario/modal-detalhes/` | Só mostra o próximo compromisso (categoria, data por extenso, horário e responsável). "Ver no calendário" leva ao dia dele. O botão fica desativado quando não há compromisso. | `verNoCalendario` (`Date`) |

**Outras mudanças:**

| Arquivo | O que mudou |
|---|---|
| `src/app/shared/_modal.scss` | Estilos novos para todos os modais: `.checks` e `.check` (lista de caixas de marcar), `.escolha` (opções em botões lado a lado) e `.btn-perigo` (botão vermelho). |
| `src/app/shared/_paginas.scss` | O `.btn-contorno` ganhou o visual de desativado (`:disabled`). |
| `src/app/pages/rotina/modal-atividade/` | Dois `input`s novos: `cabecalho` (o título) e `repeticaoInicial`. O "Adicionar atividade" continua igual. |

**O que ficou como estava:** o link "Configurar" do aviso do Calendário, os botões que salvam formulários que já estão na própria tela (Perfil, Configurações) e o formulário de convite do card da Família continuam só com o pop-up.

Verificação: o build passou sem erros. No navegador, em cada tela: enviar com campos faltando mostra os erros e o modal continua aberto; enviar preenchido fecha o modal, mostra o pop-up e registra os dados no console; o Esc fecha o modal. Os modais que dependem de dados (Editar permissões com pessoas, Ver perfil e Ver detalhes) foram testados com dados de teste colocados só no navegador, sem mudar o código.

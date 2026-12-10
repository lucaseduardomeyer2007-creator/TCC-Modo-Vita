# Modo Vitta — Front-end (Angular)

Aplicativo de gestão familiar (finanças, rotinas e tarefas). Por enquanto só a parte visual, sem back-end.

## Como rodar
1. Instale o Node.js (versão 22 ou mais nova): https://nodejs.org
2. Abra esta pasta no VS Code e, no terminal, rode:
   ```
   npm install
   npm start
   ```
3. Acesse http://localhost:4200

## Telas prontas
- `/login`      → src/app/pages/login
- `/cadastro`   → src/app/pages/cadastro
- `/home`       → src/app/pages/home
- `/familia`    → src/app/pages/familia
- `/tarefas`    → src/app/pages/tarefas
- `/rotina`     → src/app/pages/rotina
- `/calendario` → src/app/pages/calendario
- `/financeiro` → src/app/pages/financeiro
- `/notificacoes` → src/app/pages/notificacoes
- `/relatorios` → src/app/pages/relatorios
- `/perfil` → src/app/pages/perfil
- `/configuracoes` → src/app/pages/configuracoes
- `/suporte` → src/app/pages/suporte
- Layout das telas logadas (menu, topo, rodapé) → src/app/shared/layout-app
- Estilos compartilhados das páginas → src/app/shared/_paginas.scss
- Cores do projeto → src/styles.scss (variáveis `--verde`, etc.)

Detalhes da última atualização: veja `ALTERACOES.md`.

## Foto da família
Salve a imagem do Figma como `public/images/familia.jpg`.

## Próximo passo
Todas as telas do front-end estão criadas. Agora é conectar o back-end.

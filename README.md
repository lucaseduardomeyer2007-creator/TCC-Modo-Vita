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
- `/login`    → src/app/pages/login
- `/cadastro` → src/app/pages/cadastro
- Painel verde compartilhado → src/app/shared/auth-layout
- Estilos dos formulários → src/app/shared/_auth-form.scss
- Cores do projeto → src/styles.scss (variáveis `--verde`, etc.)

## Foto da família
Salve a imagem do Figma como `public/images/familia.jpg`.

## Próximo passo
Criar a Home e registrar a rota em `src/app/app.routes.ts`.

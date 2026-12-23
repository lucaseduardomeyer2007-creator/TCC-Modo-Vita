# Passo a passo: como o modal "Convidar pessoa" foi feito

Este guia mostra, na ordem, como o modal da tela Família foi construído: o código de cada parte e o porquê. Use como modelo para criar os modais das outras telas, como "Nova tarefa", "Novo compromisso" e "Nova transação".

Arquivos envolvidos:

| Arquivo | Papel |
|---|---|
| `src/app/pages/familia/modal-convite/modal-convite.ts` | Lógica do modal |
| `src/app/pages/familia/modal-convite/modal-convite.html` | Estrutura do modal |
| `src/app/pages/familia/modal-convite/modal-convite.scss` | Estilo do modal |
| `src/app/pages/familia/familia.ts` | A página que abre e fecha o modal |
| `src/app/pages/familia/familia.html` | Onde o botão e o modal aparecem |

---

## A ideia principal

Um modal tem sempre **duas partes**:

1. **O componente do modal**: mostra o formulário e **avisa** a página quando alguém quer fechar ou enviar.
2. **A página que usa o modal**: guarda se ele está aberto ou fechado e decide o que fazer com os dados.

O modal **não abre nem fecha sozinho**. Quem manda é a página.

---

## Passo 1: Gerar o componente

Na pasta raiz do projeto:

```powershell
npx ng generate component pages/familia/modal-convite
```

O comando cria a pasta `src/app/pages/familia/modal-convite/` com 3 arquivos:

| Arquivo | Papel |
|---|---|
| `modal-convite.ts` | Lógica: dados, eventos e funções |
| `modal-convite.html` | Estrutura: o que aparece na tela |
| `modal-convite.scss` | Estilo: a aparência |

- O caminho do comando é relativo a `src/app`.
- O projeto já está configurado (no `angular.json`) para usar SCSS e não gerar arquivo de teste.
- A pasta fica **dentro de `familia/`** porque só essa página usa o modal. Algo usado por várias páginas iria para `shared/`, como o `popup-sucesso`.

---

## Passo 2: A lógica do modal (`modal-convite.ts`)

### 2.1 Os imports

```ts
import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
```

- `output`: para criar os eventos que o modal manda para a página.
- `FormsModule` e `NgForm`: para o formulário com `[(ngModel)]` e validação, igual no Login.
- `Icone`: para os ícones de fechar, enviar e info. O caminho tem `../../../` porque são 3 pastas até `src/app`: `modal-convite`, `familia` e `pages`.

### 2.2 O formato dos dados

```ts
export interface Convite {
  nome: string;
  email: string;
  parentesco: string;
  papel: 'Membro' | 'Administrador';
}
```

A `interface` descreve **o que o modal entrega** para a página. Ela tem `export` porque a página também usa esse tipo.

### 2.3 O `@Component`

```ts
@Component({
  selector: 'app-modal-convite',
  imports: [FormsModule, Icone],
  templateUrl: './modal-convite.html',
  styleUrl: './modal-convite.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
```

- `selector`: o nome da tag usada no HTML da página, `<app-modal-convite>`.
- `imports`: tudo o que o HTML do modal usa. O `FormsModule` está aqui por causa do `ngModel` e o `Icone` por causa do `<app-icone>`.
- `host`: escuta a tecla **Esc** no documento inteiro e fecha o modal.

### 2.4 Os eventos (outputs)

```ts
readonly fechar = output<void>();
readonly enviar = output<Convite>();
```

- `fechar` não leva dados (`void`). É só um "quero fechar".
- `enviar` leva um `Convite`, com os dados digitados.
- Para disparar um evento: `this.fechar.emit()` ou `this.enviar.emit({ ... })`.

### 2.5 Os campos e as opções

```ts
protected nome = '';
protected email = '';
protected parentesco = '';
protected papel: Convite['papel'] = 'Membro';

protected readonly parentescos = ['Mãe', 'Pai', 'Filho(a)', 'Cônjuge', 'Avô/Avó', 'Irmão(ã)', 'Outro'];
protected readonly papeis: Convite['papel'][] = ['Membro', 'Administrador'];
```

- Cada variável guarda o valor de um campo do formulário.
- `Convite['papel']` reaproveita o tipo da interface. Assim o `papel` só aceita `'Membro'` ou `'Administrador'`.
- As listas `parentescos` e `papeis` viram as opções dos `<select>`.

### 2.6 A função de envio

```ts
protected enviarConvite(form: NgForm): void {
  if (form.invalid) return;           // algum campo obrigatório faltando → para aqui

  this.enviar.emit({                  // dispara o evento com os dados
    nome: this.nome.trim(),           // trim() tira espaços do começo e do fim
    email: this.email.trim(),
    parentesco: this.parentesco,
    papel: this.papel,
  });
}
```

---

## Passo 3: A estrutura do modal (`modal-convite.html`)

### 3.1 O fundo e a caixa

```html
<div class="fundo" (click)="fechar.emit()">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="titulo-convite" (click)="$event.stopPropagation()">
    ...
  </div>
</div>
```

- **`.fundo`**: a camada escura que cobre a tela. Clicar nela fecha o modal.
- **`.modal`**: a caixa branca. O `stopPropagation()` é importante: no HTML, o clique "sobe" do elemento clicado até os elementos de fora. Sem ele, clicar **dentro** da caixa também chegaria no fundo e fecharia o modal.
- `role="dialog"`, `aria-modal="true"` e `aria-labelledby` avisam leitores de tela que isso é uma janela de diálogo e qual é o título dela (acessibilidade).

### 3.2 O cabeçalho com o X

```html
<header class="modal-topo">
  <div>
    <h2 id="titulo-convite">Convidar pessoa</h2>
    <p>A pessoa recebe o convite por e-mail e entra na família depois de confirmar.</p>
  </div>
  <button type="button" class="btn-icone-pequeno" (click)="fechar.emit()" aria-label="Fechar">
    <app-icone nome="fechar" />
  </button>
</header>
```

O `type="button"` é importante: um botão dentro de um `<form>` é `submit` por padrão, e sem isso o X enviaria o formulário.

### 3.3 O formulário

```html
<form #form="ngForm" (ngSubmit)="enviarConvite(form)" novalidate>
```

- `#form="ngForm"` cria uma referência ao formulário inteiro, que é passada para `enviarConvite(form)`.
- `novalidate` desliga os balões de erro do navegador, porque as mensagens são feitas por nós.

### 3.4 Um campo com validação (o padrão que se repete)

```html
<label class="campo">
  Nome
  <input name="nome" type="text" placeholder="Como a pessoa se chama?"
         [(ngModel)]="nome"
         required pattern=".*\S.*"
         #nomeCtrl="ngModel"
         [class.invalido]="form.submitted && nomeCtrl.invalid" />
  @if (form.submitted && nomeCtrl.invalid) {
    <span class="erro">Informe o nome da pessoa.</span>
  }
</label>
```

| Pedaço | O que faz |
|---|---|
| `name="nome"` | É **obrigatório** com `ngModel` dentro de um form. É o nome do campo no formulário. |
| `[(ngModel)]="nome"` | Liga o campo à variável `nome` do `.ts` nos dois sentidos. |
| `required` | Campo obrigatório. |
| `pattern=".*\S.*"` | Exige pelo menos um caractere que não seja espaço. |
| `#nomeCtrl="ngModel"` | Referência a **este** campo, para saber se ele é válido. |
| `[class.invalido]="..."` | Coloca a borda vermelha quando o campo é inválido. |
| `form.submitted` | Só mostra os erros **depois** que a pessoa tenta enviar. |

O **E-mail** segue o mesmo padrão, com um `pattern` de e-mail e duas mensagens: uma para o campo vazio (`errors?.['required']`) e outra para o formato errado (`errors?.['pattern']`).

### 3.5 Os selects com `@for`

```html
<select name="parentesco" [(ngModel)]="parentesco" required #parentescoCtrl="ngModel" [class.invalido]="form.submitted && parentescoCtrl.invalid">
  <option value="" disabled>Escolha</option>
  @for (p of parentescos; track p) {
    <option [value]="p">{{ p }}</option>
  }
</select>
```

- O `@for` cria uma `<option>` para cada item da lista do `.ts`.
- A opção vazia `value=""` faz o `required` funcionar: enquanto ela estiver escolhida, o campo é inválido.
- A "Permissão inicial" é igual, mas sem `required`, porque ela já começa com `'Membro'`.

### 3.6 Os botões do rodapé

```html
<footer class="modal-acoes">
  <button type="button" class="btn-contorno" (click)="fechar.emit()">Cancelar</button>
  <button type="submit" class="btn-verde"><app-icone nome="enviar" /> Enviar convite</button>
</footer>
```

- O **Cancelar** é `type="button"` e só fecha.
- O **Enviar** é `type="submit"`: dispara o `(ngSubmit)` do form, que chama o `enviarConvite(form)`.

---

## Passo 4: O estilo do modal (`modal-convite.scss`)

> **Atualização:** depois que vieram os outros modais, esse estilo foi movido para `src/app/shared/_modal.scss`, e o `modal-convite.scss` agora só tem `@use '../../../shared/modal';`. O código abaixo continua valendo: ele só mudou de arquivo.

```scss
.fundo {
  position: fixed;          // fica preso na tela, mesmo rolando a página
  inset: 0;                 // top/right/bottom/left = 0 → cobre a tela toda
  z-index: 1000;            // fica por cima de tudo
  display: grid;
  place-items: center;      // centraliza a caixa
  padding: 24px;
  background: rgba(10, 30, 20, 0.45);   // preto-esverdeado transparente
}

.modal {
  width: 100%;
  max-width: 460px;
  max-height: 100%;
  overflow-y: auto;         // em telas pequenas, rola por dentro
  padding: 24px;
  border-radius: 16px;
  background: var(--branco);
}
```

O resto do arquivo é layout:

- `.modal-topo`: o título ao lado do X.
- `.linha`: Parentesco e Permissão lado a lado, um embaixo do outro no celular.
- `.modal-acoes`: os botões alinhados à direita.
- `.invalido` e `.erro`: o vermelho da validação, igual ao do Login.
- Duas animações: `aparecer` (o fundo) e `subir` (a caixa).

Os campos (`.campo`) e os botões (`.btn-verde`, `.btn-contorno`, `.btn-icone-pequeno`) **não precisaram de estilo novo**, porque já existem em `src/app/shared/_paginas.scss`.

---

## Passo 5: Ligar o modal na página (`familia.ts`)

### 5.1 Importar (duas coisas diferentes)

```ts
import { Convite, ModalConvite } from './modal-convite/modal-convite';   // para o TypeScript

@Component({
  selector: 'app-familia',
  imports: [Icone, PopupSucesso, ModalConvite],                          // para o Angular
  ...
})
```

| Onde | Para que serve |
|---|---|
| `import { ModalConvite } from '...'` no topo | Diz ao **TypeScript** onde fica a classe. |
| `imports: [..., ModalConvite]` no `@Component` | Diz ao **Angular** que esta página usa a tag `<app-modal-convite>` no HTML. |

Sobre o caminho do import:

- `./` quer dizer "nesta mesma pasta" (`pages/familia/`).
- `modal-convite/` entra na pasta do modal.
- `modal-convite` é o arquivo `modal-convite.ts`. **No import não se escreve a extensão `.ts`.**

### 5.2 O estado aberto ou fechado

```ts
protected readonly mostrarConvite = signal(false);
```

Um `signal` é uma caixinha com um valor. Quando o valor muda, o Angular atualiza sozinho a tela.

- Ler o valor: `mostrarConvite()`, com parênteses.
- Mudar o valor: `mostrarConvite.set(true)`.

### 5.3 O que fazer quando o convite é enviado

```ts
protected convidar(convite: Convite): void {
  console.log('Convite (visual):', convite);   // no futuro: enviar para a API
  this.mostrarConvite.set(false);              // fecha o modal
  this.avisar('Convite enviado com sucesso!'); // mostra o pop-up que já existia
}
```

---

## Passo 6: Usar o modal no HTML da página (`familia.html`)

### 6.1 O botão que abre

```html
<button type="button" class="btn-verde" (click)="mostrarConvite.set(true)">
  <app-icone nome="mais" /> Convidar pessoa
</button>
```

Antes, esse botão chamava `avisar(...)` e só mostrava o pop-up. Agora ele abre o modal.

### 6.2 O modal no fim da página

```html
@if (mostrarConvite()) {
  <app-modal-convite (fechar)="mostrarConvite.set(false)" (enviar)="convidar($event)" />
}
```

- `@if`: o modal só existe enquanto o signal for `true`.
- `(fechar)`: quando o modal avisa "fechar", a página põe o signal em `false`.
- `(enviar)`: quando o modal envia, a página chama o `convidar()`. O `$event` é o `Convite` que veio do `emit`.

**Por que `@if` e não esconder com CSS?** O `@if` **destrói** o componente quando o modal fecha e cria um novo quando ele abre. Por isso os campos sempre começam vazios. Escondendo com CSS, o que foi digitado continuaria lá na próxima vez.

---

## O fluxo completo

1. **Clique em "Convidar pessoa"**: `mostrarConvite.set(true)` faz o `@if` criar o modal.
2. **Depois, um destes caminhos:**
   - **Esc, X, Cancelar ou clique no fundo**: o modal faz `fechar.emit()`, a página faz `mostrarConvite.set(false)` e o modal é destruído.
   - **"Enviar convite" com campos faltando**: o `form.invalid` barra o envio e os erros aparecem em vermelho.
   - **"Enviar convite" com tudo preenchido**: o modal faz `enviar.emit({ nome, email, parentesco, papel })`, a página chama `convidar($event)`, o modal fecha e o pop-up "Convite enviado com sucesso!" aparece.

---

## Passo 7: Testar no navegador

1. Enviar vazio mostra os 3 erros e o modal continua aberto.
2. Enviar preenchido fecha o modal, mostra o pop-up e registra o convite no console (F12 → Console).
3. Esc, X, Cancelar e clique fora fecham o modal.
4. Clique dentro da caixa não fecha.
5. Ao abrir de novo, os campos estão vazios.

---

## Erros comuns (e o que aconteceu neste modal)

| Erro | Causa | Como resolver |
|---|---|---|
| Sublinhado vermelho no `import` | O caminho apontava para a **pasta** (`.../modal-convite`), tinha um ponto a mais (`./.modal-convite`) ou tinha a extensão `.ts`. | Use `'./modal-convite/modal-convite'`: pasta, depois arquivo, sem extensão. |
| `'app-modal-convite' is not a known element` | O `ModalConvite` não estava na lista `imports: [...]` do `@Component` da página. | Adicione o componente em `imports: [...]`. O `import` do topo não basta. |
| `Argument of type 'Event' is not assignable to parameter of type 'Convite'` | Consequência do erro acima: sem conhecer o componente, o Angular trata o `(enviar)` como um evento comum do navegador. | Resolve junto com o erro acima. |
| Clicar dentro do modal fecha ele | Faltou o `(click)="$event.stopPropagation()"` na caixa. | Adicione na `div.modal`. |
| O X ou o Cancelar enviam o formulário | Faltou `type="button"` no botão. | Todo botão que **não** é de enviar precisa de `type="button"`. |

---

## Roteiro para fazer o próximo modal

1. Gere o componente: `npx ng generate component pages/<página>/modal-<nome>`.
2. No `.ts` do modal:
   - Crie a `interface` com os dados.
   - Crie os `output`s `fechar` e `enviar`.
   - Crie as variáveis dos campos e o método de envio com `if (form.invalid) return;`.
   - Coloque `FormsModule` e `Icone` no `imports`, e o `host` do Esc.
3. No `.html` do modal: o `.fundo` com `(click)`, a `.modal` com `stopPropagation`, o cabeçalho com o X, o formulário e os botões.
4. No `.scss` do modal: comece com `@use '../../../shared/modal';` (o fundo, a caixa, o topo, os botões e a validação já vêm prontos) e escreva só o que for diferente.
5. Na página:
   - Importe o modal no topo (caminho começando com `./`).
   - Coloque o modal em `imports: [...]`.
   - Crie o `signal(false)` e o método que recebe os dados.
   - Faça o botão chamar `.set(true)` e adicione o `@if` com `(fechar)` e `(enviar)`.
6. Teste os 5 itens do Passo 7.

Todos os modais do app já foram feitos seguindo este roteiro: os de criar (Nova tarefa, Novo compromisso, Nova transação, Adicionar atividade) e os outros, como Editar orçamento, Alterar senha e Exportar relatório. Veja a lista completa em [ALTERACOES.md](ALTERACOES.md).

Dois casos diferentes que aparecem neles:
- **Modal usado por mais de uma página:** o modal de lembretes fica em `src/app/shared/modal-lembretes/`, e o `@use` do estilo vira `@use '../modal';`.
- **Modal que abre com uma pessoa ou um item:** em vez de `signal(false)`, a página guarda o item aberto, como `signal<Membro | null>(null)`. `null` quer dizer fechado, e o `@if (membroAberto(); as m)` passa o item para o modal.

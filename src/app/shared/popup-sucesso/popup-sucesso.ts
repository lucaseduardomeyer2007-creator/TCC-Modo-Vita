import { Component, input, output } from '@angular/core';

/** Pop-up simples de sucesso, usado no Login e no Cadastro. */
@Component({
  selector: 'app-popup-sucesso',
  templateUrl: './popup-sucesso.html',
  styleUrl: './popup-sucesso.scss',
})
export class PopupSucesso {
  readonly titulo = input.required<string>();
  readonly mensagem = input('');
  readonly fechar = output<void>();
}

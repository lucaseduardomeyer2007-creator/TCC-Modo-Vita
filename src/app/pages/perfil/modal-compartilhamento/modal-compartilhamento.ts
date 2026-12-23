import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** O que a pessoa deixa a família ver. true = compartilhado. */
export interface Compartilhamento {
  email: boolean;
  telefone: boolean;
  nascimento: boolean;
  cidade: boolean;
  saude: boolean;
}

/**
 * Modal "Revisar compartilhamento" da tela Perfil.
 * Cada caixa marcada é uma informação que as pessoas da família podem ver.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-compartilhamento',
  imports: [FormsModule, Icone],
  templateUrl: './modal-compartilhamento.html',
  styleUrl: './modal-compartilhamento.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalCompartilhamento {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<Compartilhamento>();

  /** Começa no padrão do app: só o básico é compartilhado, e saúde fica de fora. */
  protected escolhas: Compartilhamento = {
    email: true,
    telefone: true,
    nascimento: false,
    cidade: false,
    saude: false,
  };

  protected readonly opcoes: { chave: keyof Compartilhamento; titulo: string; descricao: string }[] = [
    { chave: 'email', titulo: 'E-mail', descricao: 'Para receber convites e avisos da família.' },
    { chave: 'telefone', titulo: 'Telefone', descricao: 'Para a família falar com você numa urgência.' },
    { chave: 'nascimento', titulo: 'Data de nascimento', descricao: 'A família vê o seu aniversário no calendário.' },
    { chave: 'cidade', titulo: 'Cidade', descricao: 'Ajuda a combinar compromissos presenciais.' },
    { chave: 'saude', titulo: 'Dados de saúde', descricao: 'Consultas e medicamentos. Só marque se quiser ajuda com eles.' },
  ];

  protected salvarCompartilhamento(): void {
    this.salvar.emit({ ...this.escolhas });
  }
}

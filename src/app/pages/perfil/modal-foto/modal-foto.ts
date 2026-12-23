import { Component, OnDestroy, input, output } from '@angular/core';
import { Icone } from '../../../shared/icone/icone';

/** Maior foto aceita: 5 MB. */
const TAMANHO_MAXIMO = 5 * 1024 * 1024;

/**
 * Modal "Alterar foto" da tela Perfil.
 * A pessoa escolhe uma imagem do computador ou do celular e vê uma prévia antes de salvar.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-foto',
  imports: [Icone],
  templateUrl: './modal-foto.html',
  styleUrl: './modal-foto.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalFoto implements OnDestroy {
  // ===== Dado que a página manda para o modal =====
  /** Iniciais mostradas enquanto não há foto escolhida. */
  readonly iniciais = input('');

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<File>();

  // ===== Estado do modal =====
  protected arquivo: File | null = null;
  /** Endereço temporário da imagem escolhida, para mostrar a prévia. */
  protected previa = '';
  protected erro = '';
  protected tentouSalvar = false;

  /** Chamado quando a pessoa escolhe um arquivo no <input type="file">. */
  protected escolher(evento: Event): void {
    const campo = evento.target as HTMLInputElement;
    const arquivo = campo.files?.[0];
    campo.value = ''; // permite escolher o mesmo arquivo de novo depois
    if (!arquivo) return;

    if (!arquivo.type.startsWith('image/')) {
      this.erro = 'Escolha um arquivo de imagem (JPG, PNG ou WebP).';
      return;
    }
    if (arquivo.size > TAMANHO_MAXIMO) {
      this.erro = 'A imagem precisa ter até 5 MB.';
      return;
    }

    this.limparPrevia();
    this.erro = '';
    this.arquivo = arquivo;
    this.previa = URL.createObjectURL(arquivo);
  }

  protected remover(): void {
    this.limparPrevia();
    this.arquivo = null;
  }

  protected salvarFoto(): void {
    this.tentouSalvar = true;
    if (!this.arquivo) {
      this.erro ||= 'Escolha uma foto antes de salvar.';
      return;
    }
    this.salvar.emit(this.arquivo);
  }

  /** O endereço temporário ocupa memória: é liberado ao trocar de foto e ao fechar o modal. */
  private limparPrevia(): void {
    if (this.previa) URL.revokeObjectURL(this.previa);
    this.previa = '';
  }

  ngOnDestroy(): void {
    this.limparPrevia();
  }
}

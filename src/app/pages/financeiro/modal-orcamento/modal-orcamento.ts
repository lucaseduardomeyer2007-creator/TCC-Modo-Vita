import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando o orçamento é salvo. */
export interface Orcamento {
  limite: number; // quanto a família quer gastar no mês
  metaReserva: number; // quanto quer guardar na reserva (0 = sem meta)
}

/**
 * Modal "Editar orçamento" da tela Financeiro.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 * Os campos começam com os valores atuais da página (input `atual`).
 */
@Component({
  selector: 'app-modal-orcamento',
  imports: [FormsModule, Icone],
  templateUrl: './modal-orcamento.html',
  styleUrl: './modal-orcamento.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalOrcamento implements OnInit {
  // ===== Dados que a página manda para o modal =====
  readonly atual = input<Orcamento>({ limite: 0, metaReserva: 0 });
  /** Receitas do mês, para comparar com o limite. */
  readonly receitas = input(0);

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<Orcamento>();

  // ===== Valores dos campos (null = campo vazio) =====
  protected limite: number | null = null;
  protected metaReserva: number | null = null;

  ngOnInit(): void {
    // 0 quer dizer "ainda não definido": o campo começa vazio em vez de mostrar 0.
    this.limite = this.atual().limite || null;
    this.metaReserva = this.atual().metaReserva || null;
  }

  protected moeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  /** O limite passou das receitas do mês? (só um alerta, não impede salvar) */
  protected passaDasReceitas(): boolean {
    return this.receitas() > 0 && (this.limite ?? 0) > this.receitas();
  }

  protected salvarOrcamento(form: NgForm): void {
    if (form.invalid || this.limite === null || this.limite <= 0) return;

    this.salvar.emit({
      limite: this.limite,
      metaReserva: this.metaReserva ?? 0,
    });
  }
}

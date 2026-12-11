import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import { deCampoData, paraCampoData } from '../../../shared/datas';

/** Dados que o modal entrega para a página quando a transação é registrada. */
export interface NovaTransacao {
  tipo: 'Despesa' | 'Receita';
  descricao: string;
  valor: number;
  data: Date;
  categoria: string;
  responsavel: string;
  /** Só faz sentido para despesas; receitas vêm sem status. */
  status: 'Pago' | 'A pagar' | null;
}

/**
 * Modal "Nova transação" da tela Financeiro.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-transacao',
  imports: [FormsModule, Icone],
  templateUrl: './modal-transacao.html',
  styleUrl: './modal-transacao.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalTransacao {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly registrar = output<NovaTransacao>();

  // ===== Valores dos campos =====
  protected tipo: NovaTransacao['tipo'] = 'Despesa';
  protected descricao = '';
  protected valor: number | null = null;
  protected data = paraCampoData(new Date()); // começa em hoje
  protected categoria = '';
  protected responsavel = '';
  protected status: 'Pago' | 'A pagar' = 'A pagar';

  // ===== Opções =====
  protected readonly tipos: NovaTransacao['tipo'][] = ['Despesa', 'Receita'];
  protected readonly categoriasDespesa = ['Moradia', 'Mercado', 'Transporte', 'Educação', 'Saúde', 'Lazer', 'Contas', 'Outros'];
  protected readonly categoriasReceita = ['Salário', 'Renda extra', 'Benefício', 'Outros'];
  protected readonly situacoes: ('Pago' | 'A pagar')[] = ['A pagar', 'Pago'];

  protected categorias(): string[] {
    return this.tipo === 'Despesa' ? this.categoriasDespesa : this.categoriasReceita;
  }

  /** Ao trocar Despesa ↔ Receita, a categoria escolhida pode não existir mais na outra lista. */
  protected trocarTipo(tipo: NovaTransacao['tipo']): void {
    this.tipo = tipo;
    this.categoria = '';
  }

  protected registrarTransacao(form: NgForm): void {
    if (form.invalid || this.valor === null) return;

    this.registrar.emit({
      tipo: this.tipo,
      descricao: this.descricao.trim(),
      valor: this.valor,
      data: deCampoData(this.data),
      categoria: this.categoria,
      responsavel: this.responsavel.trim(),
      status: this.tipo === 'Despesa' ? this.status : null,
    });
  }
}

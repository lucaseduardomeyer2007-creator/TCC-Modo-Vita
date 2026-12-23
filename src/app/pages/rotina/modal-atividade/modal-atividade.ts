import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import { deCampoData, paraCampoData } from '../../../shared/datas';

/** Dados que o modal entrega para a página quando a atividade é adicionada. */
export interface NovaAtividade {
  titulo: string;
  data: Date;
  horario: string; // "07:30"
  turno: 'Manhã' | 'Tarde' | 'Noite';
  responsavel: string;
  repeticao: string; // ex.: "Dias úteis"
}

/**
 * Modal "Adicionar atividade" da tela Rotina.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 * A data começa no dia selecionado na semana (input `dataInicial`).
 */
@Component({
  selector: 'app-modal-atividade',
  imports: [FormsModule, Icone],
  templateUrl: './modal-atividade.html',
  styleUrl: './modal-atividade.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalAtividade implements OnInit {
  // ===== Dado que a página manda para o modal =====
  readonly dataInicial = input(new Date());
  /** Título do modal: a tela Rotina também usa este modal como "Novo combinado". */
  readonly cabecalho = input('Adicionar atividade');
  /** Repetição já escolhida ao abrir (o "Novo combinado" começa em "Toda semana"). */
  readonly repeticaoInicial = input('Só neste dia');

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly adicionar = output<NovaAtividade>();

  // ===== Valores dos campos =====
  protected titulo = '';
  protected data = '';
  protected horario = '';
  protected responsavel = '';
  protected repeticao = 'Só neste dia';

  // ===== Opções =====
  protected readonly repeticoes = ['Só neste dia', 'Todo dia', 'Dias úteis', 'Fins de semana', 'Toda semana'];

  ngOnInit(): void {
    this.data = paraCampoData(this.dataInicial());
    this.repeticao = this.repeticaoInicial();
  }

  /** Em qual turno da tela Rotina a atividade vai aparecer (Manhã até 12h, Tarde até 18h). */
  protected turno(): NovaAtividade['turno'] | null {
    if (!this.horario) return null;
    const hora = Number(this.horario.split(':')[0]);
    if (hora < 12) return 'Manhã';
    if (hora < 18) return 'Tarde';
    return 'Noite';
  }

  protected adicionarAtividade(form: NgForm): void {
    const turno = this.turno();
    if (form.invalid || !turno) return;

    this.adicionar.emit({
      titulo: this.titulo.trim(),
      data: deCampoData(this.data),
      horario: this.horario,
      turno,
      responsavel: this.responsavel.trim(),
      repeticao: this.repeticao,
    });
  }
}

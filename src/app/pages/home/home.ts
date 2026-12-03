import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../../shared/icone/icone';

/** Item da lista "Seu dia em família". */
export interface TarefaDoDia {
  titulo: string;
  detalhe: string; // ex.: "Helena e Bruno • 07:30–08:00"
  icone: string;
  concluida: boolean;
  horario?: string; // mostrado quando ainda não foi concluída
}

/** Item da lista "Lembretes importantes". */
export interface Lembrete {
  titulo: string;
  detalhe: string;
  icone: string;
}

/** Números dos cards de resumo. */
export interface ResumoDia {
  tarefasConcluidas: number;
  tarefasTotal: number;
  saldoMes: number | null;
  proximoCompromisso: { quando: string; descricao: string } | null;
  cuidadosFeitos: number;
  cuidadosTotal: number;
}

@Component({
  selector: 'app-home',
  imports: [Icone, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // ===== Dados — vazios até existir back-end =====
  protected readonly nomeUsuario = signal('');
  protected readonly familia = signal({ nome: '', membros: [] as { nome: string; iniciais: string }[] });
  protected readonly resumo = signal<ResumoDia>({
    tarefasConcluidas: 0,
    tarefasTotal: 0,
    saldoMes: null,
    proximoCompromisso: null,
    cuidadosFeitos: 0,
    cuidadosTotal: 0,
  });
  protected readonly tarefasDoDia = signal<TarefaDoDia[]>([]);
  protected readonly lembretes = signal<Lembrete[]>([]);
  protected readonly pequenasTarefas = signal({ feitas: 0, total: 0 });

  // ===== Valores calculados para a tela =====
  protected readonly progresso = computed(() => {
    const { feitas, total } = this.pequenasTarefas();
    return total ? Math.round((feitas / total) * 100) : 0;
  });

  protected readonly saldoFormatado = computed(() => {
    const saldo = this.resumo().saldoMes;
    return saldo === null
      ? 'R$ 0,00'
      : saldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  });

  protected readonly tarefasPendentes = computed(
    () => this.resumo().tarefasTotal - this.resumo().tarefasConcluidas,
  );
}

import { Component, computed, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { ModalTarefa, NovaTarefa } from './modal-tarefa/modal-tarefa';

/** Uma tarefa da família. */
export interface Tarefa {
  titulo: string;
  responsavel: string;
  horario: string; // ex.: "07:30"
  repeticao: string; // ex.: "Toda segunda-feira"
  icone: string;
  status: 'Pendente' | 'Concluída' | 'Em andamento';
}

/** Quantas tarefas cada pessoa tem hoje (card "Distribuição de hoje"). */
export interface DistribuicaoPessoa {
  nome: string;
  iniciais: string;
  feitas: number;
  total: number;
}

type Aba = 'todas' | 'pendentes' | 'concluidas';

@Component({
  selector: 'app-tarefas',
  imports: [Icone, PopupSucesso, ModalTarefa],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.scss',
})
export class Tarefas {
  // ===== Dados — vazios até existir back-end =====
  protected readonly tarefas = signal<Tarefa[]>([]);
  protected readonly distribuicao = signal<DistribuicaoPessoa[]>([]);

  // ===== Estado só da tela =====
  protected readonly aba = signal<Aba>('todas');

  // ===== Valores calculados =====
  protected readonly concluidas = computed(() => this.tarefas().filter((t) => t.status === 'Concluída'));
  protected readonly pendentes = computed(() => this.tarefas().filter((t) => t.status !== 'Concluída'));

  /** Lista mostrada de acordo com a aba escolhida. */
  protected readonly tarefasVisiveis = computed(() => {
    switch (this.aba()) {
      case 'pendentes':
        return this.pendentes();
      case 'concluidas':
        return this.concluidas();
      default:
        return this.tarefas();
    }
  });

  // ===== Modal "Nova tarefa" — false = fechado, true = aberto =====
  protected readonly mostrarNovaTarefa = signal(false);

  /** Chamado quando o modal cria a tarefa (evento `criar`). */
  protected criarTarefa(tarefa: NovaTarefa): void {
    // Apenas visual por enquanto — quando houver back-end, a tarefa será enviada para a API aqui.
    console.log('Nova tarefa (visual):', tarefa);
    this.mostrarNovaTarefa.set(false);
    this.avisar('Tarefa criada com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

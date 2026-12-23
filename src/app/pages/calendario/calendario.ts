import { Component, computed, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { ModalCompromisso } from './modal-compromisso/modal-compromisso';
import { ModalDetalhes } from './modal-detalhes/modal-detalhes';
import {
  DIAS_SEMANA_CURTO,
  MESES,
  capitalizar,
  inicioDaSemana,
  inicioDoDia,
  mesmoDia,
  somarDias,
} from '../../shared/datas';

export type Categoria = 'Saúde' | 'Escola' | 'Casa' | 'Família';

/** Compromisso da agenda da família. */
export interface Compromisso {
  titulo: string;
  data: Date;
  horario: string;
  responsavel: string;
  categoria: Categoria;
}

@Component({
  selector: 'app-calendario',
  imports: [Icone, PopupSucesso, ModalCompromisso, ModalDetalhes],
  templateUrl: './calendario.html',
  styleUrl: './calendario.scss',
})
export class Calendario {
  // ===== Dados — vazios até existir back-end =====
  protected readonly compromissos = signal<Compromisso[]>([]);

  /** Legenda de cores das categorias. */
  protected readonly categorias: { nome: Categoria; classe: string }[] = [
    { nome: 'Saúde', classe: 'cat-saude' },
    { nome: 'Escola', classe: 'cat-escola' },
    { nome: 'Casa', classe: 'cat-casa' },
    { nome: 'Família', classe: 'cat-familia' },
  ];

  protected readonly diasSemana = DIAS_SEMANA_CURTO;

  // ===== Estado só da tela =====
  private readonly hoje = inicioDoDia(new Date());
  /** Primeiro dia do mês mostrado. */
  protected readonly mesAtual = signal(new Date(this.hoje.getFullYear(), this.hoje.getMonth(), 1));
  protected readonly diaSelecionado = signal(this.hoje);

  // ===== Valores calculados =====
  protected readonly tituloMes = computed(
    () => `${capitalizar(MESES[this.mesAtual().getMonth()])} de ${this.mesAtual().getFullYear()}`,
  );

  /** Grade de 6 semanas (42 dias), começando na segunda-feira. */
  protected readonly grade = computed(() => {
    const mes = this.mesAtual();
    const inicio = inicioDaSemana(mes);
    return Array.from({ length: 42 }, (_, i) => {
      const data = somarDias(inicio, i);
      return {
        data,
        foraDoMes: data.getMonth() !== mes.getMonth(),
        hoje: mesmoDia(data, this.hoje),
        compromissos: this.compromissos().filter((c) => mesmoDia(c.data, data)),
      };
    });
  });

  /** "Segunda, 5 de outubro" */
  protected readonly tituloDia = computed(() => {
    const d = this.diaSelecionado();
    const semana = d.toLocaleDateString('pt-BR', { weekday: 'long' }).split('-')[0];
    return `${capitalizar(semana)}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
  });

  protected readonly compromissosDoDia = computed(() =>
    this.compromissos().filter((c) => mesmoDia(c.data, this.diaSelecionado())),
  );

  protected readonly proximo = computed(
    () => this.compromissos().filter((c) => c.data >= this.hoje).sort((a, b) => +a.data - +b.data)[0] ?? null,
  );

  protected mudarMes(passo: number): void {
    const m = this.mesAtual();
    this.mesAtual.set(new Date(m.getFullYear(), m.getMonth() + passo, 1));
  }

  protected irParaHoje(): void {
    this.mesAtual.set(new Date(this.hoje.getFullYear(), this.hoje.getMonth(), 1));
    this.diaSelecionado.set(this.hoje);
  }

  protected selecionado(data: Date): boolean {
    return mesmoDia(data, this.diaSelecionado());
  }

  protected classeCategoria(categoria: Categoria): string {
    return this.categorias.find((c) => c.nome === categoria)?.classe ?? '';
  }

  // ===== Modal "Novo compromisso" — false = fechado, true = aberto =====
  protected readonly mostrarNovoCompromisso = signal(false);
  /** Só os nomes das categorias, para o campo de escolha do modal. */
  protected readonly nomesCategorias = this.categorias.map((c) => c.nome);

  /** Chamado quando o modal cria o compromisso (evento `criar`). */
  protected criarCompromisso(compromisso: Compromisso): void {
    // Apenas visual por enquanto — quando houver back-end, o compromisso será enviado para a API aqui.
    console.log('Novo compromisso (visual):', compromisso);
    this.mostrarNovoCompromisso.set(false);
    this.avisar('Compromisso criado com sucesso!');
  }

  // ===== Modal "Detalhes do compromisso" — null = fechado, um compromisso = aberto com ele =====
  protected readonly compromissoAberto = signal<Compromisso | null>(null);

  /** Fecha o modal e mostra no calendário o dia do compromisso (evento `verNoCalendario`). */
  protected verNoCalendario(data: Date): void {
    this.compromissoAberto.set(null);
    this.mesAtual.set(new Date(data.getFullYear(), data.getMonth(), 1));
    this.diaSelecionado.set(inicioDoDia(data));
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

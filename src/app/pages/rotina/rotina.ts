import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { AjusteLembretes, ModalLembretes } from '../../shared/modal-lembretes/modal-lembretes';
import { ModalAtividade, NovaAtividade } from './modal-atividade/modal-atividade';
import {
  DIAS_SEMANA_CURTO,
  MESES,
  inicioDaSemana,
  inicioDoDia,
  mesmoDia,
  somarDias,
} from '../../shared/datas';

/** Atividade da rotina (aparece em Manhã, Tarde ou Noite). */
export interface Atividade {
  titulo: string;
  horario: string; // ex.: "07:30"
  responsavel: string;
  icone: string;
  feita: boolean;
}

/** Combinado que se repete (ex.: "Caminhada com Helena • Seg, Qua e Sex"). */
export interface CombinadoRepetido {
  titulo: string;
  quando: string;
  responsavel: string;
}

interface Turno {
  nome: 'Manhã' | 'Tarde' | 'Noite';
  faixa: string;
  icone: string;
  atividades: Atividade[];
}

@Component({
  selector: 'app-rotina',
  imports: [Icone, PopupSucesso, RouterLink, ModalAtividade, ModalLembretes],
  templateUrl: './rotina.html',
  styleUrl: './rotina.scss',
})
export class Rotina {
  // ===== Dados — vazios até existir back-end =====
  protected readonly turnos = signal<Turno[]>([
    { nome: 'Manhã', faixa: '06h–12h', icone: 'sol', atividades: [] },
    { nome: 'Tarde', faixa: '12h–18h', icone: 'nuvem-sol', atividades: [] },
    { nome: 'Noite', faixa: '18h–23h', icone: 'lua', atividades: [] },
  ]);
  protected readonly combinados = signal<CombinadoRepetido[]>([]);
  protected readonly proximoCompromisso = signal<{ titulo: string; quando: string } | null>(null);

  // ===== Estado só da tela =====
  /** "familia" = atividades de todos; "minhas" = só do usuário. */
  protected readonly visao = signal<'familia' | 'minhas'>('familia');
  private readonly hoje = inicioDoDia(new Date());
  protected readonly diaSelecionado = signal(this.hoje);
  /** 0 = semana atual, -1 = anterior, 1 = próxima... */
  private readonly semana = signal(0);

  // ===== Valores calculados =====
  protected readonly diasDaSemana = computed(() => {
    const segunda = somarDias(inicioDaSemana(this.hoje), this.semana() * 7);
    return DIAS_SEMANA_CURTO.map((nome, i) => {
      const data = somarDias(segunda, i);
      return { nome, data, hoje: mesmoDia(data, this.hoje) };
    });
  });

  /** "5 a 11 de outubro de 2026" (ou "28 de setembro a 4 de outubro de 2026"). */
  protected readonly periodo = computed(() => {
    const dias = this.diasDaSemana();
    const ini = dias[0].data;
    const fim = dias[6].data;
    const mesIni = ini.getMonth() !== fim.getMonth() ? ` de ${MESES[ini.getMonth()]}` : '';
    return `${ini.getDate()}${mesIni} a ${fim.getDate()} de ${MESES[fim.getMonth()]} de ${fim.getFullYear()}`;
  });

  protected readonly totalAtividades = computed(() =>
    this.turnos().reduce((soma, t) => soma + t.atividades.length, 0),
  );
  protected readonly atividadesFeitas = computed(() =>
    this.turnos().reduce((soma, t) => soma + t.atividades.filter((a) => a.feita).length, 0),
  );
  protected readonly progresso = computed(() =>
    this.totalAtividades() ? Math.round((this.atividadesFeitas() / this.totalAtividades()) * 100) : 0,
  );

  protected mudarSemana(passo: number): void {
    this.semana.update((s) => s + passo);
  }

  protected irParaHoje(): void {
    this.semana.set(0);
    this.diaSelecionado.set(this.hoje);
  }

  protected selecionado(data: Date): boolean {
    return mesmoDia(data, this.diaSelecionado());
  }

  // ===== Modal "Adicionar atividade" — false = fechado, true = aberto =====
  protected readonly mostrarNovaAtividade = signal(false);

  /** Chamado quando o modal adiciona a atividade (evento `adicionar`). */
  protected adicionarAtividade(atividade: NovaAtividade): void {
    // Apenas visual por enquanto — quando houver back-end, a atividade será enviada para a API aqui.
    console.log('Nova atividade (visual):', atividade);
    this.mostrarNovaAtividade.set(false);
    this.avisar('Atividade adicionada com sucesso!');
  }

  // ===== Modal de lembretes — false = fechado, true = aberto =====
  protected readonly mostrarLembretes = signal(false);

  /** Chamado quando o modal salva os lembretes (evento `salvar`). */
  protected salvarLembretes(ajuste: AjusteLembretes): void {
    // Apenas visual por enquanto — quando houver back-end, as preferências serão enviadas para a API aqui.
    console.log('Lembretes (visual):', ajuste);
    this.mostrarLembretes.set(false);
    this.avisar('Lembretes ajustados com sucesso!');
  }

  // ===== "Novo combinado": o mesmo modal "Adicionar atividade", já com repetição semanal =====
  protected readonly mostrarNovoCombinado = signal(false);

  /** Chamado quando o modal adiciona a atividade recorrente (evento `adicionar`). */
  protected adicionarCombinado(atividade: NovaAtividade): void {
    // Apenas visual por enquanto — quando houver back-end, a atividade será enviada para a API aqui.
    console.log('Novo combinado (visual):', atividade);
    this.mostrarNovoCombinado.set(false);
    this.avisar('Combinado criado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

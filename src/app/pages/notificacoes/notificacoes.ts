import { Component, computed, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { AjusteLembretes, ModalLembretes } from '../../shared/modal-lembretes/modal-lembretes';

/** Uma notificação do espaço familiar. */
export interface Notificacao {
  titulo: string;
  descricao: string;
  horario: string; // ex.: "09:30"
  icone: string;
  /** Texto do link de ação (ex.: "Ver compromisso"). */
  acao: string;
  lida: boolean;
  /** Lembretes automáticos (compromissos, despesas, medicamentos). */
  lembrete: boolean;
}

/** Antecedência de cada tipo de lembrete (card "Lembretes inteligentes"). */
export interface PreferenciaLembrete {
  tipo: string;
  antecedencia: string;
}

type Aba = 'todas' | 'nao-lidas' | 'lembretes';

@Component({
  selector: 'app-notificacoes',
  imports: [Icone, PopupSucesso, ModalLembretes],
  templateUrl: './notificacoes.html',
  styleUrl: './notificacoes.scss',
})
export class Notificacoes {
  // ===== Dados — vazios até existir back-end =====
  protected readonly notificacoes = signal<Notificacao[]>([]);

  /** Preferências padrão do app (as mesmas da tela de Configurações). */
  protected readonly preferencias: PreferenciaLembrete[] = [
    { tipo: 'Compromissos', antecedencia: '1 hora antes' },
    { tipo: 'Tarefas', antecedencia: '30 minutos antes' },
    { tipo: 'Despesas', antecedencia: '1 dia antes' },
    { tipo: 'Medicamentos', antecedencia: 'no horário registrado' },
  ];

  // ===== Estado só da tela =====
  protected readonly aba = signal<Aba>('todas');

  // ===== Valores calculados =====
  protected readonly naoLidas = computed(() => this.notificacoes().filter((n) => !n.lida));
  protected readonly lembretes = computed(() => this.notificacoes().filter((n) => n.lembrete));

  /** Lista mostrada de acordo com a aba escolhida. */
  protected readonly visiveis = computed(() => {
    switch (this.aba()) {
      case 'nao-lidas':
        return this.naoLidas();
      case 'lembretes':
        return this.lembretes();
      default:
        return this.notificacoes();
    }
  });

  /** Marca todas como lidas (só na tela, até existir back-end). */
  protected marcarTodasComoLidas(): void {
    this.notificacoes.update((lista) => lista.map((n) => ({ ...n, lida: true })));
    this.avisar('Todas as notificações foram marcadas como lidas!');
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

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

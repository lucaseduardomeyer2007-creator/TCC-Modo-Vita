import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icone } from '../icone/icone';

/** Dados que o modal entrega para a página quando os lembretes são salvos. */
export interface AjusteLembretes {
  /** Antecedência de cada tipo, ex.: { Compromissos: '1 hora antes' }. */
  antecedencias: Record<string, string>;
  noApp: boolean;
  porEmail: boolean;
  /** Horário em que nenhum lembrete é enviado (vazio = sem silêncio). */
  silencioDe: string;
  silencioAte: string;
}

/**
 * Modal de lembretes, usado em duas telas:
 * "Ajustar lembretes" (Notificações) e "Configurar lembretes" (Rotina).
 * Fica em shared/ porque mais de uma página usa (veja PASSO-A-PASSO-MODAL.md, Passo 1).
 */
@Component({
  selector: 'app-modal-lembretes',
  imports: [FormsModule, Icone],
  templateUrl: './modal-lembretes.html',
  styleUrl: './modal-lembretes.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalLembretes {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<AjusteLembretes>();

  // ===== Valores dos campos (começam nas preferências padrão do app) =====
  protected antecedencias: Record<string, string> = {
    Compromissos: '1 hora antes',
    Tarefas: '30 minutos antes',
    Despesas: '1 dia antes',
    Medicamentos: 'No horário',
  };
  protected noApp = true;
  protected porEmail = true;
  protected silencioDe = '22:00';
  protected silencioAte = '07:00';

  // ===== Opções (as mesmas da tela de Configurações) =====
  protected readonly tipos = Object.keys(this.antecedencias);
  protected readonly opcoes = ['No horário', '15 minutos antes', '30 minutos antes', '1 hora antes', '1 dia antes'];

  protected salvarLembretes(): void {
    this.salvar.emit({
      antecedencias: { ...this.antecedencias },
      noApp: this.noApp,
      porEmail: this.porEmail,
      silencioDe: this.silencioDe,
      silencioAte: this.silencioAte,
    });
  }
}

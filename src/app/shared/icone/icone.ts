import { Component, input } from '@angular/core';

/**
 * Ícones de linha usados no app (menu, cards, botões).
 * Uso: <app-icone nome="home" />  — o tamanho e a cor vêm do CSS de quem usa (font-size / color).
 */
@Component({
  selector: 'app-icone',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      @switch (nome()) {
        @case ('home') { <path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /> }
        @case ('familia') { <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16.5 14.2c2.9.2 5 2.4 5 5.8" /> }
        @case ('financeiro') { <rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><path d="M7 15h3" /> }
        @case ('saude') { <path d="M3 12h4l2-4 4 8 2-4h6" /> }
        @case ('rotina') { <circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /> }
        @case ('calendario') { <rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /> }
        @case ('tarefas') { <path d="m4 7 2 2 3.5-3.5" /><path d="M13 7.5h7" /><path d="m4 16 2 2 3.5-3.5" /><path d="M13 16.5h7" /> }
        @case ('sino') { <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z" /><path d="M10 20.5a2 2 0 0 0 4 0" /> }
        @case ('relatorios') { <path d="M5 20V10M12 20V4M19 20v-7" /> }
        @case ('config') { <circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M2.5 12h3M18.5 12h3M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" /> }
        @case ('suporte') { <circle cx="12" cy="12" r="8.5" /><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.7" /><path d="M12 17h.01" /> }
        @case ('sair') { <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l-4-4 4-4M6 12h10" /> }
        @case ('busca') { <circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /> }
        @case ('menu') { <path d="M4 6h16M4 12h16M4 18h16" /> }
        @case ('fechar') { <path d="M6 6l12 12M18 6 6 18" /> }
        @case ('seta-direita') { <path d="M5 12h14M13 6l6 6-6 6" /> }
        @case ('chevron') { <path d="m9 6 6 6-6 6" /> }
        @case ('chevron-baixo') { <path d="m6 9 6 6 6-6" /> }
        @case ('carteira') { <path d="M4 7a2 2 0 0 1 2-2h11v4" /><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M16 13h.01" /> }
        @case ('coracao') { <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" /> }
        @case ('sintonia') { <path d="M12 3 21 12l-9 9-9-9Z" /><path d="m9 12 2 2 4-4" /> }
        @case ('brilho') { <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /> }
        @case ('sol') { <circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /> }
        @case ('usuario') { <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /> }
        @case ('vazio') { <rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12h8" /> }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-grid;
      place-items: center;
      width: 1em;
      height: 1em;
      flex-shrink: 0;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class Icone {
  readonly nome = input.required<string>();
}

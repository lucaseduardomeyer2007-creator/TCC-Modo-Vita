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
        @case ('mais') { <path d="M12 5v14M5 12h14" /> }
        @case ('enviar') { <path d="M21 3 10 14" /><path d="M21 3 14.5 21l-4.5-7-7-4.5Z" /> }
        @case ('editar') { <path d="M4 20h4L19 9l-4-4L4 16Z" /><path d="m13.5 6.5 4 4" /> }
        @case ('cadeado') { <rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /> }
        @case ('repetir') { <path d="M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3" /><path d="M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3" /> }
        @case ('check') { <path d="m5 12.5 4.5 4.5L19 7.5" /> }
        @case ('chevron-esquerda') { <path d="m15 6-6 6 6 6" /> }
        @case ('relogio') { <circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /> }
        @case ('filtro') { <path d="M4 5h16l-6 7.5V19l-4 1.5v-8Z" /> }
        @case ('exportar') { <path d="M12 4v11M7.5 8.5 12 4l4.5 4.5" /><path d="M5 14v5h14v-5" /> }
        @case ('cofre') { <rect x="3.5" y="5" width="17" height="14" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M12 9v.01M6.5 19v2M17.5 19v2" /> }
        @case ('info') { <circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /> }
        @case ('escudo') { <path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6Z" /><path d="m9 12 2 2 4-4" /> }
        @case ('lua') { <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /> }
        @case ('nuvem-sol') { <circle cx="9" cy="8" r="3" /><path d="M9 2.5v1M3.5 8h1M5 4l.7.7M13 4l-.7.7" /><path d="M8 19h9a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.6 1.5A2.8 2.8 0 0 0 8 19Z" /> }
        @case ('grafico') { <path d="M12 3a9 9 0 1 0 9 9h-9Z" /><path d="M15 3.5A9 9 0 0 1 20.5 9H15Z" /> }
        @case ('tendencia-cima') { <path d="m4 16 6-6 4 4 6-6" /><path d="M15 8h5v5" /> }
        @case ('tendencia-baixo') { <path d="m4 8 6 6 4-4 6 6" /><path d="M15 16h5v-5" /> }
        @case ('camera') { <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /> }
        @case ('monitor') { <rect x="3" y="4.5" width="18" height="12" rx="2" /><path d="M8 20h8M12 16.5V20" /> }
        @case ('cesta') { <path d="M3.5 10h17l-1.8 9.5H5.3Z" /><path d="m8 10 3-6M16 10l-3-6M9 14v2.5M15 14v2.5" /> }
        @case ('documento') { <path d="M6 3h8l4 4v14H6Z" /><path d="M14 3v4h4M9 12h6M9 16h6" /> }
        @case ('livro') { <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /> }
        @case ('email') { <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /> }
        @case ('chevron-cima') { <path d="m6 15 6-6 6 6" /> }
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

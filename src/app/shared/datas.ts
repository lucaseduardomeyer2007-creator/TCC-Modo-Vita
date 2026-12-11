/**
 * Ajudantes de data usados por Rotina e Calendário.
 * Só TypeScript puro (objeto Date) — nenhuma biblioteca extra.
 */

export const DIAS_SEMANA_CURTO = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** Data sem horário (meia-noite), para comparar só o dia. */
export function inicioDoDia(data: Date): Date {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

/** Soma (ou subtrai) dias de uma data, sem alterar a original. */
export function somarDias(data: Date, dias: number): Date {
  const nova = new Date(data);
  nova.setDate(nova.getDate() + dias);
  return nova;
}

/** Segunda-feira da semana da data (a semana começa na segunda). */
export function inicioDaSemana(data: Date): Date {
  const diaSemana = (data.getDay() + 6) % 7; // segunda = 0 ... domingo = 6
  return somarDias(inicioDoDia(data), -diaSemana);
}

export function mesmoDia(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "5 de outubro de 2026" */
export function dataPorExtenso(data: Date): string {
  return `${data.getDate()} de ${MESES[data.getMonth()]} de ${data.getFullYear()}`;
}

/** Primeira letra maiúscula ("outubro" → "Outubro"). */
export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** Date → "2026-10-05", o formato que o <input type="date"> usa. */
export function paraCampoData(data: Date): string {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

/** "2026-10-05" (do <input type="date">) → Date à meia-noite, no fuso local. */
export function deCampoData(texto: string): Date {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

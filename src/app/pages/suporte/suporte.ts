import { Component, computed, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';

/** Uma pergunta frequente. */
export interface Pergunta {
  pergunta: string;
  resposta: string;
}

@Component({
  selector: 'app-suporte',
  imports: [Icone, PopupSucesso],
  templateUrl: './suporte.html',
  styleUrl: './suporte.scss',
})
export class Suporte {
  // ===== Dados do usuário — vazios até existir back-end =====
  protected readonly usuario = signal({ nome: '', email: '' });

  /** Contato do suporte (trocar pelo e-mail real quando existir). */
  protected readonly emailSuporte = 'suporte@modovitta.com.br';

  protected readonly assuntos = ['Dúvida sobre o uso', 'Problema técnico', 'Privacidade e dados', 'Sugestão', 'Outro assunto'];

  /** Perguntas frequentes — textos fixos do app. */
  protected readonly perguntas: Pergunta[] = [
    {
      pergunta: 'Como convido alguém para a família?',
      resposta:
        'Na área Família, clique em "Convidar pessoa", informe o e-mail e escolha a permissão inicial. A pessoa recebe um convite para aceitar.',
    },
    {
      pergunta: 'Quem pode ver os dados de saúde?',
      resposta:
        'A própria pessoa e os membros autorizados por ela. Você pode revisar esse compartilhamento em Família e Configurações.',
    },
    {
      pergunta: 'O Modo Vitta movimenta meu dinheiro?',
      resposta:
        'Não. O Financeiro organiza receitas, despesas e orçamento com registros manuais. Não realiza pagamentos nem acessa contas bancárias.',
    },
    {
      pergunta: 'Como ajusto os lembretes?',
      resposta:
        'Abra Configurações e escolha a antecedência dos avisos. Medicamentos usam os horários cadastrados na área Saúde.',
    },
  ];

  // ===== Estado só da tela =====
  protected readonly busca = signal('');
  /** Perguntas abertas (todas começam abertas, como no layout). */
  protected readonly abertas = signal<Set<string>>(new Set(this.perguntas.map((p) => p.pergunta)));
  protected readonly autorizado = signal(false);

  /** Perguntas filtradas pela busca "Buscar uma dúvida". */
  protected readonly perguntasVisiveis = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    if (!termo) return this.perguntas;
    return this.perguntas.filter(
      (p) => p.pergunta.toLowerCase().includes(termo) || p.resposta.toLowerCase().includes(termo),
    );
  });

  protected alternar(pergunta: string): void {
    this.abertas.update((atual) => {
      const novo = new Set(atual);
      if (novo.has(pergunta)) {
        novo.delete(pergunta);
      } else {
        novo.add(pergunta);
      }
      return novo;
    });
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    if (!this.autorizado()) {
      this.aviso.set({
        titulo: 'Falta uma autorização',
        mensagem: 'Marque a caixa autorizando o uso dos dados para podermos responder.',
      });
      return;
    }
    this.avisar('Mensagem enviada com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

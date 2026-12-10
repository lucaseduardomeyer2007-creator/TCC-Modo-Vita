import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';

type Aba = 'geral' | 'lembretes' | 'privacidade';

/** Um item clicável do card "Privacidade e compartilhamento". */
interface ItemPrivacidade {
  titulo: string;
  descricao: string;
  icone: string;
}

@Component({
  selector: 'app-configuracoes',
  imports: [Icone, PopupSucesso],
  templateUrl: './configuracoes.html',
  styleUrl: './configuracoes.scss',
})
export class Configuracoes {
  private readonly router = inject(Router);

  // ===== Dados — vazios até existir back-end =====
  protected readonly email = signal('');
  protected readonly calendarioConectado = signal(false);

  // ===== Opções dos campos =====
  protected readonly tamanhosTexto = ['Pequeno • 14 px', 'Padrão • 16 px', 'Grande • 18 px', 'Muito grande • 20 px'];
  protected readonly temas = ['Claro', 'Escuro', 'Automático'];
  protected readonly idiomas = ['Português (Brasil)', 'English', 'Español'];
  protected readonly fusos = ['São Paulo (GMT-3)', 'Manaus (GMT-4)', 'Rio Branco (GMT-5)', 'Fernando de Noronha (GMT-2)'];
  protected readonly antecedencias = ['No horário', '15 minutos antes', '30 minutos antes', '1 hora antes', '1 dia antes'];

  protected readonly privacidade: ItemPrivacidade[] = [
    { titulo: 'Permissões dos membros', descricao: 'Revise o acesso de cada pessoa', icone: 'familia' },
    { titulo: 'Dados de saúde', descricao: 'Compartilhados só com autorização', icone: 'escudo' },
    { titulo: 'Política de privacidade', descricao: 'Saiba como seus dados são tratados', icone: 'documento' },
  ];

  // ===== Estado só da tela (interruptores e abas) =====
  protected readonly aba = signal<Aba>('geral');
  protected readonly contrasteReforcado = signal(false);
  protected readonly reduzirAnimacoes = signal(true);
  protected readonly lembretesNoApp = signal(true);
  protected readonly resumoPorEmail = signal(true);

  protected sairDaConta(): void {
    // Sem back-end ainda: apenas volta para o login.
    this.router.navigate(['/login']);
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}

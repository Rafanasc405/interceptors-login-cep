import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Perfil as DadosPerfil } from '../../core/auth-service';
import { CepService, Endereco } from '../../core/cep-service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html'
})
export class Perfil implements OnInit {
  protected readonly auth = inject(AuthService);
  private readonly cepService = inject(CepService);
  private readonly router = inject(Router);

  perfil = signal<DadosPerfil | null>(null);
  erroPerfil = signal('');
  cep = signal('');
  endereco = signal<Endereco | null>(null);
  mensagemCep = signal('');

  ngOnInit(): void {
    this.carregarPerfil();
  }

  carregarPerfil(): void {
    this.perfil.set(null);
    this.erroPerfil.set('');

    this.auth.perfil().subscribe({                           // vai COM token
      next: p => this.perfil.set(p),
      error: () => this.erroPerfil.set('Não foi possível carregar o perfil.')
    });
  }

  /** Busca sozinho quando chega a 8 dígitos. */
  aoDigitarCep(valor: string): void {
    this.cep.set(valor);
    if (valor.replace(/\D/g, '').length === 8) {
      this.buscarCep();
    }
  }

  buscarCep(): void {
    this.endereco.set(null);
    this.mensagemCep.set('');

    this.cepService.buscar(this.cep()).subscribe({           // vai SEM token
      next: endereco => endereco
        ? this.endereco.set(endereco)
        : this.mensagemCep.set('CEP não encontrado.'),
      error: () => this.mensagemCep.set('CEP inválido ou serviço fora do ar.')
    });
  }

  /** Demonstração em aula: o interceptor manda o falso, o servidor recusa (401). */
  usarTokenInventado(): void {
    this.auth.guardarToken('inventado');
    this.carregarPerfil();
  }

  sair(): void {
    this.auth.sair();
    this.router.navigate(['/entrar']);
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Perfil as DadosPerfil } from '../../core/auth-service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.html'
})
export class Perfil implements OnInit {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  perfil = signal<DadosPerfil | null>(null);
  erroPerfil = signal('');

  ngOnInit(): void {
    this.carregarPerfil();
  }

  carregarPerfil(): void {
    this.perfil.set(null);
    this.erroPerfil.set('');

    this.auth.perfil().subscribe({                           // precisa do token
      next: p => this.perfil.set(p),
      error: () => this.erroPerfil.set('Não foi possível carregar o perfil.')
    });
  }

  /** Demonstração em aula: o servidor confere o token e recusa o falso (401). */
  usarTokenInventado(): void {
    this.auth.guardarToken('inventado');
    this.carregarPerfil();
  }

  sair(): void {
    this.auth.sair();
    this.router.navigate(['/entrar']);
  }
}

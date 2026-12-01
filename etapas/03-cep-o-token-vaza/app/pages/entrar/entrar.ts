import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth-service';

@Component({
  selector: 'app-entrar',
  templateUrl: './entrar.html'
})
export class Entrar {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  usuario = signal('emilys');        // usuário de teste do DummyJSON
  senha = signal('emilyspass');
  erro = signal('');

  entrar(): void {
    this.erro.set('');
    this.auth.entrar(this.usuario(), this.senha()).subscribe({
      next: () => this.router.navigate(['/perfil']),
      error: () => this.erro.set('Usuário ou senha inválidos.')
    });
  }
}

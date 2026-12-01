import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <header class="topo">
      <b>Agenda UNIJORGE</b> · Interceptors
      <span class="status">{{ auth.token() ? 'com token' : 'sem token' }}</span>
    </header>
    <main class="conteudo">
      <router-outlet />
    </main>
  `
})
export class App {
  protected readonly auth = inject(AuthService);
}

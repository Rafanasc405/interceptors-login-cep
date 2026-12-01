import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { API_URL } from './api';

/** Nome mostrado no perfil no lugar do nome que vem da API de teste. */
const NOME_EXIBIDO = 'Rafael';

interface RespostaLogin {
  accessToken: string;
}

export interface Perfil {
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  /** Chamada 1: manda usuário e senha, recebe o token e guarda. */
  entrar(usuario: string, senha: string): Observable<RespostaLogin> {
    return this.http
      .post<RespostaLogin>(`${API_URL}/auth/login`, { username: usuario, password: senha })
      .pipe(tap(resposta => this.guardarToken(resposta.accessToken)));
  }

  /**
   * Chamada 2: rota protegida. Só funciona com o token.
   * O DummyJSON devolve a usuária de teste "Emily"; aqui exibimos o nome do aluno.
   */
  perfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${API_URL}/auth/me`).pipe(
      map(p => ({
        ...p,
        firstName: NOME_EXIBIDO,
        email: p.email.replace(/^emily\./i, `${NOME_EXIBIDO.toLowerCase()}.`)
      }))
    );
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  guardarToken(token: string): void {
    localStorage.setItem('token', token);
  }

  sair(): void {
    localStorage.removeItem('token');
  }
}

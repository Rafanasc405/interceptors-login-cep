import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthService } from './auth-service';
import { API_URL } from './api';

describe('AuthService', () => {
  let auth: AuthService;
  let controle: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    auth = TestBed.inject(AuthService);
    controle = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controle.verify();
    localStorage.removeItem('token');
  });

  it('login: manda usuário e senha e guarda o token recebido', () => {
    auth.entrar('emilys', 'emilyspass').subscribe();

    const req = controle.expectOne(`${API_URL}/auth/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ username: 'emilys', password: 'emilyspass' });
    req.flush({ accessToken: 'abc' });

    expect(auth.token()).toBe('abc');
  });

  it('login errado: não guarda nada', () => {
    auth.entrar('emilys', 'x').subscribe({ error: () => {} });
    controle.expectOne(`${API_URL}/auth/login`)
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(auth.token()).toBeNull();
  });

  it('sair apaga o token', () => {
    localStorage.setItem('token', 'abc');
    auth.sair();
    expect(auth.token()).toBeNull();
  });
});

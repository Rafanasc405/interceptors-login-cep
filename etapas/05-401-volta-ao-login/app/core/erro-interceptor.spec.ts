import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { erroInterceptor } from './erro-interceptor';
import { API_URL } from './api';

describe('erroInterceptor', () => {
  let http: HttpClient;
  let controle: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([erroInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    controle = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);
  });

  afterEach(() => {
    controle.verify();
    localStorage.removeItem('token');
  });

  it('401: apaga o token, manda para /entrar e devolve o erro', () => {
    localStorage.setItem('token', 'inventado');
    let status = -1;
    http.get(`${API_URL}/auth/me`).subscribe({ error: (e: HttpErrorResponse) => status = e.status });

    controle.expectOne(`${API_URL}/auth/me`)
      .flush({ message: 'Invalid/Expired Token!' }, { status: 401, statusText: 'Unauthorized' });

    expect(localStorage.getItem('token')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/entrar']);
    expect(status).toBe(401);
  });

  it('400 (senha errada): não mexe em nada, só devolve o erro', () => {
    let status = -1;
    http.post(`${API_URL}/auth/login`, {}).subscribe({ error: (e: HttpErrorResponse) => status = e.status });

    controle.expectOne(`${API_URL}/auth/login`)
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(router.navigate).not.toHaveBeenCalled();
    expect(status).toBe(400);
  });
});

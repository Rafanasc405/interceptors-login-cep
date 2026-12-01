import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { authInterceptor } from './auth-interceptor';
import { API_URL } from './api';

describe('authInterceptor (etapa 2)', () => {
  let http: HttpClient;
  let controle: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    controle = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controle.verify();
    localStorage.removeItem('token');
  });

  it('põe o token nas chamadas à nossa API', () => {
    localStorage.setItem('token', 'abc');
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controle.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush({});
  });

  it('não põe nada se não houver token', () => {
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controle.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { authInterceptor } from './auth-interceptor';
import { API_URL } from './api';

describe('authInterceptor', () => {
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
    controle.verify();               // nenhuma requisição esquecida
    localStorage.removeItem('token');
  });

  it('põe o token nas chamadas à nossa API', () => {
    localStorage.setItem('token', 'abc');
    http.get(`${API_URL}/eventos`).subscribe();

    const req = controle.expectOne(`${API_URL}/eventos`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush([]);
  });

  it('não põe nada se não houver token', () => {
    http.get(`${API_URL}/eventos`).subscribe();

    const req = controle.expectOne(`${API_URL}/eventos`);
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush([]);
  });

  it('não manda o token para outro site', () => {
    localStorage.setItem('token', 'abc');
    http.get('https://viacep.com.br/ws/40000000/json').subscribe();

    const req = controle.expectOne('https://viacep.com.br/ws/40000000/json');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });
});

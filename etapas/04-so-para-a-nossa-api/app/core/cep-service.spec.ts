import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CepService, Endereco } from './cep-service';
import { authInterceptor } from './auth-interceptor';

const URL_CEP = 'https://viacep.com.br/ws/40140110/json/';

describe('CepService', () => {
  let servico: CepService;
  let controle: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    servico = TestBed.inject(CepService);
    controle = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controle.verify();
    localStorage.removeItem('token');
  });

  it('tira o traço e traduz a resposta para o nosso Endereco', () => {
    let resultado = null as Endereco | null;
    servico.buscar('40140-110').subscribe(e => resultado = e);

    controle.expectOne(URL_CEP).flush({
      logradouro: 'Avenida Sete de Setembro', bairro: 'Barra', localidade: 'Salvador', uf: 'BA'
    });

    expect(resultado).toEqual({ rua: 'Avenida Sete de Setembro', bairro: 'Barra', cidade: 'Salvador', uf: 'BA' });
  });

  it('CEP inexistente: o ViaCEP responde 200 com erro "true", e o serviço devolve null', () => {
    let resultado = undefined as Endereco | null | undefined;
    servico.buscar('99999999').subscribe(e => resultado = e);

    controle.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });

    expect(resultado).toBeNull();
  });

  it('não manda o nosso token para o ViaCEP', () => {
    localStorage.setItem('token', 'abc');
    servico.buscar('40140110').subscribe();

    const req = controle.expectOne(URL_CEP);
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({ logradouro: '', bairro: '', localidade: '', uf: 'BA' });
  });
});

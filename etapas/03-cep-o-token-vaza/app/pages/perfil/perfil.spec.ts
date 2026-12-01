import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Perfil } from './perfil';

describe('Perfil · CEP automático', () => {
  let tela: Perfil;
  let controle: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Perfil],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    });
    tela = TestBed.createComponent(Perfil).componentInstance;   // sem detectChanges: ngOnInit não roda
    controle = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controle.verify());

  it('com 7 dígitos, nenhuma chamada sai', () => {
    tela.aoDigitarCep('40140-11');
    controle.expectNone(() => true);
  });

  it('no oitavo dígito, busca e mostra o endereço', () => {
    tela.aoDigitarCep('40140-110');
    controle.expectOne('https://viacep.com.br/ws/40140110/json/').flush({
      logradouro: 'Avenida Sete de Setembro', bairro: 'Barra', localidade: 'Salvador', uf: 'BA'
    });
    expect(tela.endereco()?.cidade).toBe('Salvador');
  });

  it('token inventado: guarda o falso e pede o perfil de novo', () => {
    tela.usarTokenInventado();

    expect(localStorage.getItem('token')).toBe('inventado');
    controle.expectOne('https://dummyjson.com/auth/me')
      .flush({ message: 'Invalid/Expired Token!' }, { status: 401, statusText: 'Unauthorized' });
    expect(tela.erroPerfil()).toBe('Não foi possível carregar o perfil.');
    localStorage.removeItem('token');
  });

  it('CEP inexistente: "CEP não encontrado."', () => {
    tela.aoDigitarCep('99999999');
    controle.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });
    expect(tela.mensagemCep()).toBe('CEP não encontrado.');
  });
});

import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, provideRouter, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { perfilGuard } from './perfil-guard';

describe('perfilGuard', () => {
  const rodar = () => TestBed.runInInjectionContext(
    () => perfilGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));

  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] }));
  afterEach(() => localStorage.removeItem('token'));

  it('com token: deixa entrar', () => {
    localStorage.setItem('token', 'abc');
    expect(rodar()).toBeTrue();
  });

  it('sem token: desvia para /entrar', () => {
    const r = rodar() as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(r)).toBe('/entrar');
  });
});

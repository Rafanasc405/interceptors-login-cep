import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient()]
    }).compileComponents();
  });

  afterEach(() => localStorage.removeItem('token'));

  it('mostra "sem token" quando ninguém entrou', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.status').textContent).toContain('sem token');
  });

  it('mostra "com token" depois do login', () => {
    localStorage.setItem('token', 'abc');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.status').textContent).toContain('com token');
  });
});

import { Routes } from '@angular/router';
import { Entrar } from './pages/entrar/entrar';
import { Perfil } from './pages/perfil/perfil';
import { perfilGuard } from './core/perfil-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'entrar', pathMatch: 'full' },
  { path: 'entrar', component: Entrar },
  { path: 'perfil', component: Perfil, canActivate: [perfilGuard] },
  { path: '**', redirectTo: 'entrar' }          // URL desconhecida: volta para o login
];

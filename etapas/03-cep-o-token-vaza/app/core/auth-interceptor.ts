import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth-service';

// ETAPA 2: porteiro ingênuo. Põe o token em TODA chamada.
// Funciona... até a etapa 3 mostrar o problema.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Tem crachá?
  const token = inject(AuthService).token();

  if (!token) {
    return next(req);                  // passa como veio
  }

  // sim: cópia com o crachá
  const comToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
  return next(comToken);
};

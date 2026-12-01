# Etapa 5 · Quando o crachá vence: 401 volta ao login

**Slide 8.**

## O que mudou
- `core/erro-interceptor.ts` (novo): na volta, se o status for 401, apaga o token e navega para `/entrar`. Sempre devolve o erro com `throwError`.
- `app.config.ts`: `withInterceptors([authInterceptor, erroInterceptor])`.

## Para digitar ao vivo
```bash
ng g interceptor core/erro
```
```ts
const auth = inject(AuthService);      // inject sempre no topo
const router = inject(Router);

return next(req).pipe(
  catchError((erro: HttpErrorResponse) => {
    if (erro.status === 401) {
      auth.sair();
      router.navigate(['/entrar']);
    }
    return throwError(() => erro);
  })
);
```
Se quiser mostrar o `NG0203`: mova um `inject()` para dentro do `catchError`. Compila, e só quebra quando o 401 acontece.

## O que mostrar
- **Usar token inventado** → 401 → o app volta **sozinho** para o login, e o cabeçalho passa a "sem token".
- Senha errada no login (400) continua mostrando a mensagem, **sem** redirecionar: o porteiro só cuida do 401.
- Nenhum componente mudou nesta etapa.

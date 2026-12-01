# Etapa 2 · O porteiro (ainda ingênuo)

**Slide 5** (o porteiro), só com a pergunta 1.

## O que mudou
- `core/auth-interceptor.ts` (novo): se tem token, manda uma cópia (`req.clone`) com `Authorization: Bearer <token>`.
- `app.config.ts`: `provideHttpClient(withInterceptors([authInterceptor]))`.

## Para digitar ao vivo
```bash
ng g interceptor core/auth
```
Mostre que o CLI entrega só `return next(req);`. Depois escreva:
```ts
const token = inject(AuthService).token();
if (!token) {
  return next(req);
}
const comToken = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
return next(comToken);
```
E registre no `app.config.ts`. Mostre antes que, **sem registrar**, nada muda e não há erro.

## O que mostrar
- Recarregue o perfil: **"Olá, Rafael Johnson"**. `GET auth/me` → **200**, e em Request Headers aparece `Authorization: Bearer eyJ…`.
- Repare que antes do `auth/me` aparece uma chamada `OPTIONS` (204): é o navegador perguntando ao servidor se pode mandar o header `Authorization` (CORS).
- **Usar token inventado** → `auth/me` sai com `Bearer inventado` → **401**. O porteiro mandou o falso sem questionar; quem conferiu foi o servidor. O app fica parado na tela com o erro (ainda não tratamos o 401).

## Pergunta para a turma
"Este porteiro põe o crachá em **toda** chamada. Tem algum problema nisso?" Guarde a resposta para a etapa 3.

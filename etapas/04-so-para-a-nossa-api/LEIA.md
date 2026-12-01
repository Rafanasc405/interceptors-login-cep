# Etapa 4 · Só para a nossa API

**Slide 5** completo (a pergunta 2 do porteiro).

## O que mudou
Só o `core/auth-interceptor.ts`:
```ts
const token = inject(AuthService).token();
const ehNossaApi = req.url.startsWith(API_URL);     // ← novo

if (!token || !ehNossaApi) {                         // ← mudou
  return next(req);
}
```

## O que mostrar
- Busque `40140-110` de novo: a chamada do ViaCEP sai **sem** `Authorization` (e sem o `OPTIONS` antes).
- A do `auth/me` continua **com** o header.
- Este é o "print que prova tudo" da folha da atividade: `auth/me` com, ViaCEP sem.
- **Usar token inventado** → 401 e o app continua parado com "Não foi possível carregar o perfil." → etapa 5.

## Pergunta para a turma
"Se o token vencer no meio do uso, o que a pessoa vê?" Uma tela de erro sem saída. → etapa 5.

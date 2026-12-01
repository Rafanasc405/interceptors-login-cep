# Etapa 1 · Login, mas ainda sem porteiro

**Slides 3 e 4** (o token; a chamada de login).

## O que tem
- `core/auth-service.ts`: `entrar()` faz `POST /auth/login` e guarda o `accessToken` com `tap`; `perfil()` faz `GET /auth/me`.
- `pages/entrar` e `pages/perfil` (sem CEP ainda).
- `app.config.ts`: `provideHttpClient()` **sem** interceptor.

## O que mostrar (Network aberto)
1. Senha errada → `POST auth/login` **400** → "Usuário ou senha inválidos."
2. Senha certa → **200**. Abra a resposta: `accessToken`. Application → Local Storage → `token`. O cabeçalho do app diz "com token".
3. A tela de perfil diz **"Não foi possível carregar o perfil."** → `GET auth/me` **401**, e em Request Headers **não tem** `Authorization`.

## Pergunta para a turma
"O token está guardado. Por que o servidor diz que não recebeu?"
Resposta: guardar não é mandar. Ninguém pôs o token na requisição. → etapa 2.

## De onde vem o token e o nome (se perguntarem)
- O usuário `emilys` é um **usuário de teste do DummyJSON** (que se chama Emily; o app exibe "Rafael" no lugar, ver `AuthService.perfil()`), que tem um banco falso com 208 pessoas (`https://dummyjson.com/users`). `michaelw` / `michaelwpass` também funciona.
- Quem **gera** o token é o **servidor**, no login: confere usuário e senha no banco dele e devolve um **JWT** assinado. O Angular nunca cria token: só guarda e manda.
- Cole o token em https://jwt.io (ou decodifique o meio dele em Base64) e mostre as três partes:
  - cabeçalho: `{"alg":"HS256","typ":"JWT"}`
  - conteúdo: `{"id":1,"username":"emilys","firstName":"Emily",...,"iat":…,"exp":…}` → vale **60 minutos** (`exp - iat = 3600`)
  - assinatura: só o servidor sabe gerar, porque só ele tem a chave secreta.
- No `GET /auth/me`, o servidor confere a assinatura, lê o `id` de dentro do token e devolve a pessoa do banco. Por isso o token inventado dá 401: não tem assinatura válida.
- **Lição de segurança:** o conteúdo do JWT é legível por qualquer um. Nunca ponha senha ou dado sensível nele.

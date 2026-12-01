# Interceptors · Login e CEP

Exemplo da aula `aulas/novas/10-interceptors.html`. Três chamadas de verdade e dois interceptors:

| Chamada | Para onde | Leva o token? |
|---|---|---|
| 1 · Login | `POST https://dummyjson.com/auth/login` | não (é ela que entrega o token) |
| 2 · Perfil | `GET https://dummyjson.com/auth/me` | **sim** |
| 3 · CEP | `GET https://viacep.com.br/ws/<cep>/json/` | **nunca** (outro site) |

- **DummyJSON**: API pública de treino com login real. Usuário `emilys`, senha `emilyspass`.
- **ViaCEP**: base de CEPs dos Correios, grátis e sem cadastro. (A API oficial dos Correios exige contrato.)

Não precisa de backend: as duas APIs são públicas. **Precisa de internet.**

## Rodar

```bash
npm install      # só na primeira vez (já vem instalado)
npm start        # abre em http://localhost:4200
npm test         # 19 testes, sem internet (HttpTestingController)
```

## Mostrar ao vivo, em etapas

Deixe o `npm start` rodando num terminal e, em outro, troque de etapa. A tela recarrega sozinha.

```bash
npm run etapa        # lista as etapas
npm run etapa 1      # começa do zero
```

| Etapa | O que entra | O que a turma vê |
|---|---|---|
| 1 | login + perfil, **sem interceptor** | login dá 200, mas o perfil dá **401**: o token está guardado e não vai |
| 2 | `authInterceptor` ingênuo (token em tudo) | perfil funciona |
| 3 | busca de CEP | o CEP funciona, mas o token **vaza para o ViaCEP** (veja no Network) |
| 4 | pergunta 2: "é a nossa API?" | o vazamento some |
| 5 | `erroInterceptor` | token inventado volta sozinho para o login |
| 6 | guard (versão final) | `/perfil` sem token nem abre |

Cada etapa tem um `etapas/NN-…/LEIA.md` com o código para digitar ao vivo, o que mostrar e a pergunta para a turma.

**Atenção:** `npm run etapa` **substitui todo o `src/app`**. O que você digitar ao vivo em `src/app` se perde na próxima troca. As etapas originais ficam intactas em `etapas/`. Para terminar, `npm run etapa 6` devolve a versão final.

Antes de trocar de etapa, clique em **Sair** (ou limpe o Local Storage), para cada etapa começar sem token.

## Onde está cada coisa

```
src/app/
  core/
    api.ts                 API_URL (troque pelo Spring no projeto de vocês)
    auth-service.ts        chamada 1 (login) e 2 (perfil)
    cep-service.ts         chamada 3 (ViaCEP), traduz o DTO, trata {"erro":"true"}
    auth-interceptor.ts    na IDA: põe o token só nas chamadas à nossa API
    erro-interceptor.ts    na VOLTA: 401 apaga o token e volta para /entrar
    perfil-guard.ts        sem token, /perfil desvia para /entrar
  pages/
    entrar/                tela de login
    perfil/                perfil + busca de CEP + painel do professor
  app.config.ts            withInterceptors([authInterceptor, erroInterceptor])
```

## Roteiro de demonstração (com o DevTools aberto na aba Network)

| Slide | O que fazer | O que mostrar |
|---|---|---|
| 2 | Abrir o app e percorrer as telas | as três chamadas da tabela acima |
| 4 · Login | Trocar a senha e clicar em Entrar | `400 Invalid credentials` e a mensagem na tela |
| 4 · Login | Senha certa | `200` com `accessToken`; Application → Local Storage → `token`; o cabeçalho muda para "com token" |
| 5 · Porteiro | Clicar na chamada `auth/me` | Request Headers → `Authorization: Bearer eyJ…` |
| 6 · Perfil | Comentar o `authInterceptor` em `app.config.ts`, entrar de novo | `auth/me` sai **sem** header, dá `401`, e o `erroInterceptor` volta para o login |
| 6 · Perfil | Descomentar. No painel, **Usar token inventado** | o header vai com `Bearer inventado`, o servidor responde `401`, o app volta para o login |
| 7 · CEP | Digitar `40140-110` | chamada ao ViaCEP **sem** `Authorization`; endereço na tela |
| 7 · CEP | Digitar `99999-999` | status `200` com `{"erro":"true"}` → "CEP não encontrado." |
| 7 · CEP | Digitar `4014011` e clicar em Buscar | `400` → "CEP inválido ou serviço fora do ar." |
| 8 · 401 | Repetir o token inventado | volta sozinho para `/entrar`, token apagado |

## Antes da aula

As duas APIs são de terceiros. Abra o app uma vez antes da aula e faça o login e um CEP para confirmar que estão no ar. Se o DummyJSON trocar o usuário de teste, veja https://dummyjson.com/docs/auth.

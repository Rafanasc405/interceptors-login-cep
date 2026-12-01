# Etapa 6 · Versão final (desafio da folha)

Igual ao projeto entregue. Use para fechar a aula ou para responder ao desafio.

## O que mudou
- `core/perfil-guard.ts` (novo): sem token, `/perfil` desvia para `/entrar` (`createUrlTree`).
- `app.routes.ts`: `canActivate: [perfilGuard]` no perfil.

## O que mostrar
- Clique em **Sair** e digite `/perfil` na barra de endereço: volta para o login sem nem chamar o servidor.
- Grave um token inventado pelo console (`localStorage.setItem('token','x')`) e entre em `/perfil`: o guard **deixa passar** (ele só vê que existe um token), o servidor responde 401 e o `erroInterceptor` devolve ao login.

## A frase para fechar
O guard esconde a tela, o interceptor carrega o crachá, e **quem protege de verdade é o servidor**.

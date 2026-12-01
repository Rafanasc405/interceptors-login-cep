# Etapa 3 · O CEP dos Correios, e o token vaza

**Slide 7** (chamada 3). O "erro de propósito" da aula.

## O que mudou
- `core/cep-service.ts` (novo): chama `https://viacep.com.br/ws/<cep>/json/`, traduz o DTO e devolve `null` quando vem `{"erro":"true"}`.
- `pages/perfil`: ganhou a busca de CEP (dispara sozinha no 8º dígito).
- O `authInterceptor` **continua o da etapa 2**.

## O que mostrar
1. Digite `40140-110` → "Avenida Sete de Setembro, Barra · Salvador/BA". **Funciona.**
2. Agora abra a chamada do `viacep.com.br` no Network → Request Headers: **`Authorization: Bearer eyJ…`**. O nosso token foi entregue a outro site.
3. Note também o `OPTIONS` antes dela: o header extra obrigou o navegador a pedir permissão ao ViaCEP.
4. Digite `99999-999` → status **200** com `{"erro":"true"}` → "CEP não encontrado." (a pegadinha do slide 7).

## Pergunta para a turma
"Funcionou e não deu erro nenhum. Então está certo?"
Não: o crachá da UNIJORGE foi mostrado na portaria de outro prédio. O defeito é silencioso, e por isso é perigoso. → etapa 4.

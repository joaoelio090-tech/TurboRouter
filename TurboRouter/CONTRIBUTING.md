# Contribuindo com o TurboRouter

Obrigado por ajudar! Este guia explica como rodar o projeto, o que aceitamos e como enviar mudanças.

## Ambiente

- Node.js 18 ou superior.
- Clone o repositório e rode `npm start`. Acesse http://localhost:2942.
- Não há build nem dependências. Edite os arquivos e recarregue a página.
- Para testes com dados limpos, apague `data/` (recria a senha padrão 12345678 na próxima execução).

## Estrutura e convenções

- **`server.js`**: backend sem dependências externas. Use apenas módulos nativos do Node.
- **`public/`**: painel em HTML, CSS e JavaScript puros, sem frameworks.
- **`public/catalog.js`**: catálogo de provedores. Cada entrada deve ter `id`, `name`, `category` (`paid`, `recurring`, `renewable`, `trial`, `keyless` ou `local`), `baseUrl`, `compat` (`openai`, `partial` ou `none`) e `offer`/`limits` com as fontes oficiais.
- Mantenha o `id` de cada provedor estável. Ele é gravado nas conexões e combos dos usuários.

## Adicionando um provedor

1. Confirme que a API oferece `POST {baseUrl}/chat/completions` no formato OpenAI. Se não oferecer, use `compat: "none"`.
2. Acrescente uma entrada em `public/catalog.js`, com link oficial para a chave e a documentação.
3. Se a URL base tiver partes variáveis, use placeholders como `{region}` e marque `requiresAccountId: true`. O roteador não usa URLs com `{`.
4. Não invente limites. Se a informação não estiver na fonte oficial, deixe o campo vazio e diga isso em `notes`.

## Adicionando um agente

Edite o array `AGENTS` em `public/app.js`, com `name`, `how` e `code`. Use os marcadores `{ENDPOINT}`, `{KEY}` e `{COMBO}`. Se o agente exigir o formato Anthropic nativo, diga isso claramente em `how`.

## Padrões de código

- JavaScript moderno (ES2020+), `'use strict'` e nomes em inglês no código. Textos da interface em português do Brasil.
- Valide toda entrada do usuário no servidor. Nunca confie no navegador.
- Nunca grave chaves de API em texto puro. Use `encrypt`/`decrypt` do `server.js`.
- Não registre chaves nem tokens em logs.
- Rode `node --check server.js` e `node --check public/app.js` antes de enviar.

## Segurança

Se encontrar uma vulnerabilidade, **não abra uma issue pública**. Envie os detalhes em privado para o mantenedor. Pontos sensíveis: autenticação, criptografia das chaves dos provedores, validação de entrada e vazamento de chaves nas respostas da API.

## Enviando uma mudança

1. Crie uma branch a partir da principal, com nome descritivo (ex.: `feat/combo-drag`, `fix/timeout-stream`).
2. Faça commits pequenos, com mensagens no imperativo (ex.: "Adiciona timeout por passo do combo").
3. Descreva no pull request o problema, a solução e como testar.
4. Inclua testes manuais: o que você rodou e o resultado esperado.

## Relatando bugs

Abra uma issue com: versão do Node, sistema operacional, passos para reproduzir, resultado obtido e resultado esperado. Se envolver um provedor, diga qual e se a chave é válida (sem colar a chave).

## Licença

Ao contribuir, você concorda que sua contribuição será distribuída sob a licença do projeto.

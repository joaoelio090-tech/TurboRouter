# Contribuindo com o TurboRouter

Obrigado por ajudar. Este guia explica como rodar o projeto, o que aceitamos e como enviar mudanças. Antes de começar, leia o README.md e o STATUS.md.

## Ambiente

- Node.js 18 ou superior.
- Clone o repositório e rode `npm start`. Acesse http://localhost:2942.
- Não há build nem dependências externas. Edite os arquivos e recarregue a página.
- Para testar com dados limpos, apague `data/`. A senha volta a ser 12345678 na próxima execução.

## Estrutura

- `server.js`: backend em Node puro. Use apenas módulos nativos.
- `public/index.html`, `public/styles.css`, `public/app.js`: painel em JavaScript puro, sem frameworks.
- `public/catalog.js`: catálogo de provedores. É um arquivo gerado. Prefira editar a entrada específica, mantendo o formato.
- `public/logos/`: logos dos provedores e dos agentes (PNG, 256 px ou mais).
- `install.ps1` e `install.bat`: instaladores para Windows.
- `STATUS.md`: estado atual. Atualize sempre que mudar algo relevante.

## Convenções

- JavaScript moderno (ES2020+) com `'use strict'`. Nomes de código em inglês. Textos da interface em português do Brasil, com tradução EN quando o texto usa o sistema `T` do `app.js`.
- Valide toda entrada no servidor. Nunca confie no navegador.
- Chaves de provedores só passam por `encrypt()` e `decrypt()`. Nunca grave em texto puro nem registre em logs.
- Não use emojis na interface. Ícones são SVG no objeto `ICONS` do `app.js`.
- Mantenha os arquivos de documentação em sincronia com o código: README para o comportamento, STATUS para o estado.

## Adicionando um provedor

1. Confirme que a API aceita `POST {baseUrl}/chat/completions` no formato OpenAI. Se não aceitar, use `compat: "none"`. Provedores com `none` aparecem como "não roteável" e não entram nos combos. A regra atual é remover esses do catálogo.
2. Adicione a entrada em `public/catalog.js`, com `id` estável, `category` (`paid`, `recurring`, `renewable`, `trial`, `keyless` ou `local`), `baseUrl`, `keyUrl`, `docsUrl`, `offer` e `limits` tirados da fonte oficial.
3. Se a URL base tiver partes variáveis, use placeholders como `{region}` e marque `requiresAccountId: true`. O roteador ignora URLs que ainda têm `{`.
4. Não invente limites. Se a informação não estiver na fonte oficial, deixe o campo vazio e explique em `notes`.
5. Se o provedor funciona sem chave e tem endpoint de chat, adicione o `id` em `KEYLESS_IDS` no `server.js`.
6. Coloque o logo em `public/logos/<id>.png`, se tiver.

## Adicionando um agente

1. Adicione o agente em `AGENTS` no `public/app.js`, com `name`, `how` e `code`. Use os marcadores `{BASE}`, `{ROOT}`, `{KEY}` e `{COMBO}`.
2. Se o agente usa o formato Anthropic, diga isso em `how`. Ele só funciona quando o endpoint `/v1/messages` existir.
3. Se houver domínio oficial, adicione em `AGENT_DOMAINS` para o favicon.
4. Coloque o logo em `public/logos/agent-<nome-em-minusculas>.png`, se tiver.

## Adicionando uma rota

- Rotas do painel: dentro de `api()` no `server.js`. Exigem sessão, exceto `/api/login`.
- Rotas compatíveis com OpenAI: dentro de `openai()`. Exigem chave `sk-tr-...`.
- Qualquer dado novo por usuário deve ir em `user` e ser salvo com `save()`.

## Testando

Não há testes automatizados. Antes de enviar:

- `node --check server.js` e `node --check public/app.js` passam.
- O servidor sobe e mostra a mensagem de inicialização.
- Testes manuais: login, criar combo, gerar chave e chamar `/v1/chat/completions`. Se mexer no fallback, teste com um provedor lento e um rápido.
- Se mexer na interface, abra o painel no navegador e confira as abas afetadas.

Descreva no pull request o que você testou e o resultado.

## Segurança

Não abra issue pública para vulnerabilidades. Envie os detalhes em privado para o mantenedor. Pontos sensíveis: autenticação, criptografia das chaves, validação de entrada e vazamento de chaves em respostas ou logs.

## Enviando uma mudança

1. Crie uma branch a partir da principal, com nome descritivo (ex.: `feat/tokens-export`, `fix/timeout-stream`).
2. Faça commits pequenos, com mensagem no imperativo (ex.: "Adiciona contagem de tokens por modelo").
3. Atualize `STATUS.md` e, se for o caso, o `README.md`.
4. Abra o pull request com o problema, a solução e como testar.

## Relatando bugs

Informe a versão do Node, o sistema operacional, os passos para reproduzir, o resultado obtido e o esperado. Se o bug envolver um provedor, diga qual e se a chave é válida, sem colar a chave.

## Licença

MIT. Ao contribuir, você concorda que sua contribuição será distribuída sob essa licença.

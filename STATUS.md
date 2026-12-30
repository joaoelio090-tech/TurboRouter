# TurboRouter: status do projeto

Atualizado em: 2026-12-30. Para retomar com outra IA ou conta, leia este arquivo e o README.md.

## Pronto
- Servidor local (Node 18+, sem dependências) na porta 2942, só em 127.0.0.1.
- Acesso por senha única (padrão 12345678), troca em Configurações. Sem e-mail e sem cadastro.
- Roteador com combos e fallback: timeout por passo, troca em erro HTTP ou timeout, respostas tardias descartadas.
- Streaming (SSE) com o mesmo fallback. Endpoint OpenAI-compatível em /v1.
- Chaves dos provedores criptografadas (AES-256-GCM). Chaves sk-tr-... guardadas só como hash.
- Configurações de fallback: timeout global (5 s), máximo de tentativas (0 = todos), logs detalhados. Salvas no servidor.
- Catálogo com 137 provedores (não roteáveis removidos). Sem chave já configurados: AI Horde e Pollinations.
- Aba Provedores em blocos: Principais (15), Gratuitos, Trials, Pagos, Locais. Filtro no cabeçalho.
- Aba Tokens: entrada, saída e total por modelo, com barra. Marca "estimado" quando o provedor não informa.
- Aba Agentes com logos e configuração copiável.
- Logos: public/logos/<id>.png; sem arquivo, favicon do domínio; sem favicon, monograma.
- Instaladores: install.ps1 (PowerShell) e install.bat (cmd), com winget para o Node.js.
- Painel escuro com amarelo e verde suave, PT/EN parcial, sem emojis (ícones SVG).

## Em andamento
- Nada. Última entrega: documentação (README, CONTRIBUTING, STATUS).

## Falta fazer
- Subir os arquivos para o GitHub. O assistente não tem acesso de escrita ao repositório.
- Os comandos de instalação só funcionam depois que install.ps1 e install.bat estiverem na branch main.
- Testar o painel num navegador real. Não há testes automatizados.
- Round Robin e múltiplas chaves por provedor (hoje uma chave por provedor; o visual está "Em breve").
- Endpoint Anthropic nativo (/v1/messages). Claude Code depende disso.
- Tradução PT/EN completa (hoje cabeçalho, menu e títulos).
- Limite de tentativas de login.
- Banco em JSON: bom para uso local, não para vários usuários.
- LLM7 não está no catálogo.

## Estrutura (funções principais)
- server.js
  - routeChat(): fallback entre passos do combo, com timeout e descarte de respostas tardias.
  - api(): rotas /api/* do painel. openai(): rotas /v1/*.
  - ensureKeyless(): cria conexões automáticas para provedores sem chave.
  - recordUsage(), streamUsage(), estimateOf(): contagem de tokens.
  - sessionUser(), userByApiKey(): autenticação.
  - settingsOf(), detailOf(): configurações de fallback e logs.
  - encrypt(), decrypt(): criptografia das chaves dos provedores.
  - serveStatic(): arquivos de public/.
- public/app.js
  - icon(), hydrate(), monogram(), logoFor(), logoOf(): ícones e logos.
  - applyLang(), objeto T: textos PT e EN.
  - boot(), setView(), renderCurrent(), refresh().
  - viewEndpoint(), viewProviders(), providerCard(), blockOf(), openProvider(), viewCombos(), comboEditor(), viewAgents(), viewUsage(), viewLogs(), viewSettings(), showPortModal().
  - copyText(), api(), openModal(), closeModal().
- public/index.html: sidebar, cabeçalho, área de conteúdo, modal, toast.
- public/styles.css: tema escuro, componentes, tabela de tokens.
- public/catalog.js: catálogo gerado (137 provedores). Não editar à mão.
- README.md, CONTRIBUTING.md, package.json, .gitignore, install.ps1, install.bat.
- data/: criada na primeira execução (db.json, secret.key). Não vai para o git.

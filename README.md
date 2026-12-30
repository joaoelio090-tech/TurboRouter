# TurboRouter

Roteador local de IA com combos e fallback automático. Você conecta seus provedores de IA (gratuitos, trials, pagos ou locais), monta combos com a ordem que quiser e gera uma chave de API que aponta para esse combo. Quando um modelo demora mais que o tempo limite ou falha, o roteador passa para o próximo. Respostas tardias de tentativas já abandonadas são descartadas, então nunca chegam ao cliente.

Tudo roda no seu computador, na porta 2942, só em localhost.

## Para que serve

- Usar o mesmo endpoint (`http://localhost:2942/v1`) em qualquer app compatível com OpenAI: Cursor, Cline, Aider, Codex CLI e outros.
- Não depender de um único provedor: se o principal cair ou atingir o limite, outro responde.
- Controlar consumo de tokens por modelo.

## Instalação

### Windows, com um comando

PowerShell:

```powershell
irm https://raw.githubusercontent.com/joaoelio090-tech/TurboRouter/main/install.ps1 | iex
```

Prompt de Comando (cmd):

```bat
curl -L -o install.bat https://raw.githubusercontent.com/joaoelio090-tech/TurboRouter/main/install.bat && install.bat
```

O instalador verifica o Node.js (instala pelo winget se faltar), baixa o projeto em `%USERPROFILE%\TurboRouter`, preserva a pasta `data/` de uma instalação anterior e abre o painel.

### Manual (Windows, macOS ou Linux)

Requisito: Node.js 18 ou superior. O projeto não tem dependências externas.

```bash
git clone https://github.com/joaoelio090-tech/TurboRouter.git
cd TurboRouter
npm start
```

Abra http://localhost:2942.

### Primeiro acesso

A senha padrão é `12345678`. Troque em Configurações logo no primeiro acesso. Não há e-mail nem cadastro de conta.

### Para iniciar depois

```bash
cd TurboRouter
npm start
```

Para parar, pressione `Ctrl + C` no terminal.

## Variáveis de ambiente (opcionais)

| Variável | Padrão | Descrição |
|---|---|---|
| `PORT` | `2942` | Porta do servidor |
| `HOST` | `127.0.0.1` | Interface de escuta. Mantenha em localhost |
| `TURBO_SECRET` | gerado em `data/secret.key` | Segredo para criptografar as chaves dos provedores |

Para trocar a porta no Windows: `set PORT=3000 && npm start`. No macOS/Linux: `PORT=3000 npm start`. O painel tem um modal com esses comandos.

## Como usar

1. Em **Provedores**, escolha um provedor, cole a chave de API, confira a URL base, salve e clique em **Buscar modelos**. Provedores sem chave já aparecem configurados.
2. Em **Combos**, crie um combo, adicione modelos na ordem de tentativa e salve.
3. Em **Endpoint & Chave**, gere uma chave ligada ao combo. Ela é mostrada uma única vez.
4. Em **Agentes**, copie a configuração do seu app, com a URL e a chave.
5. Em **Tokens**, acompanhe o consumo por modelo.
6. Em **Logs**, veja qual provedor respondeu e as tentativas que falharam.

Exemplo de chamada:

```bash
curl http://localhost:2942/v1/chat/completions \
  -H "Authorization: Bearer sk-tr-SUA_CHAVE" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"oi"}]}'
```

A resposta traz `X-TurboRouter-Provider` e `X-TurboRouter-Model`, que informam quem respondeu. Se todos os provedores do combo falharem, a resposta é HTTP 502 com a lista de tentativas.

## Como funciona o fallback

1. A requisição chega com uma chave `sk-tr-...`, que identifica o combo.
2. Para cada passo, na ordem, o roteador envia a requisição ao provedor com o tempo limite (padrão 5 s, ajustável em Configurações).
3. Erro HTTP, falha de rede ou tempo esgotado: a tentativa é abortada e o próximo passo começa.
4. Só a tentativa que responde no prazo é entregue ao cliente. As anteriores foram abortadas, então respostas tardias são descartadas.
5. Em Configurações, dá para limitar o número de tentativas e ligar ou desligar os logs detalhados.

No streaming, o prazo vale para o primeiro pedaço da resposta. Depois disso, o stream segue até o fim.

## Configurações

- **Fallback:** tempo limite global, máximo de tentativas e logs detalhados.
- **Senha:** troca da senha de acesso.
- **Sessão:** sair do painel.

## Provedores

O catálogo (`public/catalog.js`) tem 137 provedores, em blocos no painel:

- **Principais:** os mais usados (Anthropic, Google Gemini, Groq, Cloudflare Workers AI, NVIDIA NIM, Cohere, Pollinations, Inferbase, Mistral, OpenRouter, OpenAI, DeepSeek, Cerebras, xAI e Perplexity).
- **Gratuitos, Trials, Pagos e Locais:** os demais, agrupados por tipo.

Provedores marcados como "Não roteável" não têm API compatível com chat OpenAI e não são usados nos combos. Eles foram removidos do catálogo.

Limites de cota, ofertas e URLs vêm dos dados do catálogo e mudam com frequência. Confirme sempre no site oficial de cada provedor.

## Logos

O painel procura, nesta ordem:

1. `public/logos/<id>.png`, para logo oficial. Use PNG de 256 px ou mais, fundo transparente.
2. O favicon do site oficial.
3. Um monograma com as iniciais.

A lista de nomes de arquivo esperados está em `public/logos/README.md`.

## Tokens

A aba Tokens mostra entrada, saída e total por modelo. Os valores vêm do campo `usage` das respostas dos provedores. Quando o provedor não informa o consumo, o TurboRouter estima pelo tamanho do texto e marca o modelo como "estimado". Dá para zerar a contagem pelo próprio painel.

## Agentes

A aba Agentes traz a configuração pronta para Claude Code, Codex CLI, DeepSeek, Harness, Qoder, Cursor, Antigravity, OpenClaw, Cline, Roo Code, Kilo Code, Aider, OpenCode, Gemini CLI, Windsurf e Continue.

Limitação: o Claude Code usa o formato Anthropic nativo (`/v1/messages`), que ainda não existe no TurboRouter. Por enquanto só funciona com clientes OpenAI-compatíveis.

## API

Painel (`/api/*`, exige `Authorization: Bearer <token da sessão>`):

| Método | Rota | Função |
|---|---|---|
| POST | `/api/login` | Entrar com a senha |
| POST | `/api/logout` | Encerrar a sessão |
| GET | `/api/me` | Dados da sessão |
| POST | `/api/password` | Trocar a senha |
| GET | `/api/state` | Conexões, combos, chaves, configurações e catálogo |
| PUT | `/api/connections/:id` | Salvar chave, URL base e ativação |
| DELETE | `/api/connections/:id` | Remover conexão |
| POST | `/api/connections/:id/models` | Buscar modelos no provedor |
| PUT | `/api/connections/:id/models` | Desativar modelos |
| POST / PUT / DELETE | `/api/combos` e `/api/combos/:id` | Criar, editar e apagar combos |
| POST / PUT / DELETE | `/api/keys` e `/api/keys/:id` | Gerar, vincular e revogar chaves |
| GET / PUT | `/api/settings` | Configurações de fallback |
| GET / DELETE | `/api/usage` | Consumo de tokens e zerar contagem |
| GET | `/api/logs` | Últimas requisições |

Compatível com OpenAI (`Authorization: Bearer sk-tr-...`):

| Método | Rota | Função |
|---|---|---|
| GET | `/v1/models` | Lista o combo da chave como modelo |
| POST | `/v1/chat/completions` | Chat, com ou sem streaming, com fallback |

## Segurança

- A senha é guardada com scrypt, nunca em texto puro.
- As chaves dos provedores são criptografadas com AES-256-GCM em `data/db.json`. A chave de criptografia fica em `data/secret.key`, ou na variável `TURBO_SECRET`.
- As chaves `sk-tr-...` são mostradas uma vez e guardadas só como hash SHA-256.
- O servidor escuta só em 127.0.0.1 por padrão.

Limitação conhecida: não há limite de tentativas de login.

## Estrutura do projeto

```
TurboRouter/
├─ server.js            servidor HTTP, API do painel, autenticação e roteador
├─ package.json
├─ install.ps1          instalador para PowerShell
├─ install.bat          instalador para cmd
├─ README.md            este arquivo
├─ CONTRIBUTING.md      como contribuir
├─ STATUS.md            estado atual, pendências e funções principais
├─ .gitignore
├─ data/                criada na execução: db.json e secret.key (fora do git)
└─ public/
   ├─ index.html        estrutura do painel
   ├─ styles.css        visual
   ├─ app.js            lógica do painel
   ├─ catalog.js        catálogo de provedores
   └─ logos/            logos opcionais dos provedores e agentes
```

## Para retomar o projeto com outra IA ou conta

1. Leia `STATUS.md`: ele lista o que está pronto e o que falta.
2. Leia este README para entender o comportamento esperado.
3. Antes de mudar código, atualize `STATUS.md`.
4. Ao enviar arquivos, envie a versão completa de cada arquivo alterado.
5. Rode `node --check server.js` e `node --check public/app.js` antes de entregar.

## Solução de problemas

- **Porta 2942 ocupada:** outro programa está usando a porta. Troque com a variável `PORT`.
- **Erro "Cannot find module './public/catalog.js'":** a pasta `public/` está incompleta. Confira se `catalog.js` está lá.
- **Painel não abre:** confirme que o terminal mostra "TurboRouter rodando em http://localhost:2942" e que o endereço está correto.
- **Provedor "Falhou" nos logs:** confira a chave, a URL base e se o modelo existe no provedor. Abra o provedor no painel e use "Buscar modelos" para conferir a conexão.
- **Node.js muito antigo:** precisa de versão 18 ou superior.

## Licença

MIT. Veja CONTRIBUTING.md para como contribuir.

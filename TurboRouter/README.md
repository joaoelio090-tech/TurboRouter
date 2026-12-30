# ⚡ TurboRouter

Roteador local de IA com **combos e fallback automático**. Você conecta seus provedores (gratuitos, pagos ou locais), monta combos com a ordem que quiser e gera uma **API key** que aponta para o combo. O TurboRouter tenta o primeiro modelo; se ele demorar mais que o tempo limite ou falhar, passa para o próximo. Respostas tardias de tentativas já abandonadas são descartadas, para nunca aparecerem no cliente.

## Recursos

- **Acesso protegido por senha**, guardada com scrypt. Sem e-mail e sem cadastro de conta.
- **143 provedores** no catálogo, separados em **Pagos**, **Gratuitos** e **Locais**.
- **Combos** com ordem livre, tempo limite por provedor (padrão 5 s) e fallback em erro ou timeout.
- **Streaming** (SSE) com o mesmo fallback, aplicado ao primeiro pedaço da resposta.
- **Chaves de API** (`sk-tr-…`) vinculadas a um combo. A chave é mostrada uma única vez e guardada só como hash.
- **Chaves dos provedores criptografadas** em disco (AES-256-GCM).
- **Aba Agentes** com a configuração pronta para Claude Code, Codex, DeepSeek, Harness, Qoder, Cursor, Antigravity, OpenClaw, Cline, Kilo Code, Aider, OpenCode e outros.
- **Logs** das últimas requisições, com provedor vencedor e tentativas.
- Roda **só no localhost**, na porta **2942**.

## Instalação

Requisitos: **Node.js 18 ou superior**. Nada mais para instalar, o projeto não usa dependências externas.

```bash
git clone <url-do-repositorio> turborouter
cd turborouter
npm start
```

Abra **http://localhost:2942**.

### Primeiro acesso

Abra o painel e digite a senha padrão: **`12345678`**.

Troque a senha em **Configurações** logo no primeiro acesso. Não há e-mail nem cadastro de conta.

### Variáveis de ambiente (opcionais)

| Variável | Padrão | Descrição |
|---|---|---|
| `PORT` | `2942` | Porta do servidor |
| `HOST` | `127.0.0.1` | Interface de escuta. Mantenha em localhost, a menos que saiba o que está fazendo |
| `TURBO_SECRET` | gerado em `data/secret.key` | Segredo usado para criptografar as chaves dos provedores |

## Como usar

1. **Provedores:** abra um provedor, cole a chave, confirme a URL base, salve e clique em **Buscar modelos**.
2. **Combos:** crie um combo, adicione modelos na ordem de tentativa e defina o tempo limite.
3. **Endpoint & Chave:** gere uma chave vinculada ao combo e copie o valor. Ele não será mostrado de novo.
4. **Agentes:** copie a configuração do seu agente, com a base URL e a chave.

Qualquer cliente OpenAI-compatível funciona assim:

```bash
curl http://localhost:2942/v1/chat/completions \
  -H "Authorization: Bearer sk-tr-SUA_CHAVE" \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"oi"}]}'
```

A resposta traz os cabeçalhos `X-TurboRouter-Provider` e `X-TurboRouter-Model`, que dizem qual provedor respondeu.

Quando todos os provedores do combo falham, a resposta é HTTP 502 com a lista de tentativas.

## Como funciona o fallback

1. A requisição chega com a chave `sk-tr-…`, que identifica o combo.
2. Para cada passo, na ordem, o roteador envia a requisição ao provedor com o timer de `timeoutMs`.
3. Se houver erro HTTP, falha de rede ou timeout, o timer é abortado e o próximo passo começa.
4. Só a tentativa que responde no prazo é entregue ao cliente. Tentativas anteriores já foram abortadas, então qualquer resposta tardia delas é descartada.

## Estrutura

```
turborouter/
├─ server.js          servidor HTTP, API do painel, autenticação e roteador
├─ public/
│  ├─ index.html      painel
│  ├─ app.js          lógica do painel
│  ├─ styles.css      visual
│  └─ catalog.js      catálogo de provedores (gerado)
├─ data/              banco JSON e segredo (criado na primeira execução, fora do git)
├─ package.json
├─ README.md
└─ CONTRIBUTING.md
```

## Aviso

Os limites de cota, ofertas e URLs vêm do catálogo e podem mudar a qualquer momento. Confira sempre no site oficial de cada provedor. Algumas APIs listadas não são compatíveis com o formato de chat OpenAI e aparecem como "não roteável".

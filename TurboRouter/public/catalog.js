/* TurboRouter — catálogo de provedores (gratuitos, pagos e locais).
 * UMD: window.TURBO_CATALOG no navegador, module.exports no Node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TURBO_CATALOG = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return {
 "version": "1.0.0",
 "updatedAt": "2026-12-30",
 "counts": {
  "total": 143,
  "models": 629,
  "byCategory": {
   "recurring": 64,
   "keyless": 2,
   "trial": 19,
   "renewable": 4,
   "paid": 43,
   "local": 11
  }
 },
 "categoryInfo": {
  "recurring": {
   "label": "Recorrente",
   "short": "Recorrente",
   "description": "Oferta gratuita que se renova (diária/mensal) ou é permanente."
  },
  "trial": {
   "label": "Trial / crédito",
   "short": "Trial",
   "description": "Crédito ou teste único que pode acabar e não se renova."
  },
  "paid": {
   "label": "Pago",
   "short": "Pago",
   "description": "Sem camada gratuita permanente: pay-as-you-go com créditos."
  },
  "keyless": {
   "label": "Sem chave",
   "short": "Sem chave",
   "description": "Funciona sem cadastro ou API key, sujeito a limites públicos."
  },
  "local": {
   "label": "Local",
   "short": "Local",
   "description": "Roda no seu computador ou servidor; sem custo de API."
  },
  "renewable": {
   "label": "Renovável",
   "short": "Renovável",
   "description": "Cota gratuita que se renova periodicamente."
  }
 },
 "providers": [
  {
   "id": "aethercomputee",
   "name": "AetherComputee",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.aethercomputee.com/v1",
   "keyUrl": "https://aethercomputee.com/",
   "website": "https://aethercomputee.com/",
   "docsUrl": "https://aethercomputee.com/docs",
   "offer": "Gateway serverless com cota diária gratuita em modelos selecionados e descoberta automática via GET /v1/models.",
   "limits": "",
   "notes": "Suporta streaming SSE e importação direta em ferramentas como Cline, Cursor e LiteLLM.",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.4",
     "name": "glm-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mimo-2.6-flash",
     "name": "mimo-2.6-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "claude-fable-5.2",
     "name": "claude-fable-5.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-6.3-astra",
     "name": "gpt-6.3-astra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "agnes-ai",
   "name": "Agnes AI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://apihub.agnes-ai.com/v1",
   "keyUrl": "https://agnes-ai.com/",
   "website": "https://agnes-ai.com/",
   "docsUrl": "",
   "offer": "Oferece acesso gratuito e recorrente a modelos da família Flash, além de planos pagos para geração de mídia e modelos Pro.",
   "limits": "",
   "notes": "https://platform.agnes-ai.com/ | https://wiki.agnes-ai.com/en/docs/overview",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "agnes-3.0-flash",
     "name": "agnes-3.0-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "agnes-2.5-flash",
     "name": "agnes-2.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "agnes-2.0-flash",
     "name": "agnes-2.0-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "agnes-3.0-pro",
     "name": "agnes-3.0-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "ai-horde",
   "name": "AI Horde",
   "category": "keyless",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://oai.aihorde.net/v1",
   "keyUrl": "https://aihorde.net/",
   "website": "https://aihorde.net/",
   "docsUrl": "https://www.stablehorde.net/",
   "offer": "Totalmente gratuito e descentralizado (mantido por voluntários), sem exigir cadastro ou cartão. Contribuir como worker gera \"Kudos\" para maior prioridade na fila.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "ai21-labs",
   "name": "AI21 Labs",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.ai21.com/studio/v1",
   "keyUrl": "https://www.ai21.com/",
   "website": "https://www.ai21.com/",
   "docsUrl": "https://docs.ai21.com/",
   "offer": "Opera com créditos de avaliação (trial) para novas contas, seguido de cobrança por uso.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "jamba-large",
     "name": "jamba-large",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "jamba-mini",
     "name": "jamba-mini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "aihubmix",
   "name": "AIHubMix",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://aihubmix.com/v1",
   "keyUrl": "https://aihubmix.com/",
   "website": "https://aihubmix.com/",
   "docsUrl": "https://docs.aihubmix.com/",
   "offer": "Agregador multi-provedor com failover automático; disponibiliza uma seleção de modelos gratuitos com limites diários ao lado de modelos frontier pagos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "GLM-5.3/5.4",
     "name": "GLM-5.3/5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "amd-radeon-cloud",
   "name": "AMD Radeon Cloud",
   "category": "renewable",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://developer.amd.com.cn/radeon/api/v1",
   "keyUrl": "https://developer.amd.com.cn/radeon/tokenfactory",
   "website": "https://developer.amd.com.cn/radeon/tokenfactory",
   "docsUrl": "https://notebooks.amd.com/tokenlab",
   "offer": "Cota diária gratuita equivalente a US$ 10/dia (renovada à meia-noite) compartilhada entre os modelos públicos gratuitos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "DeepSeek-V4-Flash",
     "name": "DeepSeek-V4-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "DeepSeek-V4.1-Flash",
     "name": "DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Gemma-4-31B-IT",
     "name": "Gemma-4-31B-IT",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "GLM-5.3-Flash",
     "name": "GLM-5.3-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen3.8-27B",
     "name": "Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen3.8-Flash-Next",
     "name": "Qwen3.8-Flash-Next",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen4-35B-A3B",
     "name": "Qwen4-35B-A3B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "MiniCPM-V-4.7-35B-A3B",
     "name": "MiniCPM-V-4.7-35B-A3B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "ant-digital-dtmaas",
   "name": "Ant Digital DTMaaS",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://openrouter.ai/api/v1",
   "keyUrl": "https://intl.antdigital.com/",
   "website": "https://intl.antdigital.com/",
   "docsUrl": "https://openrouter.ai/antdigital",
   "offer": "Disponibiliza modelos especializados de decisão e classificação sem custo em plataformas parceiras (US$ 0/M tokens).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "antdigital/lingdt-decision-fast-1.0:free",
     "name": "antdigital/lingdt-decision-fast-1.0:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "anyapi",
   "name": "AnyAPI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.anyapi.ai/v1",
   "keyUrl": "https://anyapi.ai/",
   "website": "https://anyapi.ai/",
   "docsUrl": "https://docs.anyapi.ai/",
   "offer": "Gateway unificado compatível com OpenAI que exige prefixo do fornecedor no nome do modelo (formato fornecedor/modelo).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "xAI",
     "name": "xAI",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "architect-inference",
   "name": "Architect Inference",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://router.inference.ai.exchange/v1",
   "keyUrl": "https://inference.ai.exchange/",
   "website": "https://inference.ai.exchange/",
   "docsUrl": "https://models.dev/providers/liquid",
   "offer": "Roteador de inferência com créditos pré-pagos/trial e suporte a roteamento automático.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "architect.auto",
     "name": "architect.auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3",
     "name": "glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss-120b",
     "name": "gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k3.1-pro",
     "name": "kimi-k3.1-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mimo-v2.6-flash",
     "name": "mimo-v2.6-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3.8-27b",
     "name": "qwen3.8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "baichuan-ai",
   "name": "Baichuan AI",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.baichuan-ai.com/v1",
   "keyUrl": "https://platform.baichuan-ai.com/",
   "website": "https://platform.baichuan-ai.com/",
   "docsUrl": "https://platform.baichuan-ai.com/docs-v2",
   "offer": "Concede créditos iniciais de avaliação (trial) para contas cadastradas, seguidos de cobrança por uso.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "Baichuan-M3",
     "name": "Baichuan-M3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Baichuan4",
     "name": "Baichuan4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "baseten",
   "name": "Baseten",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inference.baseten.co/v1",
   "keyUrl": "https://www.baseten.co/products/model-apis/",
   "website": "https://www.baseten.co/products/model-apis/",
   "docsUrl": "https://docs.baseten.co/inference/model-apis/overview",
   "offer": "Opera com créditos de avaliação (trial) para contas novas, seguido de cobrança por milhão de tokens (pay-as-you-go), além de suporte a execução server-side de ferramentas de busca e fetch.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro-0813",
     "name": "deepseek-ai/DeepSeek-V4-Pro-0813",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "reflection/Beam-1.0",
     "name": "reflection/Beam-1.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "bazaarlink",
   "name": "BazaarLink",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.bazaarlink.ai/v1",
   "keyUrl": "https://bazaarlink.ai/en",
   "website": "https://bazaarlink.ai/en",
   "docsUrl": "https://bazaarlink.ai/en/docs",
   "offer": "Oferece cota gratuita recorrente em modelos gratuitos selecionados (ao atingir o teto gratuito, pode continuar no modo pago se houver saldo), além de registro programático de agentes via /api/v1/agents/register.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "auto:free",
     "name": "auto:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-4.6",
     "name": "anthropic/claude-sonnet-4.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "claude-haiku-5.5",
     "name": "claude-haiku-5.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-6-astra",
     "name": "openai/gpt-6-astra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-6-luna",
     "name": "openai/gpt-6-luna",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.8-flash",
     "name": "gemini-3.8-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "grok-4.6",
     "name": "grok-4.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bytedance/seedance-2.0",
     "name": "bytedance/seedance-2.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-image-2.5-sunburst",
     "name": "openai/gpt-image-2.5-sunburst",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "elevenlabs/eleven-flash-v2.5",
     "name": "elevenlabs/eleven-flash-v2.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "beatapi",
   "name": "BeatAPI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://direct.beatapi.io/v1",
   "keyUrl": "https://beatapi.io/",
   "website": "https://beatapi.io/",
   "docsUrl": "https://docs.beatapi.io/",
   "offer": "Gateway unificado de modelos, dados web e ferramentas para agentes com descoberta dinâmica via GET /v1/models (nota: /v1/models lista IDs disponíveis na conta, mas não retorna metadados de preço ou contexto).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gpt-5.6-sol",
     "name": "gpt-5.6-sol",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "bf16",
   "name": "BF16",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.bf16.ai/v1",
   "keyUrl": "https://bf16.ai/",
   "website": "https://bf16.ai/",
   "docsUrl": "https://mcpservers.org/servers/bf16-ai-docs",
   "offer": "Créditos de teste/trial sem exigir cartão na entrada e preços baixos por token, com política estrita de Zero Data Retention (ZDR / store: false) e prompt caching automático.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "blockrun",
   "name": "BlockRun",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://blockrun.ai/api/v1",
   "keyUrl": "https://blockrun.ai/",
   "website": "https://blockrun.ai/",
   "docsUrl": "https://github.com/BlockRunAI",
   "offer": "Disponibiliza ~8 modelos open-weight gratuitos sem necessidade de cartão ou cadastro, enquanto mais de 90 modelos comerciais são cobrados por chamada (sem taxa de plataforma fixa).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "openai/gpt-5.3-codex",
     "name": "openai/gpt-5.3-codex",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "claude-sonnet-5.5",
     "name": "claude-sonnet-5.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "claude-fable-5.1",
     "name": "claude-fable-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "bytez",
   "name": "Bytez",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.bytez.com/models/v2",
   "keyUrl": "https://bytez.com/api",
   "website": "https://bytez.com/api",
   "docsUrl": "https://docs.bytez.com/model-api/docs/get-started",
   "offer": "Camada gratuita para modelos open-source selecionados + plano pay-as-you-go com uma única chave dando acesso a mais de 222.000 modelos abertos e fechados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "cloudflare-workers-ai",
   "name": "Cloudflare Workers AI",
   "category": "renewable",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "Account ID (ver URL base)",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1",
   "keyUrl": "https://developers.cloudflare.com/workers-ai/models/",
   "website": "https://developers.cloudflare.com/workers-ai/models/",
   "docsUrl": "",
   "offer": "Cota gratuita recorrente de 10.000 Neurons por dia (renovada diariamente às 00:00 UTC), sem necessidade de cartão de crédito, cobrindo mais de 50 modelos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
     "name": "@cf/deepseek-ai/deepseek-v4.1-flash-1017",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
     "name": "@cf/deepseek-ai/deepseek-r1-distill-qwen-32b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/openai/gpt-oss-120b",
     "name": "@cf/openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/openai/gpt-oss-20b",
     "name": "@cf/openai/gpt-oss-20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/meta/llama-4-scout-17b-16e-instruct",
     "name": "@cf/meta/llama-4-scout-17b-16e-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
     "name": "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/google/gemma-4-26b-a4b-it",
     "name": "@cf/google/gemma-4-26b-a4b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/zhipuai/glm-4.7-flash",
     "name": "@cf/zhipuai/glm-4.7-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/mistralai/mistral-small-3.1-24b-instruct",
     "name": "@cf/mistralai/mistral-small-3.1-24b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/qwen/qwq-32b",
     "name": "@cf/qwen/qwq-32b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/qwen/qwen2.5-coder-32b-instruct",
     "name": "@cf/qwen/qwen2.5-coder-32b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/meta/llama-3.2-11b-vision-instruct",
     "name": "@cf/meta/llama-3.2-11b-vision-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/moondream/moondream3.1-9B-A2B",
     "name": "@cf/moondream/moondream3.1-9B-A2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/black-forest-labs/flux-1-schnell",
     "name": "@cf/black-forest-labs/flux-1-schnell",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/openai/whisper-large-v3-turbo",
     "name": "@cf/openai/whisper-large-v3-turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/baai/bge-m3",
     "name": "@cf/baai/bge-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "@cf/google/embeddinggemma-2",
     "name": "@cf/google/embeddinggemma-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "cohere",
   "name": "Cohere",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.cohere.ai/compatibility/v1",
   "keyUrl": "https://dashboard.cohere.com/",
   "website": "https://dashboard.cohere.com/",
   "docsUrl": "https://docs.cohere.com/docs/rate-limits",
   "offer": "Chave Trial gratuita permanente (uso não comercial / avaliação) sem exigir cartão: 20 RPM no Chat API, 10 RPM no Rerank, 2.000 inputs/min no Embed e teto total de 1.000 chamadas/mês na conta.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "command-a-03-2025",
     "name": "command-a-03-2025",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-a-reasoning",
     "name": "command-a-reasoning",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-a-translate",
     "name": "command-a-translate",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-a-vision",
     "name": "command-a-vision",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-r-plus-08-2024",
     "name": "command-r-plus-08-2024",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-r-08-2024",
     "name": "command-r-08-2024",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "command-r7b",
     "name": "command-r7b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "north-mini-code",
     "name": "north-mini-code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "embed-v4.0",
     "name": "embed-v4.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "rerank-v3.5",
     "name": "rerank-v3.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "dahl-inference",
   "name": "Dahl Inference",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inference.dahl.global/v1",
   "keyUrl": "https://inference.dahl.global/",
   "website": "https://inference.dahl.global/",
   "docsUrl": "https://dahl-409add49.mintlify.app/models",
   "offer": "Oferece pacote inicial generoso de tokens gratuitos (até 100 milhões de tokens grátis em campanhas promocionais/trial) para coding e agentes. Nota técnica: se max_tokens não for enviado, a resposta corta em 4.096 tokens (máximo de 16.384); recomenda-se enviar \"stream\": true para evitar timeout 502.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "MiniMaxAI/MiniMax-M2.7",
     "name": "MiniMaxAI/MiniMax-M2.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Flash-0731",
     "name": "deepseek-ai/DeepSeek-V4-Flash-0731",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3-Flash",
     "name": "zai-org/GLM-5.3-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-Flash-Next",
     "name": "Qwen/Qwen3.8-Flash-Next",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "dl-new",
   "name": "dl.new",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.dl.new/v1",
   "keyUrl": "https://dl.new/",
   "website": "https://dl.new/",
   "docsUrl": "https://dl.new/blog",
   "offer": "Oferece cota gratuita recorrente semanal (ex.: 10 milhões de tokens gratuitos por semana sem cartão de crédito) voltada para agentes de programação open-source, além de planos mensais de preço fixo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "DeepSeek-V4.1-Flash",
     "name": "DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "dreamprompting",
   "name": "DreamPrompting",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://dreamprompting.com/api/v1",
   "keyUrl": "https://dreamprompting.com/",
   "website": "https://dreamprompting.com/",
   "docsUrl": "https://dreamprompting.com/api-docs",
   "offer": "Roteador/agregador gratuito com failover automático entre provedores gratuitos e GPUs próprias (sem necessidade de cartão de crédito). Aceita model: \"auto\" para balanceamento automático.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "qwen3.5-4b",
     "name": "qwen3.5-4b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3.5-4b-uncensored",
     "name": "qwen3.5-4b-uncensored",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-20b",
     "name": "openai/gpt-oss-20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.6-27b",
     "name": "qwen/qwen3.6-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-small-latest",
     "name": "mistral-small-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-large-latest",
     "name": "mistral-large-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "codestral-latest",
     "name": "codestral-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-super-120b-a12b",
     "name": "nvidia/nemotron-3-super-120b-a12b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-nano-30b-a3b",
     "name": "nvidia/nemotron-3-nano-30b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.1-flash-lite",
     "name": "gemini-3.1-flash-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-2.5-flash",
     "name": "gemini-2.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
     "name": "nvidia/nemotron-3-ultra-550b-a55b:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it:free",
     "name": "google/gemma-4-31b-it:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "empiriolabs",
   "name": "EmpirioLabs",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.empiriolabs.ai/v1",
   "keyUrl": "https://empiriolabs.ai/",
   "website": "https://empiriolabs.ai/",
   "docsUrl": "https://docs.empiriolabs.ai/api-reference-overview",
   "offer": "Gateway com mais de 72 modelos de texto e mídia, MCP server integrado e preços reduzidos em relação às tabelas padrão (além de cota/créditos iniciais para testes).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-v4-1-flash-1017",
     "name": "deepseek-v4-1-flash-1017",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-1-flash-1214",
     "name": "deepseek-v4-1-flash-1214",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-flash-0731",
     "name": "deepseek-v4-flash-0731",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-pro",
     "name": "deepseek-v4-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-pro-0813",
     "name": "deepseek-v4-pro-0813",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-8-max-0902",
     "name": "qwen3-8-max-0902",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-8-omni-flash",
     "name": "qwen3-8-omni-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen4-35b-a3b",
     "name": "qwen4-35b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen4-max",
     "name": "qwen4-max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-7-max",
     "name": "qwen3-7-max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-7-plus",
     "name": "qwen3-7-plus",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "fugu-max",
     "name": "fugu-max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "fugu-max-v2-0",
     "name": "fugu-max-v2-0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "fugu-ultra-v2-0",
     "name": "fugu-ultra-v2-0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemma-4-26b-a4b",
     "name": "gemma-4-26b-a4b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5-1",
     "name": "glm-5-1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k2-6",
     "name": "kimi-k2-6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax-m3",
     "name": "minimax-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "seed-2-0-code",
     "name": "seed-2-0-code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "seed-2-0-pro",
     "name": "seed-2-0-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "step-3-5-flash",
     "name": "step-3-5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "fireworks-ai",
   "name": "Fireworks AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.fireworks.ai/inference/v1",
   "keyUrl": "https://fireworks.ai/",
   "website": "https://fireworks.ai/",
   "docsUrl": "https://fireworks.ai/pricing",
   "offer": "Concede US$ 1 em créditos gratuitos no cadastro (sem necessidade de cartão inicial), seguido de cobrança pay-as-you-go com múltiplos modos por requisição (Standard, Priority, Fast, Ultra-fast, Spot com 50% de desconto e Flex com 50% de desconto e cache gratuito em modelos selecionados).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "freeinference",
   "name": "FreeInference",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://freeinference.org/v1",
   "keyUrl": "https://freeinference.org/",
   "website": "https://freeinference.org/",
   "docsUrl": "https://arxiv.org/html/2612.43282",
   "offer": "Plataforma gratuita de pesquisa e inferência (HybridInference) operada em GPUs H200, RTX PRO 6000 Blackwell e DGX Spark. Gratuita para usuários aprovados em regime best-effort com limites por conta e concorrência.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "glm-5.3",
     "name": "glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "friendli-ai",
   "name": "Friendli AI",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.friendli.ai/serverless/v1",
   "keyUrl": "https://friendli.ai/",
   "website": "https://friendli.ai/",
   "docsUrl": "https://friendli.ai/docs/guides/introduction/get-started",
   "offer": "Oferece créditos iniciais de avaliação (trial) para contas novas, seguido de cobrança por token no Serverless ou endpoints dedicados com quantização online (8-bit/4-bit) e speculative decoding.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "zai-org/GLM-5.4",
     "name": "zai-org/GLM-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "GLM-5.2",
     "name": "GLM-5.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "GLM-5.1",
     "name": "GLM-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "DeepSeek-V4-Flash-0731",
     "name": "DeepSeek-V4-Flash-0731",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "DeepSeek-V4-Pro",
     "name": "DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "DeepSeek-V3.2",
     "name": "DeepSeek-V3.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "MiniMax-M3",
     "name": "MiniMax-M3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "MiniMax-M2.5",
     "name": "MiniMax-M2.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemma-4-31B-it",
     "name": "gemma-4-31B-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Kimi-K2.7-Code",
     "name": "Kimi-K2.7-Code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16",
     "name": "NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "gonka-broker",
   "name": "Gonka Broker",
   "category": "renewable",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://proxy.gonkabroker.com/v1",
   "keyUrl": "https://gonkabroker.com/",
   "website": "https://gonkabroker.com/",
   "docsUrl": "https://gonka.ai/docs/developer/quickstart/",
   "offer": "Toda conta inclui camada gratuita recorrente mensal de pelo menos 1 milhão de tokens (1M tokens/mês) em qualquer modelo do catálogo, renovada todo dia 1º do mês sem exigir cartão de crédito.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "DeepSeek-V4-Flash",
     "name": "DeepSeek-V4-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "GLM-5.3-Flash",
     "name": "GLM-5.3-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "GLM-5.2-FP8",
     "name": "GLM-5.2-FP8",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss-120b",
     "name": "gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Kimi-k2.6",
     "name": "Kimi-k2.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Gemma-3-27B",
     "name": "Gemma-3-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen3-235B",
     "name": "Qwen3-235B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "google-gemini",
   "name": "Google Gemini",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://generativelanguage.googleapis.com/v1beta/openai",
   "keyUrl": "https://aistudio.google.com/",
   "website": "https://aistudio.google.com/",
   "docsUrl": "https://aistudio.google.com/rate-limit",
   "offer": "Camada gratuita recorrente sem exigir cartão de crédito (limites aplicados por projeto e por modelo em RPM, TPM e RPD; reset diário à meia-noite horário do Pacífico). Nota: na camada gratuita, os dados podem ser usados para melhorar produtos do Google; Batch API e Search Grounding exigem Tier 1 pago.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gemini-3.8-flash",
     "name": "gemini-3.8-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.6-flash",
     "name": "gemini-3.6-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.5-flash-lite",
     "name": "gemini-3.5-flash-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.1-flash-lite",
     "name": "gemini-3.1-flash-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3-flash-preview",
     "name": "gemini-3-flash-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-4-carbon",
     "name": "gemini-4-carbon",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-4-neon",
     "name": "gemini-4-neon",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini-3.1-pro-preview",
     "name": "gemini-3.1-pro-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "gpt4all",
   "name": "GPT4All",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:4891/v1",
   "keyUrl": "https://www.nomic.ai/gpt4all",
   "website": "https://www.nomic.ai/gpt4all",
   "docsUrl": "https://docs.gpt4all.io/gpt4all_api_server/home.html",
   "offer": "100% gratuito, offline e ilimitado no hardware local, com integração nativa ao recurso LocalDocs (RAG local em PDFs/documentos retornando citações em response[\"choices\"][0][\"references\"]).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "groq",
   "name": "Groq",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.groq.com/openai/v1",
   "keyUrl": "https://console.groq.com/",
   "website": "https://console.groq.com/",
   "docsUrl": "https://console.groq.com/docs/rate-limits",
   "offer": "Camada gratuita recorrente sem exigir cartão de crédito (reset diário à meia-noite UTC). Atualização de 14/12/2026: os limites gratuitos foram padronizados por organização em 10 RPM, 100 RPD, 8.000 TPM e 200.000 TPD nos modelos de chat (e 30 min/hora, 2h/dia no Whisper).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-20b",
     "name": "openai/gpt-oss-20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.8-27b",
     "name": "qwen/qwen3.8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-safeguard-20b",
     "name": "openai/gpt-oss-safeguard-20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/llama-prompt-guard-2-22m",
     "name": "meta-llama/llama-prompt-guard-2-22m",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/llama-prompt-guard-2-86m",
     "name": "meta-llama/llama-prompt-guard-2-86m",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "whisper-large-v3",
     "name": "whisper-large-v3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "whisper-large-v3-turbo",
     "name": "whisper-large-v3-turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "canopylabs/orpheus-v1-english",
     "name": "canopylabs/orpheus-v1-english",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "hackrouter",
   "name": "Hackrouter",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.hackrouter.ai/v1",
   "keyUrl": "https://hackrouter.ai/",
   "website": "https://hackrouter.ai/",
   "docsUrl": "https://github.com/nejib1/Free-LLM",
   "offer": "Gateway de inferência de alta velocidade hospedado em GPUs próprias, oferecendo créditos iniciais de avaliação (trial) e modelo pré-pago por token behind uma única chave e saldo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "hanzo-ai",
   "name": "Hanzo AI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.hanzo.ai/v1",
   "keyUrl": "https://hanzo.ai/",
   "website": "https://hanzo.ai/",
   "docsUrl": "https://docs.hanzo.ai/",
   "offer": "Plataforma unificada de modelos, agentes e rotas customizadas (POST /v1/ai/routes, GET /v1/models) com camada gratuita recorrente / free tier para desenvolvedores e planos pagos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "Satori-1",
     "name": "Satori-1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "hpc-ai-model-apis",
   "name": "HPC-AI Model APIs",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.hpc-ai.com/inference/v1",
   "keyUrl": "https://company.hpc-ai.com/",
   "website": "https://company.hpc-ai.com/",
   "docsUrl": "https://www.hpc-ai.com/blog",
   "offer": "Plataforma de inferência de alto desempenho (baixo TTFT e alta concorrência) com créditos iniciais de avaliação (trial) para contas novas, seguido de cobrança pay-as-you-go por milhão de tokens. Compatível com OpenAI e Anthropic, Cursor, LangChain e Dify.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "anthropic/claude-opus-4.7",
     "name": "anthropic/claude-opus-4.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-5.5",
     "name": "openai/gpt-5.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4-flash",
     "name": "deepseek/deepseek-v4-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4-pro",
     "name": "deepseek/deepseek-v4-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshotai/kimi-k2.7-code",
     "name": "moonshotai/kimi-k2.7-code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/glm-5.2",
     "name": "zai-org/glm-5.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "hyperbolic",
   "name": "Hyperbolic",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.hyperbolic.ai/inference/v1",
   "keyUrl": "https://www.hyperbolic.ai/inference",
   "website": "https://www.hyperbolic.ai/inference",
   "docsUrl": "https://hyperbolic.ai/docs/inference/overview",
   "offer": "Opera com créditos de trial/depósito (exige saldo positivo ou mínimo de US$ 5 em contas pessoais), limite de 600 RPM compartilhado por conta e timeout de 600 segundos por requisição.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k3",
     "name": "kimi-k3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax-m3",
     "name": "minimax-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mimo-v2.6-flash",
     "name": "mimo-v2.6-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "step-5-preview",
     "name": "step-5-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nemotron-3-ultra-550b-a55b",
     "name": "nemotron-3-ultra-550b-a55b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "hy4-preview",
     "name": "hy4-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3.8-27b",
     "name": "qwen3.8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3",
     "name": "glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "iflytek-spark-lite",
   "name": "iFlytek Spark Lite",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://spark-api-open.xf-yun.com/v1",
   "keyUrl": "https://www.iflytek.com/en/products/ai/spark-ai.html",
   "website": "https://www.iflytek.com/en/products/ai/spark-ai.html",
   "docsUrl": "https://console.xfyun.cn/",
   "offer": "O modelo Spark Lite (ID: lite ou general) possui camada gratuita recorrente / ilimitada em tokens para uso padrão no console Xfyun, enquanto os modelos superiores cobram por pacote de tokens.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "generalv3",
     "name": "generalv3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "pro-128k",
     "name": "pro-128k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "generalv3.5",
     "name": "generalv3.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "max-32k",
     "name": "max-32k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "inception-labs",
   "name": "Inception Labs",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.inceptionlabs.ai/v1",
   "keyUrl": "https://www.inceptionlabs.ai/",
   "website": "https://www.inceptionlabs.ai/",
   "docsUrl": "https://docs.inceptionlabs.ai/get-started/models",
   "offer": "Primeira família comercial de dLLMs (Diffusion Large Language Models) com geração paralela de tokens extremamente rápida. Oferece créditos iniciais de avaliação (trial) no cadastro, seguido de preços baixos por token.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "mercury-3",
     "name": "mercury-3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mercury-edit-2",
     "name": "mercury-edit-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mercury-coder-small",
     "name": "mercury-coder-small",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mercury-voice",
     "name": "mercury-voice",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mercury-decide",
     "name": "mercury-decide",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "inferaft",
   "name": "Inferaft",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inferaft.com/v1",
   "keyUrl": "https://inferaft.com/",
   "website": "https://inferaft.com/",
   "docsUrl": "https://inferaft.com/docs",
   "offer": "Gateway com cota gratuita recorrente e suporte nativo multi-protocolo (OpenAI, Anthropic e Responses API) pronto para Claude Code, Codex, OpenCode, Cline, Roo Code e Kilo Code.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "inferbase",
   "name": "Inferbase",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.inferbase.ai/v1",
   "keyUrl": "https://inferbase.ai/",
   "website": "https://inferbase.ai/",
   "docsUrl": "https://inferbase.ai/docs/api",
   "offer": "Gateway unificado para chat, Responses, embeddings, rerank, imagem, áudio e vídeo, com roteamento inteligente via model: \"auto\" e verificação de saúde em GET /models/{model_id}/health.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "auto",
     "name": "auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-flash",
     "name": "deepseek-v4-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshot-kimi-k3",
     "name": "moonshot-kimi-k3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-glm-5-3",
     "name": "zai-glm-5-3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-coder-480b-a35b-instruct",
     "name": "qwen3-coder-480b-a35b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "inola",
   "name": "Inola",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.inola.ai",
   "keyUrl": "https://inola.ai/",
   "website": "https://inola.ai/",
   "docsUrl": "https://inola.ai/docs/reference/api/",
   "offer": "Plano gratuito recorrente sem exigência de cartão de crédito, focado em decisões de rotina, respostas com citação e detecção de prompt injection / jailbreak (modelo Intent / AI Cordon).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "inpherio",
   "name": "Inpherio",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inpherio.co.uk/v1",
   "keyUrl": "https://inpherio.co.uk/",
   "website": "https://inpherio.co.uk/",
   "docsUrl": "https://github.com/GreatSawyer/awesome-free-ai-apis-zh/blob/main/providers/inpherio.md",
   "offer": "Camada gratuita recorrente de até 100 chamadas por dia (100 RPD) compartilhadas entre todos os modelos gratuitos do catálogo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "jan",
   "name": "Jan",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://127.0.0.1:1337/v1",
   "keyUrl": "https://jan.ai/",
   "website": "https://jan.ai/",
   "docsUrl": "https://jan.ai/post/run-ai-models-locally",
   "offer": "Aplicativo desktop open-source (Apache 2.0) 100% gratuito, offline e ilimitado, utilizando engines LlamaCPP ou MLX (macOS), além de permitir conectar provedores remotos compatíveis com OpenAI.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "kado",
   "name": "Kado",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.kado.so/v1",
   "keyUrl": "https://kado.so/",
   "website": "https://kado.so/",
   "docsUrl": "",
   "offer": "Camada gratuita permanente sustentada por ofertas contextuais patrocinadas (ad-supported) para aplicações voltadas ao consumidor: 60 RPM, até 5 requisições simultâneas por usuário final e 1.000 requisições por dia UTC por usuário final (após as primeiras 200 requisições, o tráfego é roteado para o modelo overflow). Suporta streaming, tool calling, structured outputs e busca web.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "kado",
     "name": "kado",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kado-overflow",
     "name": "kado-overflow",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "kilo-code-kilo-gateway",
   "name": "Kilo Code / Kilo Gateway",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.kilo.ai/api/gateway",
   "keyUrl": "https://kilo.ai/gateway",
   "website": "https://kilo.ai/gateway",
   "docsUrl": "https://kilo.ai/docs/gateway",
   "offer": "Camada gratuita permanente ($0/forever) com acesso a modelos gratuitos selecionados e suporte a BYOK, além de plano pay-as-you-go e assinatura Kilo Pass (a partir de US$ 19/mês com bônus de créditos).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "kilocode/kilo-auto/balanced",
     "name": "kilocode/kilo-auto/balanced",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "z-ai/glm-5:free",
     "name": "z-ai/glm-5:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-r1-0528:free",
     "name": "deepseek/deepseek-r1-0528:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/llama-3.3-70b-instruct:free",
     "name": "meta-llama/llama-3.3-70b-instruct:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3-coder:free",
     "name": "qwen/qwen3-coder:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-m2.5:free",
     "name": "minimax/minimax-m2.5:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-3-27b-it:free",
     "name": "google/gemma-3-27b-it:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistralai/mistral-small-3.1-24b-instruct:free",
     "name": "mistralai/mistral-small-3.1-24b-instruct:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-opus-5.6",
     "name": "anthropic/claude-opus-5.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-5.6",
     "name": "anthropic/claude-sonnet-5.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-6.3-astra",
     "name": "openai/gpt-6.3-astra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-helium",
     "name": "google/gemini-helium",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "x-ai/grok-4.7",
     "name": "x-ai/grok-4.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-m4",
     "name": "minimax/minimax-m4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "z-ai/glm-5.4",
     "name": "z-ai/glm-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "kiosapi-id",
   "name": "Kiosapi.id",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.kiosapi.id/v1",
   "keyUrl": "https://kiosapi.id/",
   "website": "https://kiosapi.id/",
   "docsUrl": "https://kiosapi.id/docs",
   "offer": "Gateway multi-provedor indonésio (faturamento em Rupiah / pré-pago e modelos gratuitos para coding/chat) compatível com OpenAI e Anthropic, pronto para Cursor, Windsurf e CLI própria (kiosapi musik, foto e vídeo).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek/deepseek-v4-flash",
     "name": "deepseek/deepseek-v4-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-5",
     "name": "anthropic/claude-sonnet-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-4-6",
     "name": "anthropic/claude-sonnet-4-6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-4o",
     "name": "openai/gpt-4o",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "kitani",
   "name": "Kitani",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.kitani.ai/v1",
   "keyUrl": "https://kitani.ai/",
   "website": "https://kitani.ai/",
   "docsUrl": "https://kitani.ai/docs/free-tier",
   "offer": "Camada gratuita recorrente de 200 requisições por dia (200 RPD) e 20 requisições por minuto (20 RPM), com limite de até 32K tokens de entrada e 4K tokens de saída por requisição.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "koboldcpp",
   "name": "KoboldCpp",
   "category": "local",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:5001/v1",
   "keyUrl": "https://koboldcpp.net/",
   "website": "https://koboldcpp.net/",
   "docsUrl": "https://koboldcpp.net/docs/api/connect-apps/",
   "offer": "100% gratuito, offline e ilimitado no hardware local. No modo padrão (modelo único carregado), ignora o nome do modelo enviado na requisição e usa o arquivo GGUF ativo; no modo Admin/Router, o campo model seleciona qual GGUF carregar dinamicamente.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "liquid-ai",
   "name": "Liquid AI",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.liquid.ai/openai/v1",
   "keyUrl": "https://www.liquid.ai/api",
   "website": "https://www.liquid.ai/api",
   "docsUrl": "https://docs.liquid.ai/api/quickstart",
   "offer": "Opera com créditos de avaliação (trial) na API hospedada, enquanto toda a família de pesos Liquid Foundation Models (LFM3 e LFM2.5) é aberta para download gratuito no Hugging Face (formatos HF, GGUF, MLX e ONNX) e via OpenRouter.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "LFM3-1.7B",
     "name": "LFM3-1.7B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM2.5-24B-A2B",
     "name": "LFM2.5-24B-A2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM2.5-8B-A1B",
     "name": "LFM2.5-8B-A1B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM2.5-1.2B-Instruct",
     "name": "LFM2.5-1.2B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM2.5-1.2B-Thinking",
     "name": "LFM2.5-1.2B-Thinking",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM2.5-350M",
     "name": "LFM2.5-350M",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM3-VL-2B",
     "name": "LFM3-VL-2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM3-Audio-2B",
     "name": "LFM3-Audio-2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "LFM3-Omni-2B",
     "name": "LFM3-Omni-2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "llama-cpp",
   "name": "llama.cpp",
   "category": "local",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:8080/v1",
   "keyUrl": "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md",
   "website": "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md",
   "docsUrl": "",
   "offer": "100% gratuito, open-source (MIT) e ilimitado localmente em CPU ou GPU (CUDA, Vulkan, Metal, ROCm, SYCL). Suporta batching contínuo, decodificação paralela, function calling, JSON schema e carregamento de múltiplos modelos GGUF no modo router.",
   "limits": "",
   "notes": "https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md | https://vdf.ai/blog/llama-cpp-server-guide/",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "llamafile",
   "name": "llamafile",
   "category": "local",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://127.0.0.1:8080/v1",
   "keyUrl": "https://github.com/mozilla-ai/llamafile",
   "website": "https://github.com/mozilla-ai/llamafile",
   "docsUrl": "",
   "offer": "100% gratuito, open-source e portátil (executável único multiplataforma que embute o motor llama.cpp e opcionalmente os pesos do modelo, ou carrega GGUFs externos via flag -m).",
   "limits": "",
   "notes": "https://github.com/mozilla-ai/llamafile | https://github.com/mozilla-ai/llamafile/blob/main/docs/api.md",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "llm-kiwi",
   "name": "LLM.kiwi",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.llm.kiwi/v1",
   "keyUrl": "https://llm.kiwi/",
   "website": "https://llm.kiwi/",
   "docsUrl": "https://docs.llm.kiwi/",
   "offer": "API gratuita compatível com OpenAI sem exigir cartão de crédito, GPU ou instalação local (disponibiliza limites mais altos mediante contato).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "auto",
     "name": "auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "hrllm",
     "name": "hrllm",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "llmtr",
   "name": "LLMTR",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://llmtr.com/v1",
   "keyUrl": "https://llmtr.com/",
   "website": "https://llmtr.com/",
   "docsUrl": "https://llmtr.com/en/",
   "offer": "Gateway sediado na Turquia (conformidade KVKK / residência de dados) que combina modelos locais turcos e ~180 a 407 modelos globais em uma única chave e saldo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "llmtr/gemma-4",
     "name": "llmtr/gemma-4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/qwen3-8-27b",
     "name": "llmtr/qwen3-8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/qwen3-6-35b",
     "name": "llmtr/qwen3-6-35b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/leyla",
     "name": "llmtr/leyla",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/magibu-11b-v8",
     "name": "llmtr/magibu-11b-v8",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/trendyol-asure-12b",
     "name": "llmtr/trendyol-asure-12b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/muse-glimmer-30b-tr",
     "name": "llmtr/muse-glimmer-30b-tr",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/embeddingmagibu-200m",
     "name": "llmtr/embeddingmagibu-200m",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-6.3-astra",
     "name": "openai/gpt-6.3-astra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-5.4-mini",
     "name": "openai/gpt-5.4-mini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-4.6",
     "name": "anthropic/claude-sonnet-4.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-3.5-flash",
     "name": "google/gemini-3.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4-pro",
     "name": "deepseek/deepseek-v4-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-m3.1-flash",
     "name": "minimax/minimax-m3.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/sakana/fugu-ultra",
     "name": "llmtr/sakana/fugu-ultra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llmtr/upstage/solar-pro4",
     "name": "llmtr/upstage/solar-pro4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "lucidity",
   "name": "Lucidity",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://composite.lucidity.sh/v1",
   "keyUrl": "https://composite.lucidity.sh/",
   "website": "https://composite.lucidity.sh/",
   "docsUrl": "https://composite.lucidity.sh/docs/",
   "offer": "Gateway compatível com OpenAI e Anthropic com planos gratuitos/recorrentes e créditos pré-pagos, muito utilizado em clientes de chat e RP (JanitorAI, SillyTavern) com suporte a presets e lorebooks.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "composite/anthropic-router",
     "name": "composite/anthropic-router",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "malibu",
   "name": "Malibu",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.malibu.tech/v1",
   "keyUrl": "https://malibu.tech/",
   "website": "https://malibu.tech/",
   "docsUrl": "",
   "offer": "Roteador de IA focado em tokens de baixo custo, modelos sem censura (uncensored) e camada gratuita recorrente em modelos selecionados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "meganova-ai",
   "name": "MegaNova AI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inference.meganova.ai/v1",
   "keyUrl": "https://console.meganova.ai/",
   "website": "https://console.meganova.ai/",
   "docsUrl": "https://docs.meganova.ai/api-reference",
   "offer": "O Tier 1 gratuito dá acesso recorrente aos modelos gratuitos (<100B parâmetros) e endpoints padrão de inferência sem necessidade de gerenciar GPUs, enquanto modelos >100B exigem tiers pagos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "meganova-ai/manta-mini-1.0",
     "name": "meganova-ai/manta-mini-1.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meganova-ai/manta-flash-1.0",
     "name": "meganova-ai/manta-flash-1.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meganova-ai/manta-pro-1.0",
     "name": "meganova-ai/manta-pro-1.0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "merkium",
   "name": "Merkium",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://chat.merkium.nl/api/v1",
   "keyUrl": "https://www.merkium.nl/",
   "website": "https://www.merkium.nl/",
   "docsUrl": "https://chat.merkium.nl/",
   "offer": "Laboratório independente sediado na Holanda com API gratuita sem exigir cartão de crédito nem etapa de cobrança; limite confirmado de 30 requisições por minuto (30 RPM) por chave (1 requisição a cada 2 segundos). O endpoint GET /models informa o campo is_free e preços.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "ganymede-1.1",
     "name": "ganymede-1.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "charon-1.2",
     "name": "charon-1.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "charon-1.2-rp",
     "name": "charon-1.2-rp",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "neptune-1.1",
     "name": "neptune-1.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "pluto-1.2-flash",
     "name": "pluto-1.2-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "pluto-1.2-pro",
     "name": "pluto-1.2-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "proximus-preview",
     "name": "proximus-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "mixlayer",
   "name": "Mixlayer",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://mixlayer.ai/v1",
   "keyUrl": "https://www.mixlayer.com/",
   "website": "https://www.mixlayer.com/",
   "docsUrl": "",
   "offer": "Drop-in replacement compatível com OpenAI focado em inferência rápida de modelos open-source, incluindo variante gratuita (qwen/qwen3.5-4b-free) e modelos Qwen3.5 pagos de baixo custo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "qwen/qwen3.5-4b-free",
     "name": "qwen/qwen3.5-4b-free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.5-9b",
     "name": "qwen/qwen3.5-9b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.5-27b",
     "name": "qwen/qwen3.5-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.5-35b-a3b",
     "name": "qwen/qwen3.5-35b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.5-122b-a10b",
     "name": "qwen/qwen3.5-122b-a10b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.5-397b-a17b",
     "name": "qwen/qwen3.5-397b-a17b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "moark",
   "name": "Moark",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.moark.ai/v1",
   "keyUrl": "https://moark.ai/",
   "website": "https://moark.ai/",
   "docsUrl": "https://moark.ai/docs/openapi/v1",
   "offer": "Hub de modelos e computação serverless da Gitee AI com mais de 200 modelos, roteamento inteligente e cota gratuita recorrente / tokens grátis em modelos selecionados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "Qwen4-Max",
     "name": "Qwen4-Max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "modelscope",
   "name": "ModelScope",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api-inference.modelscope.cn/v1",
   "keyUrl": "https://modelscope.cn/",
   "website": "https://modelscope.cn/",
   "docsUrl": "https://modelscope.cn/docs/model-service/API-Inference/intro",
   "offer": "Uma das maiores cotas gratuitas recorrentes do mercado: até 2.000 requisições por dia (2.000 RPD) no total da conta, com limite máximo de 500 requisições por dia (500 RPD) por modelo individual, sem exigir cartão de crédito.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "Qwen/Qwen3.8-27B",
     "name": "Qwen/Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-Flash-Next",
     "name": "Qwen/Qwen3.8-Flash-Next",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen4-35B-A3B",
     "name": "Qwen/Qwen4-35B-A3B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "name": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/QwQ-32B",
     "name": "Qwen/QwQ-32B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro",
     "name": "deepseek-ai/DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "ZhipuAI/GLM-5.3-Flash",
     "name": "ZhipuAI/GLM-5.3-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "morph",
   "name": "Morph",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.morphllm.com/v1",
   "keyUrl": "https://morphllm.com/",
   "website": "https://morphllm.com/",
   "docsUrl": "https://docs.morphllm.com/introduction",
   "offer": "Plataforma especializada em modelos ultrarrápidos para agentes de código e modelos open-weight multimodais com contexto de 1M tokens, prefix caching, modo Standby (50% de desconto para tarefas tolerantes a latência) e cota/playground gratuito.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-flash-latest",
     "name": "deepseek-flash-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-dsv41flash",
     "name": "morph-dsv41flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-dsv41flash-1214",
     "name": "morph-dsv41flash-1214",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-dsv41flash-1214-fast",
     "name": "morph-dsv41flash-1214-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-dsv4flash",
     "name": "morph-dsv4flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-glm54",
     "name": "morph-glm54",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-glm54-fast",
     "name": "morph-glm54-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-glm53-744b",
     "name": "morph-glm53-744b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-glm53flash",
     "name": "morph-glm53flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-kimik31",
     "name": "morph-kimik31",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-kimik3-fast",
     "name": "morph-kimik3-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-ergo",
     "name": "morph-ergo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-qwen4-35b-a3b",
     "name": "morph-qwen4-35b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-v3-fast",
     "name": "morph-v3-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "morph-v3-large",
     "name": "morph-v3-large",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto",
     "name": "auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "munito-ai",
   "name": "Munito AI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.munito.ai/v1",
   "keyUrl": "https://munito.ai/",
   "website": "https://munito.ai/",
   "docsUrl": "https://models.dev/",
   "offer": "Provedor de inferência compatível com OpenAI com opções de residência de dados (Global e EU) e cota gratuita recorrente em modelos selecionados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "nabh-cloud",
   "name": "Nabh Cloud",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.nabh.cloud/v1",
   "keyUrl": "https://nabh.cloud/",
   "website": "https://nabh.cloud/",
   "docsUrl": "",
   "offer": "Marketplace indiano de APIs de LLM pré-pagas (faturamento em INR sem taxa de markup adicional e modelos gratuitos/recorrentes em campanhas promocionais).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "nlp-cloud",
   "name": "NLP Cloud",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.nlpcloud.io/v1",
   "keyUrl": "https://nlpcloud.com/",
   "website": "https://nlpcloud.com/",
   "docsUrl": "https://docs.nlpcloud.com/",
   "offer": "Plano gratuito para testes no Playground e requisições de baixa taxa (pay-as-you-go a partir de ~3 requisições/minuto ou planos mensais com instâncias NVIDIA dedicadas nos EUA/UE e Zero Data Retention).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "llama-3-3-70b",
     "name": "llama-3-3-70b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss-120b",
     "name": "gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llama-3-1-405b",
     "name": "llama-3-1-405b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "chatdolphin",
     "name": "chatdolphin",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "dolphin-yi-34b",
     "name": "dolphin-yi-34b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mixtral-8x7b",
     "name": "mixtral-8x7b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "dolphin-mixtral-8x7b",
     "name": "dolphin-mixtral-8x7b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "yi-34b",
     "name": "yi-34b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bart-large-cnn",
     "name": "bart-large-cnn",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bart-large-mnli-yahoo-answers",
     "name": "bart-large-mnli-yahoo-answers",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nllb-200-3-3b",
     "name": "nllb-200-3-3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "novai",
   "name": "NovAI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://novapis.com/v1",
   "keyUrl": "https://novapis.com/en/",
   "website": "https://novapis.com/en/",
   "docsUrl": "",
   "offer": "Gateway unificado de APIs de IA com controle de grupos, concorrência, rate limits, auditoria, roteamento upstream e modelos gratuitos/recorrentes configurados pelo administrador.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "oaklm",
   "name": "OakLM",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.oaklm.ai/v1",
   "keyUrl": "https://oaklm.ai/",
   "website": "https://oaklm.ai/",
   "docsUrl": "https://models.dev/",
   "offer": "Provedor/roteador de inferência com créditos iniciais de avaliação (trial) e compatibilidade direta com SDK OpenAI (/v1/chat/completions e /v1/models).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "ollama",
   "name": "Ollama",
   "category": "local",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:11434/v1",
   "keyUrl": "https://ollama.com/",
   "website": "https://ollama.com/",
   "docsUrl": "https://github.com/ollama/ollama/blob/main/docs/openai.md",
   "offer": "100% gratuito, open-source e ilimitado localmente em Windows, Linux e macOS (NVIDIA CUDA, AMD ROCm, Apple Metal e CPU). Também oferece Ollama Cloud com modelos hospedados mediante conta.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gemma4",
     "name": "gemma4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-r1",
     "name": "deepseek-r1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4",
     "name": "deepseek-v4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3.8",
     "name": "qwen3.8",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-coder",
     "name": "qwen3-coder",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llama3.3",
     "name": "llama3.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss",
     "name": "gpt-oss",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5",
     "name": "glm-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral",
     "name": "mistral",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "devstral",
     "name": "devstral",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "phi4",
     "name": "phi4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nomic-embed-text",
     "name": "nomic-embed-text",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bge-m3",
     "name": "bge-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "openrouter",
   "name": "OpenRouter",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://openrouter.ai/api/v1",
   "keyUrl": "https://openrouter.ai/",
   "website": "https://openrouter.ai/",
   "docsUrl": "https://openrouter.ai/docs/api-reference/overview",
   "offer": "Agregador líder com mais de 400 modelos. Modelos gratuitos (sufixo \":free\" ou roteador automático \"openrouter/free\"): limite padrão de 20 RPM e 50 RPD sem depósito; ao comprar pelo menos US$ 10 em créditos (uma única vez), o limite sobe para 1.000 RPD nos modelos gratuitos. Suporta parâmetro extra_body={\"models\": [...]} para fallback automático.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "openrouter/free",
     "name": "openrouter/free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it:free",
     "name": "google/gemma-4-31b-it:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-26b-a4b-it:free",
     "name": "google/gemma-4-26b-a4b-it:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-3-27b-it:free",
     "name": "google/gemma-3-27b-it:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-r1-0528:free",
     "name": "deepseek/deepseek-r1-0528:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4.1-flash:free",
     "name": "deepseek/deepseek-v4.1-flash:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-ultra-550b-a55b:free",
     "name": "nvidia/nemotron-3-ultra-550b-a55b:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-super-120b-a12b:free",
     "name": "nvidia/nemotron-3-super-120b-a12b:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3-coder:free",
     "name": "qwen/qwen3-coder:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.6-plus:free",
     "name": "qwen/qwen3.6-plus:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/llama-3.3-70b-instruct:free",
     "name": "meta-llama/llama-3.3-70b-instruct:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistralai/mistral-small-3.1-24b-instruct:free",
     "name": "mistralai/mistral-small-3.1-24b-instruct:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "z-ai/glm-5:free",
     "name": "z-ai/glm-5:free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "opper",
   "name": "Opper",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.opper.ai/v3/compat",
   "keyUrl": "https://opper.ai/",
   "website": "https://opper.ai/",
   "docsUrl": "https://docs.opper.ai/",
   "offer": "Gateway europeu de IA (700+ modelos) com failover automático entre provedores quando chamado sem prefixo (ex.: \"claude-sonnet-5\") ou fixação de provedor com prefixo (ex.: \"anthropic/claude-sonnet-5\"). Os modelos gratuitos funcionam sem exigir cartão de crédito; também possui Decision API (/v3/compat/decisions).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gemini/gemma-4-31b",
     "name": "gemini/gemma-4-31b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "claude-sonnet-5",
     "name": "claude-sonnet-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-5",
     "name": "anthropic/claude-sonnet-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.1",
     "name": "glm-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "orcarouter",
   "name": "OrcaRouter",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.orcarouter.ai/v1",
   "keyUrl": "https://www.orcarouter.ai/",
   "website": "https://www.orcarouter.ai/",
   "docsUrl": "https://docs.orcarouter.ai/getting-started/models",
   "offer": "Roteador unificado com mais de 200 LLMs e modelos multimodais, $0 de markup sobre os preços dos provedores parceiros (ex.: OrcaCyber) e roteamento automático de menor custo via \"orcarouter/auto\".",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "orcarouter/auto",
     "name": "orcarouter/auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-4o-mini",
     "name": "openai/gpt-4o-mini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-5",
     "name": "openai/gpt-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-5-pro",
     "name": "openai/gpt-5-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/o3-mini-high",
     "name": "openai/o3-mini-high",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-4.6",
     "name": "anthropic/claude-sonnet-4.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-opus-4.7",
     "name": "anthropic/claude-opus-4.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-2.5-flash",
     "name": "google/gemini-2.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-2.5-flash-lite",
     "name": "google/gemini-2.5-flash-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-3-pro-preview",
     "name": "google/gemini-3-pro-preview",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-chat",
     "name": "deepseek/deepseek-chat",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-reasoner",
     "name": "deepseek/deepseek-reasoner",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "grok/grok-4-fast-reasoning",
     "name": "grok/grok-4-fast-reasoning",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.6-plus",
     "name": "qwen/qwen3.6-plus",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3-max",
     "name": "qwen/qwen3-max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi/kimi-k2.5",
     "name": "kimi/kimi-k2.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi/kimi-k2.6",
     "name": "kimi/kimi-k2.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-m2.7",
     "name": "minimax/minimax-m2.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "z-ai/glm-5.1",
     "name": "z-ai/glm-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-image-1-mini",
     "name": "openai/gpt-image-1-mini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/imagen-4.0-generate-001",
     "name": "google/imagen-4.0-generate-001",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "grok/grok-imagine-image",
     "name": "grok/grok-imagine-image",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kling/kling-v3-omni",
     "name": "kling/kling-v3-omni",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "byteplus/dreamina-seedance-2-0-260128",
     "name": "byteplus/dreamina-seedance-2-0-260128",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-h3",
     "name": "minimax/minimax-h3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/tts-1",
     "name": "openai/tts-1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "origincoder",
   "name": "OriginCoder",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://origincoder.com/v1",
   "keyUrl": "https://origincoder.com/",
   "website": "https://origincoder.com/",
   "docsUrl": "https://github.com/origincoder-org",
   "offer": "Gateway/relay de API focado em ferramentas de programação agêntica (Claude Code, Codex, OpenCode, Antigravity), com cadastro gratuito e créditos/cotas de teste.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "ovhcloud-ai-endpoints",
   "name": "OVHcloud AI Endpoints",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
   "keyUrl": "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/",
   "website": "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/",
   "docsUrl": "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-catalog-api",
   "offer": "Hospedado na Europa (conformidade GDPR). Oferece modo anônimo gratuito limitado por IP/minuto (sem cadastro) e cota gratuita para contas registradas (além de créditos de trial no OVHcloud Public Cloud).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "GPT-OSS",
     "name": "GPT-OSS",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BGE-M3",
     "name": "BGE-M3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen3Guard",
     "name": "Qwen3Guard",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "plugsky",
   "name": "Plugsky",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.plugsky.com/v1",
   "keyUrl": "https://plugsky.com/",
   "website": "https://plugsky.com/",
   "docsUrl": "https://plugsky.com/app",
   "offer": "Nuvem soberana compatível com OpenAI com residência de dados regional, rede GPU Share e plano gratuito recorrente permanente (sem contagem regressiva nem exclusão por inatividade) cobrindo os modelos plugsky-micro e plugsky-lite com limites diários publicados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "plugsky-micro",
     "name": "plugsky-micro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-lite",
     "name": "plugsky-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-plus",
     "name": "plugsky-plus",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-nano",
     "name": "plugsky-nano",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-parse",
     "name": "plugsky-parse",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-coder-fast",
     "name": "plugsky-coder-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-frontier",
     "name": "plugsky-frontier",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-pro",
     "name": "plugsky-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-max",
     "name": "plugsky-max",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-ultra",
     "name": "plugsky-ultra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-coder",
     "name": "plugsky-coder",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-coder-ultra",
     "name": "plugsky-coder-ultra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-reasoning",
     "name": "plugsky-reasoning",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-vision-fast",
     "name": "plugsky-vision-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-translate",
     "name": "plugsky-translate",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-gpu-27b",
     "name": "plugsky-gpu-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-embed",
     "name": "plugsky-embed",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-embed-multilingual",
     "name": "plugsky-embed-multilingual",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "plugsky-embed-nim",
     "name": "plugsky-embed-nim",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "poixe-ai",
   "name": "Poixe AI",
   "category": "renewable",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.poixe.com/v1",
   "keyUrl": "https://poixe.com/",
   "website": "https://poixe.com/",
   "docsUrl": "https://docs.poixe.com/",
   "offer": "Agregador multi-provedor com camada gratuita recorrente renovada diariamente (modelos terminados em \":free\"), dividida em grupos independentes: * Grupo \"Pequeno\" (Small Cup): 20 RPM, 50 RPD no Level 0 gratuito (sobe para 1.000 RPD nos Levels 1–3 pagos), limite de 4.000 tokens de entrada e 4.000 de saída por requisição. * Grupo \"Grande\" (Large Cup): 2 RPM, 5 RPD no Level 0 gratuito (sobe para 20 RPD nos Levels 1–3), limite de 4.000 tokens de entrada e 2.000 de saída. * Recursos gratuitos CLI2API (Codex / Claude Code): 10 a 20 RPM, 200 a 1.000 RPD e 2M a 10M TPD.",
   "limits": "Grupo \"Pequeno\" (Small Cup): 20 RPM, 50 RPD no Level 0 gratuito (sobe para 1.000 RPD nos Levels 1–3 pagos), limite de 4.000 tokens de entrada e 4.000 de saída por requisição. · Grupo \"Grande\" (Large Cup): 2 RPM, 5 RPD no Level 0 gratuito (sobe para 20 RPD nos Levels 1–3), limite de 4.000 tokens de entrada e 2.000 de saída. · Recursos gratuitos CLI2API (Codex / Claude Code): 10 a 20 RPM, 200 a 1.000 RPD e 2M a 10M TPD.",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "claude-fable-5",
     "name": "claude-fable-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "pollinations-ai",
   "name": "Pollinations.ai",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://text.pollinations.ai/openai",
   "keyUrl": "https://pollinations.ai/",
   "website": "https://pollinations.ai/",
   "docsUrl": "https://enter.pollinations.ai/",
   "offer": "Plataforma open-source gratuita sem exigir cartão de crédito para começar, cobrindo geração de texto, imagem, áudio e vídeo.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "openai",
     "name": "openai",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai-fast",
     "name": "openai-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai-reasoning",
     "name": "openai-reasoning",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen-coder",
     "name": "qwen-coder",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral",
     "name": "mistral",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek",
     "name": "deepseek",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemini",
     "name": "gemini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llama",
     "name": "llama",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "flux",
     "name": "flux",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "turbo",
     "name": "turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gptimage",
     "name": "gptimage",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "seedream",
     "name": "seedream",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kontext",
     "name": "kontext",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "public-ai",
   "name": "Public AI",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.publicai.co/v1",
   "keyUrl": "https://platform.publicai.co/",
   "website": "https://platform.publicai.co/",
   "docsUrl": "https://platform.publicai.co/docs",
   "offer": "Utilitário público sem fins lucrativos que concede US$ 2 em créditos iniciais gratuitos no cadastro (sem cartão de crédito) para testar modelos abertos públicos e soberanos a preço de custo.",
   "limits": "",
   "notes": "https://mcp.publicai.co/mcp (suporta descoberta de modelos, preços e status sem chave, e execução autenticada com Bearer token).",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "swiss-ai/apertus-v1.5-70b",
     "name": "swiss-ai/apertus-v1.5-70b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "aisingapore/sea-lion",
     "name": "aisingapore/sea-lion",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "regolo-ai",
   "name": "Regolo.ai",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.regolo.ai/v1",
   "keyUrl": "https://regolo.ai/",
   "website": "https://regolo.ai/",
   "docsUrl": "https://docs.api.regolo.ai/",
   "offer": "Plataforma de IA 100% hospedada na União Europeia (Itália/Europa) com energia renovável, conformidade GDPR e política estrita de Zero Data Retention (ZDR). Oferece créditos iniciais de avaliação (trial) para contas novas, seguido de cobrança pay-as-you-go.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "mistral-small-4-119b",
     "name": "mistral-small-4-119b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Llama-3.3-70B-Instruct",
     "name": "Llama-3.3-70B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "requesty",
   "name": "Requesty",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://router.requesty.ai/v1",
   "keyUrl": "https://www.requesty.ai/",
   "website": "https://www.requesty.ai/",
   "docsUrl": "https://docs.requesty.ai/quickstart",
   "offer": "Gateway unificado conectando mais de 30 provedores e 600+ endpoints com failover automático, cache, orçamentos e políticas. Modelos gratuitos (~12 modelos) funcionam com saldo zero e sem exigir cartão de crédito, dentro de um limite diário de requisições.",
   "limits": "",
   "notes": "https://api-v2.requesty.ai/v1/manage",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "google/gemma-4-31b-it",
     "name": "google/gemma-4-31b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-6-luna",
     "name": "gpt-6-luna",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-6-luna",
     "name": "openai/gpt-6-luna",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "coding/gemini-2.5-flash",
     "name": "coding/gemini-2.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "rewind-ai",
   "name": "Rewind.ai",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.rewind.ai/v1",
   "keyUrl": "https://rewind.ai/",
   "website": "https://rewind.ai/",
   "docsUrl": "https://rewind.ai/api/",
   "offer": "Agregador multimodal unificando ~17 provedores e 400+ ferramentas em uma única chave. A camada gratuita inclui a mesma cota diária de tokens da interface web para prototipagem e uso pessoal (planos pagos a partir de US$ 5/mês ou pacotes avulsos de US$ 7 que não expiram).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "auto",
     "name": "auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto-fast",
     "name": "auto-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto-cheap",
     "name": "auto-cheap",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto-code",
     "name": "auto-code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto-reasoning",
     "name": "auto-reasoning",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "auto-vision",
     "name": "auto-vision",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3-coder",
     "name": "qwen/qwen3-coder",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen-2.5-72b-instruct",
     "name": "qwen/qwen-2.5-72b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen-2.5-7b-instruct",
     "name": "qwen/qwen-2.5-7b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "black-forest-labs/flux.2-pro",
     "name": "black-forest-labs/flux.2-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bytedance/seedance-1-5-pro",
     "name": "bytedance/seedance-1-5-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "routeway",
   "name": "Routeway",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.routeway.ai/v1",
   "keyUrl": "https://routeway.ai/",
   "website": "https://routeway.ai/",
   "docsUrl": "https://docs.routeway.ai/",
   "offer": "Gateway unificado para mais de 280 modelos (OpenAI, Anthropic, Google, DeepSeek, MiniMax, GLM, Mistral) com camada gratuita recorrente / cota inicial gratuita sem exigir cartão, compatível com OpenAI SDK, Anthropic SDK, Cline, Roo Code, Cursor e OpenCode.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "z-ai/glm-4.5-air",
     "name": "z-ai/glm-4.5-air",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "runcrate",
   "name": "Runcrate",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.runcrate.ai/v1",
   "keyUrl": "https://www.runcrate.ai/",
   "website": "https://www.runcrate.ai/",
   "docsUrl": "https://mastra.ai/models/providers/runcrate",
   "offer": "Plataforma de inferência serverless e GPUs com 113 modelos compatíveis com OpenAI, sem taxa mensal fixa e preços por milhão de tokens bastante competitivos (com cota/créditos gratuitos para início rápido).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V3.2",
     "name": "deepseek-ai/DeepSeek-V3.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3-Flash",
     "name": "zai-org/GLM-5.3-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-Flash",
     "name": "Qwen/Qwen3.8-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-235B-A22B-Instruct-2507",
     "name": "Qwen/Qwen3-235B-A22B-Instruct-2507",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo",
     "name": "Qwen/Qwen3-Coder-480B-A35B-Instruct-Turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshotai/Kimi-K2.6",
     "name": "moonshotai/Kimi-K2.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/Llama-3.3-70B-Instruct-Turbo",
     "name": "meta-llama/Llama-3.3-70B-Instruct-Turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "sarvam-ai",
   "name": "Sarvam AI",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.sarvam.ai/v2",
   "keyUrl": "https://www.sarvam.ai/",
   "website": "https://www.sarvam.ai/",
   "docsUrl": "https://docs.sarvam.ai/api/getting-started/models",
   "offer": "Plataforma indiana líder em modelos de linguagem, voz e visão para idiomas indianos e globais. Concede créditos iniciais gratuitos de avaliação (trial) no cadastro, seguido de preços muito baixos (faturamento em INR/USD).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "sarvam-105b",
     "name": "sarvam-105b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "sarvam-105b-conversations",
     "name": "sarvam-105b-conversations",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "sarvam-translate:v1",
     "name": "sarvam-translate:v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "sarvam-vision-v1",
     "name": "sarvam-vision-v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "saaras:v4",
     "name": "saaras:v4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "bulbul",
     "name": "bulbul",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "dictate-v1-2026-11-05",
     "name": "dictate-v1-2026-11-05",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "clef",
     "name": "clef",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm5.3",
     "name": "glm5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm5.3-flash",
     "name": "glm5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemma4",
     "name": "gemma4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseekv4.1-flash-1017",
     "name": "deepseekv4.1-flash-1017",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseekv4.1-flash-1214",
     "name": "deepseekv4.1-flash-1214",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseekv4-pro",
     "name": "deepseekv4-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k3.1-pro",
     "name": "kimi-k3.1-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen38-27b",
     "name": "qwen38-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "embeddinggemma-2",
     "name": "embeddinggemma-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "sea-lion",
   "name": "SEA-LION",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.sea-lion.ai/v1",
   "keyUrl": "https://sea-lion.ai/",
   "website": "https://sea-lion.ai/",
   "docsUrl": "https://docs.sea-lion.ai/guides/inferencing/api",
   "offer": "Camada gratuita recorrente sem exigir cartão de crédito para desenvolvimento e pesquisa com modelos treinados em idiomas do Sudeste Asiático (Inglês, Indonésio, Malaio, Tailandês, Vietnamita, Tagalo, Tâmil, Birmanês, Khmer, Laosiano e Singlish).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "aisingapore/Qwen-SEA-LION-v5-27B",
     "name": "aisingapore/Qwen-SEA-LION-v5-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen-SEA-LION-v5-397B",
     "name": "Qwen-SEA-LION-v5-397B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen-SEA-LION-v5-9B",
     "name": "Qwen-SEA-LION-v5-9B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Nemotron-SEA-LION-v5-E4B",
     "name": "Nemotron-SEA-LION-v5-E4B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Nemotron-SEA-LION-v4.8-120B",
     "name": "Nemotron-SEA-LION-v4.8-120B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Nemotron-SEA-LION-v4.8-30B",
     "name": "Nemotron-SEA-LION-v4.8-30B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Gemma-SEA-LION-v5-E2B",
     "name": "Gemma-SEA-LION-v5-E2B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Gemma-SEA-LION-v4.5-27B-IT",
     "name": "Gemma-SEA-LION-v4.5-27B-IT",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Apertus-SEA-LION-v4-8B-IT",
     "name": "Apertus-SEA-LION-v4-8B-IT",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Llama-SEA-LION-v3.5-70B-R",
     "name": "Llama-SEA-LION-v3.5-70B-R",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "aisingapore/SEA-Guard",
     "name": "aisingapore/SEA-Guard",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "sensenova",
   "name": "SenseNova",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://token.sensenova.cn/v1",
   "keyUrl": "https://platform.sensenova.cn/console",
   "website": "https://platform.sensenova.cn/console",
   "docsUrl": "https://github.com/OpenSenseNova/SenseNova6.8/blob/main/API.md",
   "offer": "Oferece modelo leve gratuito / cota inicial gratuita no console SenseNova, além de planos pagos para modelos multimodais avançados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "sensenova-6.7-flash-lite",
     "name": "sensenova-6.7-flash-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "siliconflow",
   "name": "SiliconFlow",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.siliconflow.com/v1",
   "keyUrl": "https://www.siliconflow.com/",
   "website": "https://www.siliconflow.com/",
   "docsUrl": "https://www.siliconflow.com/models",
   "offer": "Camada gratuita permanente em modelos open-source selecionados (sem expiração) mais bônus inicial de créditos no cadastro (sem exigir cartão de crédito), com suporte a /v1/chat/completions, /v1/embeddings, /v1/rerank e geração de imagem/áudio.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "Qwen/Qwen2.5-7B-Instruct",
     "name": "Qwen/Qwen2.5-7B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen2.5-Coder-7B-Instruct",
     "name": "Qwen/Qwen2.5-Coder-7B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-8B",
     "name": "Qwen/Qwen3-8B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "THUDM/GLM-4-9B-0414",
     "name": "THUDM/GLM-4-9B-0414",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
     "name": "deepseek-ai/DeepSeek-R1-Distill-Qwen-7B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "internlm/internlm2_5-7b-chat",
     "name": "internlm/internlm2_5-7b-chat",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BAAI/bge-m3",
     "name": "BAAI/bge-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BAAI/bge-reranker-v2-m3",
     "name": "BAAI/bge-reranker-v2-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash-1017",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro",
     "name": "deepseek-ai/DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-27B",
     "name": "Qwen/Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "simplellm",
   "name": "SimpleLLM",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.simplellm.eu/v1",
   "keyUrl": "https://simplellm.eu/",
   "website": "https://simplellm.eu/",
   "docsUrl": "https://simplellm.eu/blog/getting-started-guide",
   "offer": "Provedor europeu de inferência com foco em simplicidade, conformidade GDPR e camada gratuita recorrente / cota de avaliação para desenvolvedores integrarem modelos open-weight sem infraestrutura complexa.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "synap",
   "name": "Synap",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.linkrra.com/v1",
   "keyUrl": "https://linkrra.com/",
   "website": "https://linkrra.com/",
   "docsUrl": "https://openmodels.run/providers/linkrra",
   "offer": "Camada gratuita recorrente sem cartão de crédito no modelo qwen3-coder-30b (98.304 tokens de contexto, 4.096 max output, 10 RPM): 100.000 tokens/dia + 50 RPD nos primeiros 7 dias após cadastro, passando depois para 50.000 tokens/dia + 10 RPD permanentes (reset às 00:00 UTC, uso comercial permitido, Zero Data Retention).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "qwen3-coder-30b",
     "name": "qwen3-coder-30b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-1-flash",
     "name": "deepseek-v4-1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-flash-0731",
     "name": "deepseek-v4-flash-0731",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5-3",
     "name": "glm-5-3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5-3-flash",
     "name": "glm-5-3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax-m3-1-flash",
     "name": "minimax-m3-1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen4-35b-a3b",
     "name": "qwen4-35b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-8-27b-abliterated",
     "name": "qwen3-8-27b-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3-embedding-0-6b",
     "name": "qwen3-embedding-0-6b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss-20b",
     "name": "gpt-oss-20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemma-4-26b-a4b",
     "name": "gemma-4-26b-a4b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "text-generation-webui",
   "name": "Text Generation WebUI",
   "category": "local",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://127.0.0.1:5000/v1",
   "keyUrl": "https://github.com/oobabooga/text-generation-webui",
   "website": "https://github.com/oobabooga/text-generation-webui",
   "docsUrl": "",
   "offer": "100% gratuito, open-source e ilimitado localmente em GPU/CPU (suporta llama.cpp/GGUF, ExLlamaV2, Transformers, AutoGPTQ, AutoAWQ e HQQ). Suporta /v1/chat/completions, /v1/embeddings e /v1/models.",
   "limits": "",
   "notes": "https://github.com/oobabooga/text-generation-webui | https://github.com/oobabooga/text-generation-webui/wiki/12-%E2%80%90-OpenAI-API",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "token-harbor",
   "name": "Token Harbor",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://tokenharbor.ai/v1",
   "keyUrl": "https://tokenharbor.ai/",
   "website": "https://tokenharbor.ai/",
   "docsUrl": "https://tokenharbor.ai/docs/getting-started/quickstart",
   "offer": "Gateway unificado com saldo inicial $0 sem exigir cartão de crédito: modelos terminados em \":free\" funcionam gratuitamente sem consumir saldo, além de oferecer cache exato gratuito por 5 minutos (prompts idênticos custam $0) e 0% de markup padrão nos modelos pagos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "typhoon",
   "name": "Typhoon",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.opentyphoon.ai/v1",
   "keyUrl": "https://opentyphoon.ai/",
   "website": "https://opentyphoon.ai/",
   "docsUrl": "https://docs.opentyphoon.ai/en/api-reference/",
   "offer": "API gratuita recorrente sem exigir cartão de crédito para desenvolvedores e pesquisadores (limites padrão publicados de 5 req/s e 200 RPM nos modelos de chat; 2 req/s e 20 RPM no OCR; 100 RPM no ASR). Nota: max_tokens padrão é 150 se omitido (máximo 8.192 compartilhado entre prompt e resposta).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "typhoon-v2.5-30b-a3b-instruct",
     "name": "typhoon-v2.5-30b-a3b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "typhoon-v2.1-12b-instruct",
     "name": "typhoon-v2.1-12b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "typhoon-ocr",
     "name": "typhoon-ocr",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "typhoon-asr-realtime",
     "name": "typhoon-asr-realtime",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "uncensoredlabs",
   "name": "UncensoredLabs",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://uncensoredlabs.dev/v1",
   "keyUrl": "https://uncensoredlabs.dev/",
   "website": "https://uncensoredlabs.dev/",
   "docsUrl": "https://github.com/UncensoredLabs/uncensored-ai-api/blob/main/docs/models.md",
   "offer": "Gateway especializado em modelos abliterated (sem censura/recusas) e modelos padrão com janela de contexto de 1 milhão de tokens (1M), suporte a visão (até 10 imagens/req), tool calling, reasoning_effort e retenção zero de conversas nos servidores da aplicação. Opera com créditos pré-pagos/trial.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "qwen4-35b-a3b-abliterated",
     "name": "qwen4-35b-a3b-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4.1-flash-1017-abliterated",
     "name": "deepseek-v4.1-flash-1017-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4.1-flash-abliterated-fast",
     "name": "deepseek-v4.1-flash-abliterated-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash-abliterated",
     "name": "glm-5.3-flash-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-abliterated",
     "name": "glm-5.3-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k3.1-pro-abliterated",
     "name": "kimi-k3.1-pro-abliterated",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4.1-flash-fast",
     "name": "deepseek-v4.1-flash-fast",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax-m3.1-flash",
     "name": "minimax-m3.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "kimi-k3.1-pro",
     "name": "kimi-k3.1-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "vaaya",
   "name": "Vaaya",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://vaaya.ai/api/llm/v1",
   "keyUrl": "https://vaaya.ai/",
   "website": "https://vaaya.ai/",
   "docsUrl": "https://vaaya.ai/free-llm-api",
   "offer": "Camada gratuita recorrente sem exigir cartão de crédito: 200.000 tokens por dia (200K TPD) e 30 requisições por minuto (30 RPM) compartilhados entre os modelos gratuitos, com reset diário à meia-noite IST (15:30 horário de Brasília).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "vaaya/free",
     "name": "vaaya/free",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "vlm-run",
   "name": "VLM Run",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://gateway.vlm.run/v1/openai",
   "keyUrl": "https://www.vlmrun.com/",
   "website": "https://www.vlmrun.com/",
   "docsUrl": "https://docs.vlm.run/api-reference",
   "offer": "Plataforma especializada em inteligência visual (OCR de documentos/PDFs, VQA, detecção, segmentação e vídeo) com créditos de avaliação e Gateway gratuito durante o período de abertura.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "zai-org/glm-ocr",
     "name": "zai-org/glm-ocr",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/deepseek-ocr-2",
     "name": "deepseek-ai/deepseek-ocr-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "rednote-hilab/dots.mocr",
     "name": "rednote-hilab/dots.mocr",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "paddleocr/pp-ocrv6",
     "name": "paddleocr/pp-ocrv6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen3.5-0.8b",
     "name": "qwen3.5-0.8b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "vlmrun-orion-2:auto",
     "name": "vlmrun-orion-2:auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "vlmrun-orion-1:auto",
     "name": "vlmrun-orion-1:auto",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "vlm-1",
     "name": "vlm-1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "volcengine-ark",
   "name": "Volcengine Ark",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://ark.cn-beijing.volces.com/api/v3",
   "keyUrl": "https://www.volcengine.com/product/ark",
   "website": "https://www.volcengine.com/product/ark",
   "docsUrl": "https://docs.volcengine.com/docs/ark/base-url-and-authentication",
   "offer": "Concede cota/tokens gratuitos de avaliação por modelo no cadastro (exige conta Volcengine/ByteDance), seguido de cobrança pay-as-you-go ou planos mensais Coding/Agent.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "doubao-seed-2-0-pro-260215",
     "name": "doubao-seed-2-0-pro-260215",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-seed-2-0-code",
     "name": "doubao-seed-2-0-code",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-1.5-pro-32k",
     "name": "doubao-1.5-pro-32k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-1.5-pro-256k",
     "name": "doubao-1.5-pro-256k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-1.5-lite-32k",
     "name": "doubao-1.5-lite-32k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-seedream-5-0-260128",
     "name": "doubao-seedream-5-0-260128",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "doubao-seedance-2-0-260128",
     "name": "doubao-seedance-2-0-260128",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "wallaby",
   "name": "Wallaby",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://inference.runanywhere.ai/v1",
   "keyUrl": "https://models.dev/providers/wallaby",
   "website": "https://models.dev/providers/wallaby",
   "docsUrl": "https://docs.litellm.ai/docs/providers/wally",
   "offer": "Provedor de inferência hospedado com créditos de avaliação/trial e foco nos modelos da família Moonshot Kimi K3 com janela de contexto de 1M tokens, raciocínio (reasoning), tool calling e structured output (nota: parâmetro temperature não suportado nesses modelos).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "moonshotai/kimi-k3",
     "name": "moonshotai/kimi-k3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshotai/kimi-k3.1-pro",
     "name": "moonshotai/kimi-k3.1-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshotai/kimi-k3.1-pro-highspeed",
     "name": "moonshotai/kimi-k3.1-pro-highspeed",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "xkiro",
   "name": "xKiro",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.xkiro.com/v1",
   "keyUrl": "https://xkiro.com/",
   "website": "https://xkiro.com/",
   "docsUrl": "https://docs.xkiro.com/",
   "offer": "Gateway multi-provedor com failover automático e 145+ modelos, dos quais ~38 a 45 modelos são gratuitos para chamar sem necessidade de cartão de crédito. Todos os IDs exigem prefixo vendor/model.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "anthropic/claude-opus-5.5",
     "name": "anthropic/claude-opus-5.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "anthropic/claude-sonnet-5.6",
     "name": "anthropic/claude-sonnet-5.6",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-5.6-sol",
     "name": "openai/gpt-5.6-sol",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemini-4-neon",
     "name": "google/gemini-4-neon",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "z-ai/glm-5.4",
     "name": "z-ai/glm-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4.1-flash",
     "name": "deepseek/deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "z-ai",
   "name": "Z.ai",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.z.ai/api/paas/v4",
   "keyUrl": "https://z.ai/model-api",
   "website": "https://z.ai/model-api",
   "docsUrl": "https://docs.z.ai/api-reference/introduction",
   "offer": "Plataforma internacional oficial da Zhipu AI com modelos Flash gratuitos no console e planos Coding/Pay-as-you-go (thinking alternado via extra_body={\"thinking\": {\"type\": \"enabled\"}}).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "glm-5.4",
     "name": "glm-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3",
     "name": "glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.2",
     "name": "glm-5.2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.1",
     "name": "glm-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-4.7-flash",
     "name": "glm-4.7-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-4.5-flash",
     "name": "glm-4.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "zhipu-bigmodel",
   "name": "Zhipu BigModel",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://open.bigmodel.cn/api/paas/v4",
   "keyUrl": "https://open.bigmodel.cn/",
   "website": "https://open.bigmodel.cn/",
   "docsUrl": "https://docs.bigmodel.cn/",
   "offer": "Plataforma principal da Zhipu na China com camada gratuita permanente/recorrente em modelos Flash e ofertas promocionais frequentes (faturamento em CNY ¥).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "glm-4.7-flash",
     "name": "glm-4.7-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-4.5-flash",
     "name": "glm-4.5-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-4v-flash",
     "name": "glm-4v-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "cogview-3-flash",
     "name": "cogview-3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "cogvideox-flash",
     "name": "cogvideox-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.4",
     "name": "glm-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3",
     "name": "glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.1",
     "name": "glm-5.1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-4.7",
     "name": "glm-4.7",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-ocr",
     "name": "glm-ocr",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "zro",
   "name": "Zro",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://zro.moonmath.ai/v1",
   "keyUrl": "https://zro.moonmath.ai/",
   "website": "https://zro.moonmath.ai/",
   "docsUrl": "https://github.com/moonmath-ai/zro",
   "offer": "Serviço gratuito recorrente com cota diária voltada para aprendizado, testes e sessões leves de programação (sem exigir cartão de crédito; modelos Claude foram removidos em novembro de 2026, mantendo modelos open-weight de 1M de contexto).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "sambanova-cloud",
   "name": "SambaNova Cloud",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.sambanova.ai/v1",
   "keyUrl": "https://cloud.sambanova.ai/",
   "website": "https://cloud.sambanova.ai/",
   "docsUrl": "https://docs.sambanova.ai/docs/en/get-started/api-keys-urls",
   "offer": "Inferência ultrarrápida em chips RDU. Atualização 2026: o plano gratuito agora exige vincular um método de pagamento e comprar créditos iniciais para habilitar as chamadas de API (não libera mais requisições sem método de pagamento cadastrado).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "GLM-5.3",
     "name": "GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "MiniMax-M3.1-Flash",
     "name": "MiniMax-M3.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gemma-4-31B-it",
     "name": "gemma-4-31B-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-oss-120b",
     "name": "gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "nvidia-nim",
   "name": "NVIDIA NIM",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://integrate.api.nvidia.com/v1",
   "keyUrl": "https://build.nvidia.com/",
   "website": "https://build.nvidia.com/",
   "docsUrl": "https://build.nvidia.com/models",
   "offer": "Todos os modelos do catálogo oferecem camada gratuita de avaliação/prototipagem sem exigir cartão de crédito (basta criar e verificar uma conta NVIDIA Developer gratuita; limite compartilhado de ~40 RPM para desenvolvimento).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "nvidia/nemotron-3-ultra-550b-a55b",
     "name": "nvidia/nemotron-3-ultra-550b-a55b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3-super-120b-a12b",
     "name": "nvidia/nemotron-3-super-120b-a12b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/nemotron-3.5-lightning-30b-a3b",
     "name": "nvidia/nemotron-3.5-lightning-30b-a3b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nvidia/llama-3.1-70b-instruct",
     "name": "nvidia/llama-3.1-70b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta/llama-3.3-70b-instruct",
     "name": "meta/llama-3.3-70b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/deepseek-v4.1-flash",
     "name": "deepseek-ai/deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it",
     "name": "google/gemma-4-31b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.8-27b",
     "name": "qwen/qwen3.8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "cerebras",
   "name": "Cerebras",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.cerebras.ai/v1",
   "keyUrl": "https://cloud.cerebras.ai/",
   "website": "https://cloud.cerebras.ai/",
   "docsUrl": "https://inference-docs.cerebras.ai/",
   "offer": "Inferência de altíssima velocidade em chips Wafer-Scale Engine (WSE-3). Concede cota gratuita recorrente / free tier inicial sem exigir cartão de crédito (aprox. 5 a 15 RPM, 30K TPM e até 1 milhão de tokens/dia em modelos selecionados), seguido de planos Developer/Pay-as-you-go.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gpt-oss-120b",
     "name": "gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen-3-32b",
     "name": "qwen-3-32b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen-3-235b-a22b",
     "name": "qwen-3-235b-a22b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llama-3.3-70b",
     "name": "llama-3.3-70b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "llama3.1-8b",
     "name": "llama3.1-8b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "mistral-ai",
   "name": "Mistral AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.mistral.ai/v1",
   "keyUrl": "https://console.mistral.ai/",
   "website": "https://console.mistral.ai/",
   "docsUrl": "https://docs.mistral.ai/models",
   "offer": "Plano gratuito \"Experiment\" sem exigir cartão de crédito (voltado para avaliação/testes, sujeito à política de uso de dados para melhoria de modelos, com teto aproximado de ~1B tokens/mês e limites por RPS/TPM visíveis no Admin Console; Tiers pagos sobem conforme valor faturado acumulado: Tier 1 ao ativar pay-as-you-go, Tier 2 > €20, Tier 3 > €100).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "mistral-large-latest",
     "name": "mistral-large-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-medium-3-5",
     "name": "mistral-medium-3-5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-small-latest",
     "name": "mistral-small-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "ministral-3b-latest",
     "name": "ministral-3b-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "ministral-8b-latest",
     "name": "ministral-8b-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "ministral-14b-latest",
     "name": "ministral-14b-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "codestral-latest",
     "name": "codestral-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "devstral-2",
     "name": "devstral-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-ocr-latest",
     "name": "mistral-ocr-latest",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mistral-embed",
     "name": "mistral-embed",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "llm7-io",
   "name": "LLM7.io",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.llm7.io/v1",
   "keyUrl": "https://llm7.io/",
   "website": "https://llm7.io/",
   "docsUrl": "https://docs.llm7.io/guides/models-api",
   "offer": "Atualização final de 2026: o catálogo público ativo opera com um conjunto reduzido de modelos totalmente gratuitos (~3 modelos gratuitos ativos, como gpt-oss:20b e variantes leves), enquanto modelos frontier de alto custo passaram a exigir saldo pré-pago por token (com preço mínimo de $0.0001 por requisição).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "gpt-oss:20b",
     "name": "gpt-oss:20b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen3.8-Flash",
     "name": "Qwen3.8-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4.1-flash",
     "name": "deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-v4-flash:0731",
     "name": "deepseek-v4-flash:0731",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "glm-5.3-flash",
     "name": "glm-5.3-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-5.4",
     "name": "gpt-5.4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-5.6-luna",
     "name": "gpt-5.6-luna",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-6.2-astra",
     "name": "gpt-6.2-astra",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "hugging-face-inference-providers",
   "name": "Hugging Face Inference Providers",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://router.huggingface.co/v1",
   "keyUrl": "https://huggingface.co/docs/inference-providers/index",
   "website": "https://huggingface.co/docs/inference-providers/index",
   "docsUrl": "https://huggingface.co/pricing",
   "offer": "Unifica mais de 45.000 modelos através de 18+ provedores parceiros (Groq, Fireworks, SambaNova, Nebius, Together, Novita, Cerebras, etc.) sem taxa de markup adicional. Atualização final de 2026: contas gratuitas não contam mais com cota ilimitada — recebem apenas um micro-crédito mensal de avaliação (~$0.10/mês) ou exigem compra de créditos pré-pagos / plano PRO ($9/mês com $2.00/mês em créditos) ou modo BYOK (trazer sua própria chave do provedor parceiro).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "cloudflare-ai-gateway",
   "name": "Cloudflare AI Gateway",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "Account ID (ver URL base)",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}",
   "keyUrl": "https://developers.cloudflare.com/ai-gateway/",
   "website": "https://developers.cloudflare.com/ai-gateway/",
   "docsUrl": "https://dash.cloudflare.com/",
   "offer": "Plano gratuito permanente sem exigir cartão de crédito: inclui cache de respostas, rate limiting, fallbacks automáticos entre provedores, analytics e até 100.000 logs armazenados por gateway (o custo dos tokens depende do provedor chamado ou do Workers AI).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "truefoundry-ai-gateway",
   "name": "TrueFoundry AI Gateway",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://llm-gateway.truefoundry.com/api/inference/openai/v1",
   "keyUrl": "https://www.truefoundry.com/ai-gateway",
   "website": "https://www.truefoundry.com/ai-gateway",
   "docsUrl": "https://docs.truefoundry.com/gateway",
   "offer": "Gateway corporativo de baixíssima latência (~3–4 ms de overhead) que conecta mais de 2.500 modelos (AWS Bedrock, GCP Vertex AI, Azure, OpenAI, Anthropic, Groq, vLLM/SGLang próprios). Possui plano gratuito inicial (até 30.000 requisições/mês sem cartão de crédito) para desenvolvedores e implantação SaaS, VPC ou On-Premise.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "opencode-zen",
   "name": "OpenCode Zen",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://opencode.ai/zen/v1",
   "keyUrl": "https://opencode.ai/",
   "website": "https://opencode.ai/",
   "docsUrl": "https://opencode.ai/docs/zen/",
   "offer": "Gateway oficial curado pela equipe do agente OpenCode, otimizado e testado especificamente para tarefas de engenharia de software e tool calling em terminal. Mantém um conjunto selecionado de modelos gratuitos recorrentes (identificados como Free no painel/CLI) além de modelos pagos a preço de custo sem markup.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "deepinfra",
   "name": "DeepInfra",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.deepinfra.com/v1/openai",
   "keyUrl": "https://deepinfra.com/",
   "website": "https://deepinfra.com/",
   "docsUrl": "https://deepinfra.com/docs/openai_api",
   "offer": "Opera com créditos iniciais de avaliação (trial) no cadastro, seguido de modelo pay-as-you-go sem taxa mensal e alguns dos preços mais baixos por milhão de tokens do mercado, com política de Zero Data Retention (não armazena prompts nem respostas para treino).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro",
     "name": "deepseek-ai/DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-R1-0528",
     "name": "deepseek-ai/DeepSeek-R1-0528",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-27B",
     "name": "Qwen/Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "name": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-235B-A22B",
     "name": "Qwen/Qwen3-235B-A22B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/Llama-3.3-70B-Instruct",
     "name": "meta-llama/Llama-3.3-70B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it",
     "name": "google/gemma-4-31b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BAAI/bge-m3",
     "name": "BAAI/bge-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "novita-ai",
   "name": "Novita AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.novita.ai/v3/openai",
   "keyUrl": "https://novita.ai/",
   "website": "https://novita.ai/",
   "docsUrl": "https://novita.ai/docs/api-reference/model-apis-llm-create-chat-completion",
   "offer": "Concede créditos iniciais gratuitos de avaliação no cadastro (ex.: US$ 0,50 a US$ 1,00 em bônus inicial), seguido de cobrança pay-as-you-go por token e aluguel de GPUs serverless.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek/deepseek-v4.1-flash",
     "name": "deepseek/deepseek-v4.1-flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-v4-pro",
     "name": "deepseek/deepseek-v4-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek/deepseek-r1-0528",
     "name": "deepseek/deepseek-r1-0528",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3.8-27b",
     "name": "qwen/qwen3.8-27b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen/qwen3-coder-480b-a35b-instruct",
     "name": "qwen/qwen3-coder-480b-a35b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/glm-5.3",
     "name": "zai-org/glm-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "moonshotai/kimi-k3.1-pro",
     "name": "moonshotai/kimi-k3.1-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "minimax/minimax-m3",
     "name": "minimax/minimax-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/llama-3.3-70b-instruct",
     "name": "meta-llama/llama-3.3-70b-instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "together-ai",
   "name": "Together AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.together.xyz/v1",
   "keyUrl": "https://www.together.ai/",
   "website": "https://www.together.ai/",
   "docsUrl": "https://docs.together.ai/docs/openai-api-compatibility",
   "offer": "Concede créditos iniciais gratuitos de avaliação no cadastro para testar modelos serverless, seguido de cobrança pay-as-you-go por token (com descontos de 50% na Batch API) ou endpoints dedicados.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro",
     "name": "deepseek-ai/DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-R1",
     "name": "deepseek-ai/DeepSeek-R1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-27B",
     "name": "Qwen/Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8",
     "name": "Qwen/Qwen3-Coder-480B-A35B-Instruct-FP8",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-235B-A22B-fp8-tput",
     "name": "Qwen/Qwen3-235B-A22B-fp8-tput",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/Llama-3.3-70B-Instruct-Turbo",
     "name": "meta-llama/Llama-3.3-70B-Instruct-Turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it",
     "name": "google/gemma-4-31b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BAAI/bge-large-en-v1.5",
     "name": "BAAI/bge-large-en-v1.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "nebius-ai-studio",
   "name": "Nebius AI Studio",
   "category": "trial",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.studio.nebius.ai/v1",
   "keyUrl": "https://studio.nebius.ai/",
   "website": "https://studio.nebius.ai/",
   "docsUrl": "https://docs.nebius.com/studio/inference/api",
   "offer": "Plataforma europeia de nuvem de IA com créditos gratuitos de avaliação para novos usuários, alta velocidade de inferência, suporte a Batch API com 50% de desconto e política estrita de Zero Data Retention (não treina com dados de clientes).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-ai/DeepSeek-V4.1-Flash",
     "name": "deepseek-ai/DeepSeek-V4.1-Flash",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-V4-Pro",
     "name": "deepseek-ai/DeepSeek-V4-Pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-ai/DeepSeek-R1-0528",
     "name": "deepseek-ai/DeepSeek-R1-0528",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3.8-27B",
     "name": "Qwen/Qwen3.8-27B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "name": "Qwen/Qwen3-Coder-480B-A35B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "Qwen/Qwen3-235B-A22B",
     "name": "Qwen/Qwen3-235B-A22B",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "zai-org/GLM-5.3",
     "name": "zai-org/GLM-5.3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "meta-llama/Llama-3.3-70B-Instruct",
     "name": "meta-llama/Llama-3.3-70B-Instruct",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "openai/gpt-oss-120b",
     "name": "openai/gpt-oss-120b",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "google/gemma-4-31b-it",
     "name": "google/gemma-4-31b-it",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "BAAI/bge-m3",
     "name": "BAAI/bge-m3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "black-forest-labs/flux-schnell",
     "name": "black-forest-labs/flux-schnell",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "deepseek",
   "name": "DeepSeek",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.deepseek.com/v1",
   "keyUrl": "https://platform.deepseek.com/",
   "website": "https://platform.deepseek.com/",
   "docsUrl": "https://api-docs.deepseek.com/",
   "offer": "Não possui camada gratuita permanente (modelo pré-pago pay-as-you-go), mas oferece preços extremamente baixos por milhão de tokens, sem limites fixos de rate limit por conta (opera com fila dinâmica e keep-alive) e cache de contexto automático com até 90% de desconto em cache hit.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "deepseek-chat",
     "name": "deepseek-chat",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "deepseek-reasoner",
     "name": "deepseek-reasoner",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "voyage-ai",
   "name": "Voyage AI",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.voyageai.com/v1",
   "keyUrl": "https://www.voyageai.com/",
   "website": "https://www.voyageai.com/",
   "docsUrl": "https://docs.voyageai.com/docs/embeddings",
   "offer": "Camada gratuita generosa e permanente: concede 200 milhões de tokens gratuitos (200M tokens) por conta nos modelos atuais (voyage-3.5, voyage-3.5-lite, voyage-code-3, rerank-2.5, etc.), sem exigir cartão de crédito para começar (rate limit inicial de 3 RPM e 10K TPM até vincular método de pagamento, quando os limites sobem drasticamente).",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "voyage-3.5",
     "name": "voyage-3.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-3.5-lite",
     "name": "voyage-3.5-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-3-large",
     "name": "voyage-3-large",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-code-3",
     "name": "voyage-code-3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-finance-2",
     "name": "voyage-finance-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-law-2",
     "name": "voyage-law-2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "voyage-multimodal-3",
     "name": "voyage-multimodal-3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "rerank-2.5",
     "name": "rerank-2.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "rerank-2.5-lite",
     "name": "rerank-2.5-lite",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "jina-ai",
   "name": "Jina AI",
   "category": "keyless",
   "requiresKey": false,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.jina.ai/v1",
   "keyUrl": "https://jina.ai/",
   "website": "https://jina.ai/",
   "docsUrl": "https://jina.ai/embeddings/",
   "offer": "Concede 1 milhão de tokens gratuitos iniciais por chave (e uso gratuito limitado sem chave nos endpoints r.jina.ai / s.jina.ai com rate limit por IP), seguido de pacotes pré-pagos de tokens sem expiração.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "jina-embeddings-v4",
     "name": "jina-embeddings-v4",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "jina-embeddings-v3",
     "name": "jina-embeddings-v3",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "jina-clip-v2",
     "name": "jina-clip-v2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "jina-reranker-v2-base-multilingual",
     "name": "jina-reranker-v2-base-multilingual",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "jina-reranker-m0",
     "name": "jina-reranker-m0",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "mixedbread",
   "name": "Mixedbread",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api.mixedbread.com/v1",
   "keyUrl": "https://www.mixedbread.com/",
   "website": "https://www.mixedbread.com/",
   "docsUrl": "https://www.mixedbread.com/docs",
   "offer": "Concede US$ 5 em créditos gratuitos iniciais no cadastro sem exigir cartão de crédito (equivalente a dezenas de milhões de tokens de embeddings ou milhares de páginas de OCR/parsing), seguido de cobrança pay-as-you-go com preços muito baixos.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "mixedbread-ai/mxbai-embed-large-v1",
     "name": "mixedbread-ai/mxbai-embed-large-v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mixedbread-ai/deepset-mxbai-embed-de-large-v1",
     "name": "mixedbread-ai/deepset-mxbai-embed-de-large-v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mxbai-embed-2d-large-v1",
     "name": "mxbai-embed-2d-large-v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mixedbread-ai/mxbai-rerank-large-v2",
     "name": "mixedbread-ai/mxbai-rerank-large-v2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mixedbread-ai/mxbai-rerank-base-v2",
     "name": "mixedbread-ai/mxbai-rerank-base-v2",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mixedbread-ai/mxbai-rerank-xsmall-v1",
     "name": "mixedbread-ai/mxbai-rerank-xsmall-v1",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "mxbai-parse",
     "name": "mxbai-parse",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "nomic",
   "name": "Nomic",
   "category": "recurring",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": false,
   "baseUrl": "https://api-atlas.nomic.ai/v1",
   "keyUrl": "https://www.nomic.ai/",
   "website": "https://www.nomic.ai/",
   "docsUrl": "https://docs.nomic.ai/atlas/embeddings-and-models/text-embeddings",
   "offer": "Concede cota gratuita inicial de tokens de embedding (ex.: 1 milhão de tokens gratuitos no plano starter) sem exigir cartão de crédito, além de todos os pesos serem 100% open-source (Apache 2.0) para rodar offline via Ollama, llama.cpp ou Hugging Face.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [
    {
     "id": "nomic-embed-text-v2-moe",
     "name": "nomic-embed-text-v2-moe",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nomic-embed-text-v1.5",
     "name": "nomic-embed-text-v1.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "nomic-embed-vision-v1.5",
     "name": "nomic-embed-vision-v1.5",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "9router",
   "name": "9Router",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:20128/v1",
   "keyUrl": "https://9router.com/",
   "website": "https://9router.com/",
   "docsUrl": "https://github.com/decolua/9router",
   "offer": "100% gratuito e open-source (executa localmente via npx 9router ou Docker). Especializado em conectar contas de assinatura web (Claude Pro, Gemini, Codex, Qwen, iFlow, etc.) e APIs gratuitas com fallback automático em cascata quando uma conta atinge rate limit ou cota diária.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "omniroute",
   "name": "OmniRoute",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:20128/v1",
   "keyUrl": "https://github.com/diegosouzapw/OmniRoute",
   "website": "https://github.com/diegosouzapw/OmniRoute",
   "docsUrl": "",
   "offer": "100% gratuito e open-source (fork avançado/evolução focada em escala e resiliência). Inclui health checks automáticos, circuit breaker, rotação de múltiplas chaves por provedor, compressão opcional de histórico de tokens e controle granular de fallback.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "litellm",
   "name": "LiteLLM",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:4000/v1",
   "keyUrl": "https://www.litellm.ai/",
   "website": "https://www.litellm.ai/",
   "docsUrl": "https://docs.litellm.ai/docs/simple_proxy",
   "offer": "Versão open-source (MIT) 100% gratuita e ilimitada via CLI (\"litellm --config config.yaml\") ou Docker. Traduz o formato OpenAI para mais de 100 provedores nativos (AWS Bedrock, Vertex AI, Azure, Anthropic, OpenAI, Groq, Mistral, Cohere, Ollama, etc.) com retries, cooldowns e fallback.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "bifrost",
   "name": "Bifrost",
   "category": "local",
   "requiresKey": true,
   "keyOptional": true,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": true,
   "isLocal": true,
   "baseUrl": "http://localhost:8080/v1",
   "keyUrl": "https://www.getbifrost.ai/",
   "website": "https://www.getbifrost.ai/",
   "docsUrl": "https://docs.getbifrost.ai/",
   "offer": "Gateway open-source escrito em Go (Apache 2.0) com overhead inferior a 11 microssegundos (~50x mais rápido que proxies em Python). Instala e roda com um único comando (\"npx -y @maximhq/bifrost\" ou Docker), incluindo UI web integrada, cache semântico, balanceamento de carga, fallback automático e suporte nativo a servidores MCP.",
   "limits": "",
   "notes": "",
   "sourceUrl": null,
   "freeModels": [],
   "compat": "openai",
   "verified": "2026-12-30"
  },
  {
   "id": "openai",
   "name": "OpenAI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.openai.com/v1",
   "keyUrl": "https://platform.openai.com/api-keys",
   "website": "https://platform.openai.com/api-keys",
   "docsUrl": "https://platform.openai.com/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": [
    {
     "id": "gpt-4o-mini",
     "name": "gpt-4o-mini",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "gpt-4o",
     "name": "gpt-4o",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ]
  },
  {
   "id": "anthropic",
   "name": "Anthropic (Claude)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.anthropic.com/v1",
   "keyUrl": "https://console.anthropic.com/settings/keys",
   "website": "https://console.anthropic.com/settings/keys",
   "docsUrl": "https://docs.anthropic.com",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Compatibilidade OpenAI parcial. O endpoint nativo é /v1/messages.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "partial",
   "freeModels": []
  },
  {
   "id": "xai",
   "name": "xAI (Grok)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.x.ai/v1",
   "keyUrl": "https://console.x.ai",
   "website": "https://console.x.ai",
   "docsUrl": "https://docs.x.ai",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "perplexity",
   "name": "Perplexity",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.perplexity.ai",
   "keyUrl": "https://www.perplexity.ai/settings/api",
   "website": "https://www.perplexity.ai/settings/api",
   "docsUrl": "https://docs.perplexity.ai",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": [
    {
     "id": "sonar",
     "name": "sonar",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "sonar-pro",
     "name": "sonar-pro",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ]
  },
  {
   "id": "azure-openai",
   "name": "Azure OpenAI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "recurso e deployment",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://{resource}.openai.azure.com/openai/deployments/{deployment}",
   "keyUrl": "https://portal.azure.com",
   "website": "https://portal.azure.com",
   "docsUrl": "https://learn.microsoft.com/azure/ai-services/openai/",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Substitua {resource} e {deployment} pela URL do seu deployment.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "partial",
   "freeModels": []
  },
  {
   "id": "aws-bedrock",
   "name": "AWS Bedrock",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "região",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://bedrock-runtime.{region}.amazonaws.com",
   "keyUrl": "https://console.aws.amazon.com/bedrock",
   "website": "https://console.aws.amazon.com/bedrock",
   "docsUrl": "https://docs.aws.amazon.com/bedrock/",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Exige assinatura AWS SigV4. Não funciona com chave simples de API.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  },
  {
   "id": "vertex-ai",
   "name": "Google Vertex AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "projeto e região",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://{region}-aiplatform.googleapis.com/v1/projects/{project}/locations/{region}/endpoints/openapi",
   "keyUrl": "https://console.cloud.google.com/vertex-ai",
   "website": "https://console.cloud.google.com/vertex-ai",
   "docsUrl": "https://cloud.google.com/vertex-ai/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Usa token OAuth da conta Google Cloud, não API key simples.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "partial",
   "freeModels": []
  },
  {
   "id": "replicate",
   "name": "Replicate",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.replicate.com/v1",
   "keyUrl": "https://replicate.com/account/api-tokens",
   "website": "https://replicate.com/account/api-tokens",
   "docsUrl": "https://replicate.com/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "API própria (não OpenAI). Conexão ainda não roteável.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  },
  {
   "id": "moonshot",
   "name": "Moonshot AI (Kimi)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.moonshot.cn/v1",
   "keyUrl": "https://platform.moonshot.cn/console/api-keys",
   "website": "https://platform.moonshot.cn/console/api-keys",
   "docsUrl": "https://platform.moonshot.cn/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": [
    {
     "id": "moonshot-v1-8k",
     "name": "moonshot-v1-8k",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ]
  },
  {
   "id": "dashscope",
   "name": "Alibaba DashScope (Qwen)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
   "keyUrl": "https://dashscope-intl.console.aliyun.com/apiKey",
   "website": "https://dashscope-intl.console.aliyun.com/apiKey",
   "docsUrl": "https://www.alibabacloud.com/help/model-studio",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": [
    {
     "id": "qwen-plus",
     "name": "qwen-plus",
     "contextTokens": null,
     "vision": false,
     "featured": false
    },
    {
     "id": "qwen-turbo",
     "name": "qwen-turbo",
     "contextTokens": null,
     "vision": false,
     "featured": false
    }
   ]
  },
  {
   "id": "qianfan",
   "name": "Baidu Qianfan (ERNIE)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://qianfan.baidubce.com/v2",
   "keyUrl": "https://console.bce.baidu.com/qianfan/ais/console/apiKey",
   "website": "https://console.bce.baidu.com/qianfan/ais/console/apiKey",
   "docsUrl": "https://cloud.baidu.com/doc/qianfan",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "hunyuan",
   "name": "Tencent Hunyuan",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.hunyuan.cloud.tencent.com/v1",
   "keyUrl": "https://console.cloud.tencent.com/hunyuan",
   "website": "https://console.cloud.tencent.com/hunyuan",
   "docsUrl": "https://cloud.tencent.com/document/product/1729",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "minimax",
   "name": "MiniMax",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.minimax.io/v1",
   "keyUrl": "https://platform.minimax.io",
   "website": "https://platform.minimax.io",
   "docsUrl": "https://platform.minimax.io/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "01ai",
   "name": "01.AI (Yi)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.lingyiwanwu.com/v1",
   "keyUrl": "https://platform.lingyiwanwu.com",
   "website": "https://platform.lingyiwanwu.com",
   "docsUrl": "https://platform.lingyiwanwu.com/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "stepfun",
   "name": "StepFun",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.stepfun.com/v1",
   "keyUrl": "https://platform.stepfun.com",
   "website": "https://platform.stepfun.com",
   "docsUrl": "https://platform.stepfun.com/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "reka",
   "name": "Reka AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.reka.ai/v1",
   "keyUrl": "https://platform.reka.ai",
   "website": "https://platform.reka.ai",
   "docsUrl": "https://docs.reka.ai",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "partial",
   "freeModels": []
  },
  {
   "id": "writer",
   "name": "Writer",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.writer.com/v1",
   "keyUrl": "https://dev.writer.com",
   "website": "https://dev.writer.com",
   "docsUrl": "https://dev.writer.com/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "partial",
   "freeModels": []
  },
  {
   "id": "databricks",
   "name": "Databricks Model Serving",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "workspace",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://{workspace}.cloud.databricks.com/serving-endpoints",
   "keyUrl": "https://docs.databricks.com/en/machine-learning/model-serving/",
   "website": "https://docs.databricks.com/en/machine-learning/model-serving/",
   "docsUrl": "https://docs.databricks.com",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Substitua {workspace} pelo seu workspace.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "anyscale",
   "name": "Anyscale Endpoints",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.endpoints.anyscale.com/v1",
   "keyUrl": "https://app.endpoints.anyscale.com",
   "website": "https://app.endpoints.anyscale.com",
   "docsUrl": "https://docs.anyscale.com",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "lepton",
   "name": "Lepton AI",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": true,
   "accountHint": "nome do endpoint",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://{model}.lepton.run/api/v1",
   "keyUrl": "https://www.lepton.ai",
   "website": "https://www.lepton.ai",
   "docsUrl": "https://www.lepton.ai/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "Substitua {model} pelo nome do seu endpoint.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "aimlapi",
   "name": "AI/ML API",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.aimlapi.com/v1",
   "keyUrl": "https://aimlapi.com/app/keys",
   "website": "https://aimlapi.com/app/keys",
   "docsUrl": "https://docs.aimlapi.com",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "openai",
   "freeModels": []
  },
  {
   "id": "fal",
   "name": "fal.ai (mídia)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://fal.run",
   "keyUrl": "https://fal.ai/dashboard/keys",
   "website": "https://fal.ai/dashboard/keys",
   "docsUrl": "https://fal.ai/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "API de mídia (imagem, vídeo, áudio), não compatível com chat OpenAI.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  },
  {
   "id": "stability",
   "name": "Stability AI (imagem)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.stability.ai",
   "keyUrl": "https://platform.stability.ai/account/keys",
   "website": "https://platform.stability.ai/account/keys",
   "docsUrl": "https://platform.stability.ai/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "API de imagem própria. Não roteável para chat.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  },
  {
   "id": "aleph-alpha",
   "name": "Aleph Alpha",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.aleph-alpha.com",
   "keyUrl": "https://app.aleph-alpha.com",
   "website": "https://app.aleph-alpha.com",
   "docsUrl": "https://docs.aleph-alpha.com",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "API própria. Não roteável para chat OpenAI.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  },
  {
   "id": "elevenlabs",
   "name": "ElevenLabs (voz)",
   "category": "paid",
   "requiresKey": true,
   "keyOptional": false,
   "requiresAccountId": false,
   "accountHint": "",
   "phoneRequired": false,
   "noCard": false,
   "isLocal": false,
   "baseUrl": "https://api.elevenlabs.io/v1",
   "keyUrl": "https://elevenlabs.io/app/settings/api-keys",
   "website": "https://elevenlabs.io/app/settings/api-keys",
   "docsUrl": "https://elevenlabs.io/docs",
   "offer": "Sem camada gratuita: pago por uso.",
   "limits": "",
   "notes": "API de áudio. Não roteável para chat.",
   "verified": "2026-12-30",
   "sourceUrl": null,
   "compat": "none",
   "freeModels": []
  }
 ]
};
});

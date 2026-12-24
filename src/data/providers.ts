// Written from modelgear's own catalogue, src/modelgear/catalog.py, on 23 December 2026.
export type Kind = "maker" | "gateway" | "host" | "cloud" | "local";

export type Provider = { name: string; label: string; kind: Kind; free: boolean; logo: boolean };

export const providers: Provider[] = [
  {
    "name": "anthropic",
    "label": "Anthropic",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "openai",
    "label": "OpenAI",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "gemini",
    "label": "Google Gemini",
    "kind": "maker",
    "free": true,
    "logo": true
  },
  {
    "name": "deepseek",
    "label": "DeepSeek",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "mistral",
    "label": "Mistral",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "xai",
    "label": "xAI",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "meta",
    "label": "Meta",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "moonshot",
    "label": "Moonshot AI",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "zai",
    "label": "Z.ai",
    "kind": "maker",
    "free": true,
    "logo": true
  },
  {
    "name": "qwen",
    "label": "Alibaba Qwen",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "minimax",
    "label": "MiniMax",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "xiaomi",
    "label": "Xiaomi",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "stepfun",
    "label": "StepFun",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "longcat",
    "label": "LongCat",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "ling",
    "label": "Ant Ling",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "cohere",
    "label": "Cohere",
    "kind": "maker",
    "free": true,
    "logo": true
  },
  {
    "name": "sarvam",
    "label": "Sarvam AI",
    "kind": "maker",
    "free": false,
    "logo": false
  },
  {
    "name": "inception",
    "label": "Inception",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "arcee",
    "label": "Arcee AI",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "poolside",
    "label": "Poolside",
    "kind": "maker",
    "free": true,
    "logo": true
  },
  {
    "name": "upstage",
    "label": "Upstage",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "reka",
    "label": "Reka",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "morph",
    "label": "Morph",
    "kind": "maker",
    "free": false,
    "logo": true
  },
  {
    "name": "openrouter",
    "label": "OpenRouter",
    "kind": "gateway",
    "free": true,
    "logo": true
  },
  {
    "name": "vercel",
    "label": "Vercel AI Gateway",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "huggingface",
    "label": "Hugging Face",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "opencode",
    "label": "OpenCode Zen",
    "kind": "gateway",
    "free": true,
    "logo": true
  },
  {
    "name": "kilo",
    "label": "Kilo",
    "kind": "gateway",
    "free": true,
    "logo": true
  },
  {
    "name": "poe",
    "label": "Poe",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "requesty",
    "label": "Requesty",
    "kind": "gateway",
    "free": false,
    "logo": false
  },
  {
    "name": "helicone",
    "label": "Helicone",
    "kind": "gateway",
    "free": false,
    "logo": false
  },
  {
    "name": "llmgateway",
    "label": "LLM Gateway",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "zenmux",
    "label": "ZenMux",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "aihubmix",
    "label": "AIHubMix",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "aimlapi",
    "label": "AI/ML API",
    "kind": "gateway",
    "free": false,
    "logo": true
  },
  {
    "name": "nanogpt",
    "label": "NanoGPT",
    "kind": "gateway",
    "free": false,
    "logo": false
  },
  {
    "name": "edenai",
    "label": "Eden AI",
    "kind": "gateway",
    "free": false,
    "logo": false
  },
  {
    "name": "cortecs",
    "label": "Cortecs",
    "kind": "gateway",
    "free": false,
    "logo": false
  },
  {
    "name": "groq",
    "label": "Groq",
    "kind": "host",
    "free": true,
    "logo": true
  },
  {
    "name": "cerebras",
    "label": "Cerebras",
    "kind": "host",
    "free": true,
    "logo": true
  },
  {
    "name": "nvidia",
    "label": "NVIDIA",
    "kind": "host",
    "free": true,
    "logo": true
  },
  {
    "name": "sambanova",
    "label": "SambaNova",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "together",
    "label": "Together AI",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "fireworks",
    "label": "Fireworks",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "deepinfra",
    "label": "DeepInfra",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "nebius",
    "label": "Nebius",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "novita",
    "label": "Novita AI",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "siliconflow",
    "label": "SiliconFlow",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "baseten",
    "label": "Baseten",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "friendli",
    "label": "Friendli",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "featherless",
    "label": "Featherless",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "parasail",
    "label": "Parasail",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "chutes",
    "label": "Chutes",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "inference-net",
    "label": "Inference.net",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "gmicloud",
    "label": "GMI Cloud",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "io-net",
    "label": "io.net",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "wandb",
    "label": "Weights & Biases",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "modelscope",
    "label": "ModelScope",
    "kind": "host",
    "free": true,
    "logo": true
  },
  {
    "name": "ollama-cloud",
    "label": "Ollama Cloud",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "venice",
    "label": "Venice",
    "kind": "host",
    "free": false,
    "logo": true
  },
  {
    "name": "tinfoil",
    "label": "Tinfoil",
    "kind": "host",
    "free": false,
    "logo": false
  },
  {
    "name": "bedrock",
    "label": "Amazon Bedrock",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "azure",
    "label": "Microsoft Azure",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "cloudflare",
    "label": "Cloudflare",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "snowflake",
    "label": "Snowflake Cortex",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "digitalocean",
    "label": "DigitalOcean",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "byteplus",
    "label": "BytePlus ModelArk",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "tencent",
    "label": "Tencent Cloud",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "scaleway",
    "label": "Scaleway",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "ovhcloud",
    "label": "OVHcloud",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "ionos",
    "label": "IONOS",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "hetzner",
    "label": "Hetzner",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "infomaniak",
    "label": "Infomaniak",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "nscale",
    "label": "Nscale",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "vultr",
    "label": "Vultr",
    "kind": "cloud",
    "free": false,
    "logo": false
  },
  {
    "name": "crusoe",
    "label": "Crusoe",
    "kind": "cloud",
    "free": false,
    "logo": true
  },
  {
    "name": "ollama",
    "label": "Ollama",
    "kind": "local",
    "free": false,
    "logo": true
  },
  {
    "name": "lmstudio",
    "label": "LM Studio",
    "kind": "local",
    "free": false,
    "logo": true
  },
  {
    "name": "llamacpp",
    "label": "llama.cpp",
    "kind": "local",
    "free": false,
    "logo": false
  },
  {
    "name": "vllm",
    "label": "vLLM",
    "kind": "local",
    "free": false,
    "logo": true
  },
  {
    "name": "jan",
    "label": "Jan",
    "kind": "local",
    "free": false,
    "logo": false
  },
  {
    "name": "docker",
    "label": "Docker Model Runner",
    "kind": "local",
    "free": false,
    "logo": false
  },
  {
    "name": "localai",
    "label": "LocalAI",
    "kind": "local",
    "free": false,
    "logo": false
  },
  {
    "name": "koboldcpp",
    "label": "KoboldCpp",
    "kind": "local",
    "free": false,
    "logo": false
  }
];

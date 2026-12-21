export type Brand = "anthropic" | "claude" | "openai" | "google" | "googlegemini" | "opencode" | "deepseek" | "qwen" | "antigravity"

export interface CatalogItem { id: string, brand: Brand, provider: string }

export const modelCatalog: CatalogItem[] = [
  { id: "Fable 5.2", brand: "anthropic", provider: "Anthropic" },
  { id: "Opus 5.5", brand: "anthropic", provider: "Anthropic" },
  { id: "Sonnet 5.5", brand: "anthropic", provider: "Anthropic" },
  { id: "Haiku 5.5", brand: "anthropic", provider: "Anthropic" },
  { id: "GPT 6.3 Astra", brand: "openai", provider: "OpenAI" },
  { id: "Gemini 4 Neon", brand: "googlegemini", provider: "Google" },
  { id: "DeepSeek V4", brand: "deepseek", provider: "DeepSeek" },
  { id: "Qwen 3", brand: "qwen", provider: "Alibaba" },
]

export const harnessCatalog: CatalogItem[] = [
  { id: "Codex", brand: "openai", provider: "OpenAI" },
  { id: "Claude Code", brand: "claude", provider: "Anthropic" },
  { id: "Antigravity", brand: "antigravity", provider: "Google" },
  { id: "OpenCode", brand: "opencode", provider: "OpenCode" },
]

export const allModels = modelCatalog.map(m => m.id)
export const allHarnesses = harnessCatalog.map(h => h.id)

export interface Requirements {
  allowedModels: string[]
  allowedHarnesses: string[]
  minContext: number
}

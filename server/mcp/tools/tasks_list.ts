import { defineMcpTool } from "vite-hub/mcp"
import { z } from "zod"

export default defineMcpTool({
  title: "List tasks",
  description: "List available prompts by tag, model, harness or provider.",
  input: z.object({
    tag: z.string().optional(),
    model: z.string().optional().describe("Model name"),
    harness: z.string().optional().describe("Agent name"),
    provider: z.string().optional().describe("Model provider"),
  }),
  annotations: { title: "List tasks", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  handler: async filter => openPrompts(await catalogue(), filter),
})

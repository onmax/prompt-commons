import { defineMcpTool } from "vite-hub/mcp"
import { z } from "zod"

export default defineMcpTool({
  title: "Claim a task",
  description: "Get the prompt, workspace, skills, constraints, destination and claim ID. Other people can work on the same prompt.",
  input: z.object({ promptId: z.string().max(100) }),
  annotations: { title: "Claim a task", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  handler: ({ promptId }, { caller }) => caller?.user?.id ? claimPrompt(promptId, caller.user.id) : { error: "Sign in first." },
})

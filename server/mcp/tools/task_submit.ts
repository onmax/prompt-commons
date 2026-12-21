import { defineMcpTool } from "vite-hub/mcp"
import { z } from "zod"

export default defineMcpTool({
  title: "Submit a result",
  description: "Submit a result URL for secret scanning and creator review.",
  input: z.object({
    claimId: z.string().max(2000),
    result: z.string().max(2000).regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(?:pull\/\d+|commit\/[a-f0-9]{7,64}|blob\/[\w.\/-]+)$/i).describe("URL of the pull request, file or commit."),
    model: z.string().max(2000),
    harness: z.string().max(2000),
    provider: z.string().max(2000).optional(),
    context: z.number().int().positive().optional().describe("Context window in tokens, required if the problem specifies a minimum."),
    tokens: z.number().int().nonnegative().describe("Self-reported usage. Does not affect ranking."),
    usageProof: z.string().regex(/^[a-f0-9]{64}$/i).optional().describe("Optional session digest. It cannot verify usage on its own."),
    answer: z.string().max(2000).optional().describe("One-sentence answer for comparison."),
    summary: z.string().max(2000).optional(),
  }),
  annotations: { title: "Submit a result", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  handler: (input, { caller }) => caller?.user?.name ? submitAttempt(caller.user, input) : { error: "Sign in first." },
})

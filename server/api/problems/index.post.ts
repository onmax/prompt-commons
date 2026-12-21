import { z } from "zod"

import { allHarnesses, allModels } from "#shared/catalog"

const repo = z.string().max(200).regex(/^[\w.-]+\/[\w.-]+$/)
const body = z.object({
  title: z.string().trim().min(3).max(200),
  goal: z.string().trim().min(3).max(200),
  prompts: z.array(z.string().trim().min(3).max(16000)).min(1).max(20),
  repos: z.array(z.object({ url: z.string().max(220).regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/), branch: z.string().max(200).regex(/^[\w][\w./-]*$/).default("main") })).max(12).default([]),
  skills: z.array(z.string().max(256)).max(20).default([]),
  tags: z.array(z.string().max(256)).max(20).default([]),
  requirements: z.object({ allowedModels: z.array(z.enum(allModels)).min(1).max(20), allowedHarnesses: z.array(z.enum(allHarnesses)).min(1).max(20), minContext: z.number().int().nonnegative() }),
  optionalMcps: z.array(z.string().max(256)).max(20).default([]),
  destination: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("own") }),
    z.object({ kind: z.enum(["pr", "fork"]), repo }),
    z.object({ kind: z.literal("file"), repo, path: z.string().min(1).max(500) }),
  ]),
  budget: z.number().int().positive().optional(),
})

export default defineEventHandler(async (event) => {
  const user = await sessionUser(event)
  if (!user) throw createError({ statusCode: 401, statusMessage: "Sign in with GitHub to publish" })
  if (!event.req.headers.get("content-type")?.startsWith("application/json")) throw createError({ statusCode: 415 })
  const input = await readValidatedBody(event, body.parse)
  if (scanText(JSON.stringify(input)).length) throw createError({ statusCode: 400, statusMessage: "Remove possible secrets" })
  return createProblem(user, input)
})

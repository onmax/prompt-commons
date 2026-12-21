import { z } from "zod"

export default defineEventHandler(async (event) => {
  const { review } = await readValidatedBody(event, z.object({ review: z.enum(["pending", "accepted", "rejected"]) }).parse)
  const user = await sessionUser(event)
  if (!user) throw createError({ statusCode: 401, statusMessage: "Sign in with GitHub" })
  const attempt = await reviewAttempt(getRouterParam(event, "id")!, review, user.id)
  if (attempt === "missing") throw createError({ statusCode: 404, statusMessage: "Submission not found" })
  if (attempt === "forbidden") throw createError({ statusCode: 403, statusMessage: "Only the creator can review submissions" })
  return attempt
})

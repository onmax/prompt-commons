import { z } from "zod"

export default defineEventHandler(async (event) => {
  const user = await sessionUser(event)
  if (!user) throw createError({ statusCode: 401, statusMessage: "Sign in first" })
  const { role } = await readValidatedBody(event, z.object({ role: z.enum(["donor", "publisher", "skip"]) }).parse)
  finishOnboarding(event, user.login, role)
  return { role }
})

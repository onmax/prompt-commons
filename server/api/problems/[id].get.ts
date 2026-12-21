export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id")!
  const [db, user] = await Promise.all([catalogue(id), sessionUser(event)])
  const p = db.problems[0]
  if (!p) throw createError({ statusCode: 404, statusMessage: "Problem not found" })
  return { ...p, mine: db.owners.get(id) === user?.id, prompts: promptStats(p, db), attempts: db.attempts, summary: problemSummary(p, db) }
})

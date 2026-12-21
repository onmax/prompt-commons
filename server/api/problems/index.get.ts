export default defineEventHandler(async (event) => {
  const [db, user] = await Promise.all([catalogue(), sessionUser(event)])
  return { problems: db.problems.map(p => ({ ...problemSummary(p, db), mine: db.owners.get(p.id) === user?.id })), me: user?.login ?? null }
})

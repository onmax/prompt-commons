export default defineEventHandler(async (event) => {
  const user = await sessionUser(event)
  return { user: user?.login, attempts: user ? await contributions(user.id) : [] }
})

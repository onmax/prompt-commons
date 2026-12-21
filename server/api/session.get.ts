export default defineEventHandler(async event => ({ user: await sessionUser(event) }))

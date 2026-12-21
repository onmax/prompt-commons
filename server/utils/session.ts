import type { H3Event } from "vite-hub/server"

export async function sessionUser(event: H3Event) {
  const session = await useAuth(event).api.getSession({ headers: event.req.headers })
  if (!session) return null
  const { id, name } = session.user
  const role = getCookie(event, "role_" + name)
  return { ...userProfile(name), id, role: role === "donor" || role === "publisher" ? role : null, onboarded: Boolean(role) }
}

export function finishOnboarding(event: H3Event, login: string, role: string) {
  setCookie(event, "role_" + login, role, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 31536000 })
}

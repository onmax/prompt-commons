// A signed-in person without onboarding is sent to /bienvenida once per login.
export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === "/bienvenida" || to.path === "/oauth/consent" || to.path === "/entrar") return
  const { user } = await useSession()
  const prompted = useCookie("tokena-prompted", { maxAge: 60 * 60 * 24 * 30, sameSite: "lax" })
  if (!user.value || user.value.onboarded || prompted.value === user.value.login) return
  prompted.value = user.value.login
  return navigateTo(to.path === "/mis-problemas" ? "/bienvenida?volver=mis-problemas" : "/bienvenida")
})

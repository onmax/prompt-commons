export function useSession() {
  const session = useFetch("/api/session", { key: "session", ...(import.meta.server && { dedupe: "defer", getCachedData: (key, app, ctx) => ctx.cause === "initial" ? app.payload.data[key] : undefined }) })
  const busy = ref(false)
  const signInError = ref("")
  const route = useRoute()

  async function signIn() {
    if (import.meta.server) return
    if (busy.value) return
    busy.value = true
    signInError.value = ""
    let callbackURL = "/"
    if (typeof route.query.sig === "string") callbackURL = "/oauth/consent" + window.location.search
    else if (route.path === "/bienvenida") callbackURL = route.query.volver === "mis-problemas" ? "/bienvenida?volver=mis-problemas" : "/bienvenida"
    else if (route.query.volver === "mis-problemas") callbackURL = "/mis-problemas"
    else if (route.query.volver === "conectar") callbackURL = "/conectar"
    try {
      const { url } = await $fetch<{ url: string }>("/api/auth/sign-in/social", {
        method: "POST", body: { provider: "github", callbackURL, disableRedirect: true },
      })
      window.location.assign(url)
    } catch {
      signInError.value = "Couldn’t sign in. Please try again."
      busy.value = false
    }
  }

  async function saveRole(role: "donor" | "publisher" | "skip") {
    const { role: saved } = await $fetch("/api/onboarding", { method: "POST", body: { role } })
    const user = session.data.value?.user
    if (user) session.data.value = { user: { ...user, role: saved === "skip" ? null : saved, onboarded: true } }
  }

  return session.then(({ data }) => ({ saveRole, signIn, signInError, busy, user: computed(() => data.value?.user ?? null) }))
}

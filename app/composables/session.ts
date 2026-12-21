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
    const callbackURL = typeof route.query.sig === "string"
      ? "/oauth/consent" + window.location.search
      : route.query.volver === "mis-problemas" ? "/mis-problemas" : "/"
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

  return session.then(({ data }) => ({ signIn, signInError, busy, user: computed(() => data.value?.user ?? null) }))
}

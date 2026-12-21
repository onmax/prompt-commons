export type ThemeMode = "system" | "light" | "dark"

// "system" leaves <html> without a class, so the kit tokens follow prefers-color-scheme in CSS (no flash).
// A manual choice is a cookie, so the server renders the class on the first paint too.
export function useTheme() {
  return useCookie<ThemeMode>("tokena-theme", { default: () => "system", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" })
}

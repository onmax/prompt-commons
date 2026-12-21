import { sql } from "drizzle-orm"
import { defineAuth, type AuthAccessAuthorize } from "vite-hub/auth"
import { authDatabase } from "vite-hub/auth/database"
import { mcpOAuth } from "vite-hub/auth/mcp"

const origin = "https://promptcommons.onmax.me"
const authorizeConsole: AuthAccessAuthorize = async ({ user }) => {
  const { db } = useDatabase("default")
  const owner = await db.get(sql`SELECT 1 FROM account WHERE user_id = ${user.id} AND provider_id = 'github' AND account_id = '22072217'`)
  return Boolean(owner)
}

export default defineAuth(() => ({
  access: {
    routes: [
      { route: "/_vitehub/**", authorize: authorizeConsole },
      { route: "/api/_vitehub/console/**", authorize: authorizeConsole },
    ],
  },
  appName: "Prompt Commons",
  disabledPaths: ["/update-user"],
  baseURL: origin,
  database: authDatabase(),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      mapProfileToUser: profile => ({ name: profile.login }),
    },
  },
  plugins: mcpOAuth({ resource: origin + "/mcp", loginPage: "/entrar", consentPage: "/oauth/consent" }),
}))

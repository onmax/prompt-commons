import { defineAuth } from "vite-hub/auth"
import { authDatabase } from "vite-hub/auth/database"
import { mcpOAuth } from "vite-hub/auth/mcp"

const origin = "https://promptcommons.onmax.me"
export default defineAuth(() => ({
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

import { defineDatabase } from "vite-hub/database"
import { sqliteTable, text } from "drizzle-orm/sqlite-core"
import type { Attempt, Problem } from "../utils/store"

export const problems = sqliteTable("problems", {
  id: text().primaryKey(),
  owner: text().notNull(),
  data: text({ mode: "json" }).$type<Problem>().notNull(),
})
export const claims = sqliteTable("claims", {
  id: text().primaryKey(),
  owner: text().notNull(),
  problemId: text().notNull().references(() => problems.id),
  promptId: text().notNull(),
})
export const attempts = sqliteTable("attempts", {
  id: text().primaryKey(),
  owner: text().notNull(),
  claim: text().unique().notNull().references(() => claims.id),
  problemId: text().notNull().references(() => problems.id),
  data: text({ mode: "json" }).$type<Attempt>().notNull(),
})
export default defineDatabase({ schema: { problems, claims, attempts } })

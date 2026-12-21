import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { registerHooks } from "node:module"
import { DatabaseSync } from "node:sqlite"
import test from "node:test"
import { defineAuth } from "vite-hub/auth"
import { signIn } from "@vite-hub/auth/test"
import { drizzle } from "drizzle-orm/node-sqlite"

// Resolve the Nuxt shared alias and the extensionless server import in Node's TS loader.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "#shared/catalog") return next(new URL("../shared/catalog.ts", import.meta.url).href, context)
    if (specifier === "../databases/default") return next(specifier + ".ts", context)
    return next(specifier, context)
  },
})
const store = await import("../server/utils/store.ts")

test("a claim belongs to one contributor and only the publisher can review", async (t) => {
  const sqlite = new DatabaseSync(":memory:")
  t.after(() => sqlite.close())
  const dir = "server/databases/default/migrations"
  for (const migration of readdirSync(dir).filter(name => /^\d/.test(name)).sort())
    sqlite.exec(readFileSync(dir + "/" + migration + "/migration.sql", "utf8"))
  const db = drizzle({ client: sqlite })
  globalThis.useDatabase = () => ({ db })
  t.after(() => { delete globalThis.useDatabase })
  const secret = crypto.randomUUID()
  const auth = defineAuth(() => ({ database: "memory", secret, baseURL: "http://localhost" }))
  const { user: author } = await signIn({ name: "author", email: "author@example.com" }, auth)
  const { user: donor } = await signIn({ name: "donor", email: "donor@example.com" }, auth)
  assert.notEqual(author.id, donor.id)
  const task = await store.createProblem(author, {
    title: "Test", goal: "Test", prompts: ["Verify a result"], tags: [], repos: [], skills: [], optionalMcps: [],
    budget: 200, destination: { kind: "own" },
    requirements: { allowedModels: ["GPT 6.3 Astra"], allowedHarnesses: ["Codex"], minContext: 100 },
  })
  const { claimId } = await store.claimPrompt(task.prompts[0].id, donor.id)
  const input = { claimId, result: "https://github.com/donor/test/commit/abcdef0", tokens: 100, model: "GPT 6.3 Astra", context: 200, harness: "Codex" }
  assert.ok((await store.submitAttempt(author, input)).error)
  for (const invalid of [{ model: "other" }, { context: 50 }, { tokens: 201 }, { answer: "secret=" + "x".repeat(20) }])
    assert.ok((await store.submitAttempt(donor, { ...input, ...invalid })).error)
  const saved = await store.submitAttempt(donor, input)
  assert.ok(saved.ok)
  assert.ok((await store.submitAttempt(donor, input)).error)
  assert.equal(await store.reviewAttempt(saved.attemptId, "accepted", donor.id), "forbidden")
  await store.reviewAttempt(saved.attemptId, "accepted", author.id)
  assert.equal((await store.contributions(donor.id))[0].review, "accepted")
  assert.equal(store.rankings(await store.catalogue()).global[0].accepted, 1)
})

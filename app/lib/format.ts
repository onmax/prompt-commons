import { harnessCatalog, modelCatalog } from "~~/shared/catalog"

export const submissionSummary = (attempts: number, donors: number) =>
  `${attempts} ${attempts === 1 ? "submission" : "submissions"} from ${donors} ${donors === 1 ? "contributor" : "contributors"}`

export const tokens = (n: number) => n >= 1_000_000 ? `${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)} M` : n >= 1000 ? `${Math.round(n / 1000)} k` : String(n)

type Tone = "neutral" | "success" | "warning" | "error" | "info"

export const problemStatus: Record<string, { label: string, tone: Tone }> = {
  open: { label: "Open", tone: "info" },
  paused: { label: "Paused", tone: "warning" },
  closed: { label: "Closed", tone: "neutral" },
}
export const reviewStatus: Record<string, { label: string, tone: Tone }> = {
  pending: { label: "Pending", tone: "warning" },
  accepted: { label: "Accepted", tone: "success" },
  rejected: { label: "Rejected", tone: "error" },
}
export const scanStatus: Record<string, { label: string, tone: Tone }> = {
  passed: { label: "No secrets detected in the submission text or URL. Linked files were not checked.", tone: "success" },
  flagged: { label: "Flagged", tone: "error" },
}

export const context = (n: number) => n >= 1_000_000 ? `${n / 1_000_000} M` : `${Math.round(n / 1000)} k`
export const shortUrl = (u: string) => u.replace(/^https:\/\/github\.com\//, "")
export const repoName = (u: string) => shortUrl(u)

export const modelBrand = (name: string) => modelCatalog.find(m => name.includes(m.id))?.brand ?? "unknown"
export const harnessBrand = (name: string) => harnessCatalog.find(h => h.id === name)?.brand ?? "unknown"

/** One entry per brand; the label lists every name that shares it. */
export function uniqueBrands(entries: { brand: string, label: string }[]) {
  const by = new Map<string, string[]>()
  for (const e of entries) by.set(e.brand, [...new Set([...(by.get(e.brand) ?? []), e.label])])
  return [...by].map(([brand, names]) => ({ brand, label: names.join(", ") }))
}

<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { repoName } from "@/lib/format"
import { allHarnesses, allModels, harnessCatalog, modelCatalog } from "~~/shared/catalog"

useSeoMeta({ title: "Publish · Prompt Commons" })
const { user } = await useSession()
const list = (s: string) => s.split(",").map(x => x.trim()).filter(Boolean)
const form = reactive({
  title: "",
  prompts: [""],
  repos: [{ url: "", branch: "main" }],
  tags: "", skills: "", models: [...allModels], harnesses: [...allHarnesses], minContext: "0", optionalMcps: "",
  kind: "own", repo: "", path: "", budget: "",
})
const groups = [
  { label: "Allowed models", items: modelCatalog, selected: form.models },
  { label: "Allowed agents", items: harnessCatalog, selected: form.harnesses },
]
const showRepos = ref(false)
watch(() => form.kind, kind => { if (kind !== "own") showRepos.value = true })
const repoOptions = computed(() => form.repos.map(r => repoName(r.url.replace(/\/$/, ""))).filter(Boolean))
const destRepo = computed(() => repoOptions.value.includes(form.repo) ? form.repo : repoOptions.value[0] || "")
const busy = ref(false)
const toggle = (list: string[], id: string) => { const i = list.indexOf(id); if (i >= 0) list.splice(i, 1); else list.push(id) }

async function publish() {
  busy.value = true
  try {
    const p = await $fetch<{ id: string }>("/api/problems", {
      method: "POST",
      body: {
        title: form.title.trim(), goal: form.prompts[0]!.trim().slice(0, 180),
        prompts: form.prompts.map(x => x.trim()).filter(Boolean),
        repos: form.repos.filter(r => r.url).map(r => ({ url: r.url.trim().replace(/\/$/, ""), branch: r.branch.trim() || "main" })),
        skills: list(form.skills.replaceAll("\n", ",")), tags: list(form.tags.toLowerCase()),
        requirements: { allowedModels: form.models, allowedHarnesses: form.harnesses, minContext: Number(form.minContext) },
        optionalMcps: list(form.optionalMcps),
        destination: form.kind === "own" ? { kind: "own" } : { kind: form.kind, repo: destRepo.value, path: form.kind === "file" ? form.path : undefined },
        budget: Number(form.budget) || undefined,
      },
    })
    await navigateTo(`/p/${p.id}`)
  } catch {
    toast("Check your prompt and repository settings.")
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <PageHead title="Publish a problem" :parent="{ title: 'Explore', to: '/' }" />
  <form class="flex max-w-2xl flex-col gap-6" @submit.prevent="publish">
    <div class="grid gap-2">
      <Label for="title">Title</Label>
      <Input id="title" v-model="form.title" required minlength="3" placeholder="What should we solve?" />
    </div>
    <div class="grid gap-3">
      <Label for="prompt-0">Detailed prompt</Label>
      <div v-for="(_, i) in form.prompts" :key="i" class="flex items-start gap-2">
        <Textarea :id="`prompt-${i}`" v-model="form.prompts[i]" :aria-label="`Prompt ${i + 1}`" rows="6" minlength="3" :required="i === 0" placeholder="Describe the task, include any context and explain how to check the result." />
        <Button v-if="form.prompts.length > 1" type="button" variant="ghost" size="icon-sm" :aria-label="`Remove prompt ${i + 1}`" @click="form.prompts.splice(i, 1)"><XIcon /></Button>
      </div>
      <Button type="button" variant="secondary" size="sm" class="justify-self-start" @click="form.prompts.push('')">Add prompt</Button>
    </div>
    <div class="grid gap-2">
      <Label for="tags">Tags</Label><Input id="tags" v-model="form.tags" placeholder="math, docs, tests" />
      <Label for="kind">Submit results via</Label>
      <NativeSelect id="kind" v-model="form.kind">
        <option value="own">Contributor’s own repository</option>
        <option value="fork">Fork of my repository</option>
        <option value="pr">Pull request to my repository</option>
        <option value="file">File in my repository</option>
      </NativeSelect>
    </div>
    <div v-if="form.kind !== 'own' || showRepos" class="grid gap-2">
      <Label for="source">Workspace repositories</Label>
      <div v-for="(r, i) in form.repos" :key="i" class="flex items-center gap-2">
        <Input :id="i ? 'source-' + i : 'source'" v-model="r.url" type="url" pattern="https://github.com/[^/]+/[^/]+/?" :aria-label="`Repository URL ${i+1}`" :required="form.kind !== 'own' && i === 0" placeholder="https://github.com/owner/repo" />
        <Input v-model="r.branch" :aria-label="`Branch ${i+1}`" placeholder="main" class="w-24" />
        <Button v-if="form.repos.length > 1" type="button" variant="ghost" size="icon-sm" aria-label="Remove repository" @click="form.repos.splice(i, 1)"><XIcon /></Button>
      </div>
      <Button type="button" variant="secondary" size="sm" class="justify-self-start" @click="form.repos.push({url: '', branch: 'main'})">Add repository</Button>
      <template v-if="form.kind !== 'own' && repoOptions.length > 1">
        <Label for="repo">Target repository</Label>
        <NativeSelect id="repo" :model-value="destRepo" @update:model-value="form.repo = $event ?? ''"><option v-for="r in repoOptions" :key="r" :value="r">{{ r }}</option></NativeSelect>
      </template>
      <template v-if="form.kind === 'file'"><Label for="path">File path</Label><Input id="path" v-model="form.path" required placeholder="out/result.md" /></template>
    </div>
    <Button v-else type="button" variant="ghost" size="sm" class="self-start" @click="showRepos = true">Add workspace repository</Button>
    <details>
      <summary class="cursor-pointer text-sm font-medium">Optional settings</summary>
      <div class="mt-5 grid gap-4">
        <div class="grid gap-2">
          <Label for="skills">Skill URLs</Label>
          <Textarea id="skills" v-model="form.skills" rows="2" placeholder="https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines" />
          <p class="text-xs text-muted-foreground">One source per line, in the format accepted by <code>npx skills add</code>.</p>
        </div>
        <div class="grid gap-2"><Label for="mcps">Suggested MCP servers</Label><Input id="mcps" v-model="form.optionalMcps" placeholder="GitHub, Playwright" /></div>
        <fieldset v-for="group in groups" :key="group.label" class="flex flex-wrap gap-2">
          <legend class="mb-2 text-sm font-medium">{{ group.label }}</legend>
          <Button v-for="item in group.items" :key="item.id" type="button" size="sm" :variant="group.selected.includes(item.id) ? 'secondary' : 'ghost'" :aria-pressed="group.selected.includes(item.id)" :disabled="group.selected.length === 1 && group.selected.includes(item.id)" @click="toggle(group.selected, item.id)">
            <BrandIcon :brand="item.brand" :label="item.id" />{{ item.id }}
          </Button>
        </fieldset>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="grid gap-2"><Label for="ctx">Minimum context window</Label><NativeSelect id="ctx" v-model="form.minContext"><option value="0">Any size</option><option v-for="n in [32000,128000,200000,1000000]" :key="n" :value="String(n)">{{ n.toLocaleString('en') }} tokens</option></NativeSelect></div>
          <div class="grid gap-2"><Label for="budget">Token limit per attempt</Label><Input id="budget" v-model="form.budget" type="number" min="1" placeholder="No limit" /></div>
        </div>
      </div>
    </details>
    <div class="flex flex-wrap justify-end gap-2">
      <NuxtLink to="/" :class="buttonVariants({ variant: 'ghost' })">Cancel</NuxtLink>
      <Button v-if="user" type="submit" :disabled="busy">Publish</Button>
      <NuxtLink v-else to="/entrar" :class="buttonVariants()">Sign in with GitHub</NuxtLink>
    </div>
  </form>
</template>

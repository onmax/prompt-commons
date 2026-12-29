<script setup lang="ts">
import { CopyButton } from "vite-hub/ui"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const url = `${useRequestURL().origin}/mcp`
const tab = ref("claude")
const copyFailed = ref(false)
const agents = [
  { id: "claude", label: "Claude Code", brand: "claude", instruction: "Run this command in your project’s terminal.", copy: "Copy Claude Code command", code: `claude mcp add --transport http prompt-commons ${url}` },
  { id: "codex", label: "Codex", brand: "openai", instruction: "Add these lines to ~/.codex/config.toml, then restart Codex.", copy: "Copy Codex configuration", code: `[mcp_servers.prompt-commons]\nurl = "${url}"` },
  { id: "other", label: "Other", brand: "", instruction: "Add this URL as a remote HTTP server in your agent’s MCP settings.", copy: "Copy MCP server URL", code: url },
]
</script>

<template>
  <Tabs v-model="tab" class="min-w-0" @update:model-value="copyFailed = false">
    <TabsList aria-label="Coding agent">
      <TabsTrigger v-for="agent in agents" :key="agent.id" :value="agent.id" class="flex h-11! items-center gap-1.5 px-2!">
        <BrandIcon v-if="agent.brand" :brand="agent.brand" :label="agent.label" aria-hidden="true" />{{ agent.label }}
      </TabsTrigger>
    </TabsList>
    <TabsContent v-for="agent in agents" :key="agent.id" :value="agent.id" class="min-w-0 gap-2! text-sm">
      <p class="text-pretty [overflow-wrap:anywhere]">{{ agent.instruction }}</p>
      <div class="flex items-center gap-2 rounded-lg bg-muted ps-3 pe-1 py-1">
        <pre class="min-w-0 flex-1 whitespace-pre-wrap py-2 font-mono text-xs leading-5 [overflow-wrap:anywhere]"><code class="bg-transparent! p-0!">{{ agent.code }}</code></pre>
        <CopyButton :value="agent.code" :copy-label="agent.copy" class="size-11! shrink-0" @copy="copyFailed = false" @error="copyFailed = true" />
      </div>
      <p v-if="copyFailed" class="text-vh-text-error" role="alert">Couldn’t copy. Select the text above and copy it manually.</p>
      <p v-if="agent.id === 'other'" class="text-muted-foreground">Authorize Prompt Commons in your agent’s MCP settings.</p>
      <p v-else class="text-muted-foreground">To sign in, run <code class="[overflow-wrap:anywhere]">{{ agent.id }} mcp login prompt-commons</code> in your terminal and follow the browser prompts.</p>
    </TabsContent>
  </Tabs>
  <p class="text-sm text-pretty text-muted-foreground">
    To check the connection, ask it to list available prompts with <code>tasks_list</code>.
  </p>
</template>

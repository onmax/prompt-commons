<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import { NativeSelect } from "@/components/ui/native-select"
import { Button } from "@/components/ui/button"

useSeoMeta({ title: "Rankings · Prompt Commons" })
const { data } = await useFetch("/api/rankings")
const only = ref("")
const creator = computed(() => data.value!.creators.find(c => c.creator === only.value))
const donors = computed(() => creator.value?.donorsRanking ?? data.value!.global)
const person = ref("")
const selectedDay = ref<number>()
const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", timeZone: "UTC" })
const timeline = computed(() => {
  const people = donors.value.filter(d => !person.value || d.donor === person.value)
  let submitted = 0
  let accepted = 0
  return data.value!.dates.map((date, i) => {
    for (const d of people) {
      submitted += d.activity[i]!
      accepted += d.acceptedDaily[i]!
    }
    return { date: dateFormat.format(new Date(date)), submitted, accepted }
  })
})
const latest = computed(() => timeline.value.at(-1)!)
const point = computed(() => timeline.value[selectedDay.value ?? -1] ?? latest.value)
const topAccepted = computed(() => Math.max(1, ...data.value!.creators.map(c => c.accepted)))
function pick(login: string) {
  person.value = ""
  only.value = only.value === login ? "" : login
  if (only.value) document.getElementById("evolucion")?.scrollIntoView({ behavior: "smooth" })
}
</script>

<template>
  <PageHead title="Rankings" />

  <section id="evolucion" class="flex scroll-mt-12 flex-col gap-3" aria-label="Activity over the last 14 days">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-sm font-medium">Last 14 days</h2>
      <Button v-if="creator" variant="ghost" size="xs" @click="pick(creator.creator)">{{ creator.name }}<XIcon aria-hidden="true" /></Button>
      <NativeSelect v-model="person" aria-label="Activity for" class="w-36">
        <option value="">Everyone</option>
        <option v-for="d in donors" :key="d.donor" :value="d.donor">{{ d.name }}</option>
      </NativeSelect>
    </div>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums" aria-live="polite">
      <span class="inline-flex items-center gap-1.5"><span class="size-2 rounded-full bg-primary" />{{ point.accepted }} accepted</span>
      <span class="inline-flex items-center gap-1.5"><span class="size-2 rounded-full bg-primary/55" />{{ point.submitted }} submitted</span>
      <span class="ms-auto text-muted-foreground">Through {{ point.date }}</span>
    </div>
    <div class="flex h-32 gap-1 sm:gap-2" @mouseleave="selectedDay = undefined">
      <button v-for="(day, i) in timeline" :key="day.date" type="button"
        class="flex min-w-0 flex-1 items-end rounded-sm hover:bg-muted focus-visible:outline-ring"
        :class="{ 'bg-muted': selectedDay === i }"
        :aria-label="`Through ${day.date}, ${day.accepted} accepted out of ${day.submitted} submitted`"
        @mouseenter="selectedDay = i" @focus="selectedDay = i" @click="selectedDay = i" @blur="selectedDay = undefined">
        <span class="flex w-full items-end rounded-t-sm bg-primary/55" :style="{ height: (day.submitted / (latest.submitted || 1)) * 100 + '%' }">
          <span class="w-full rounded-t-sm bg-primary" :style="{ height: (day.accepted / (day.submitted || 1)) * 100 + '%' }" />
        </span>
      </button>
    </div>
    <div class="flex justify-between text-xs text-muted-foreground"><span>{{ timeline[0]!.date }}</span><span>Cumulative by submission date</span><span>{{ latest.date }}</span></div>
  </section>

  <section aria-labelledby="personas" class="flex flex-col gap-2">
    <h2 id="personas" class="text-sm font-medium">Contributors by accepted results</h2>
    <ol class="-mx-3 flex flex-col gap-1">
      <li v-for="(d, i) in donors" :key="d.donor" class="group/row grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-x-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted">
        <span class="text-sm tabular-nums text-muted-foreground">{{ i + 1 }}</span>
        <span class="flex min-w-0 items-center gap-3">
          <UserAvatar :login="d.donor" :name="d.name" class="size-8" />
          <span class="min-w-0 leading-tight"><span class="block truncate text-sm">{{ d.name }}</span><span class="block truncate text-xs text-muted-foreground">{{ d.donor }}</span></span>
        </span>
        <span class="text-end text-sm tabular-nums" title="Accepted results">{{ d.accepted }}<span class="ms-1 text-xs text-muted-foreground">accepted</span></span>
      </li>
    </ol>
  </section>

  <section aria-labelledby="creadores" class="flex flex-col gap-2">
    <h2 id="creadores" class="text-sm font-medium">Creators</h2>
    <ol class="-mx-3 flex flex-col gap-1">
      <li v-for="(c, i) in data!.creators" :key="c.creator">
        <Button variant="ghost" :aria-pressed="only === c.creator" class="group/row h-auto w-full justify-start gap-4 rounded-xl px-3 py-2.5 font-normal" :class="only === c.creator ? 'bg-muted' : ''" @click="pick(c.creator)">
          <span class="w-5 text-start text-sm tabular-nums text-muted-foreground">{{ i + 1 }}</span>
          <UserAvatar :login="c.creator" :name="c.name" class="size-8" />
          <span class="min-w-0 flex-1 text-start leading-tight"><span class="block truncate text-sm">{{ c.name }}</span><span class="block truncate text-xs text-muted-foreground">{{ c.problems }} problems · {{ c.donors }} people</span></span>
          <span class="hidden h-1.5 w-28 overflow-hidden rounded-full bg-muted lg:block" aria-hidden="true"><span class="block h-full rounded-full bg-primary" :style="{ width: `${(c.accepted / topAccepted) * 100}%` }" /></span>
          <span class="w-24 text-end text-sm tabular-nums" title="Accepted results">{{ c.accepted }}<span class="ms-1 text-xs text-muted-foreground">accepted</span></span>
        </Button>
      </li>
    </ol>
  </section>
</template>

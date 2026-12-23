<template>
  <section
    v-if="store.countryTotals.length"
    aria-labelledby="stamps-title"
    class="relative isolate overflow-hidden rounded-lg border bg-card print:hidden"
  >
    <GuillocheArt class="absolute inset-0 -z-10 size-full text-ink-green opacity-[0.13]" />
    <h2 id="stamps-title" class="px-4 pt-3 text-sm font-bold">Destination country</h2>
    <ul class="flex snap-x gap-1 overflow-x-auto px-3 pt-1 pb-3">
      <li v-for="(country, index) in store.countryTotals" :key="country.key" class="snap-start">
        <button
          type="button"
          :aria-pressed="selected.includes(country.key)"
          :aria-label="`${country.label}, ${country.net.tickets} net tickets`"
          class="group block rounded-md p-1.5 transition-[background-color,opacity] outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring aria-pressed:bg-secondary aria-pressed:ring-2 aria-pressed:ring-primary"
          :class="{ 'opacity-55 hover:opacity-100': isDimmed(country.key) }"
          @click="handleCountryClick(country.key)"
        >
          <StampMark
            :main="String(country.net.tickets)"
            :top="SHORT_NAME[country.key] ?? country.label"
            bottom="net tickets"
            :shape="country.stamp?.shape"
            :ink="country.stamp?.ink"
            class="h-[5.25rem] w-[8.25rem]"
            :class="TILTS[index % TILTS.length]"
          />
        </button>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import GuillocheArt from '@/components/blocks/GuillocheArt.vue'
import StampMark from '@/components/blocks/StampMark.vue'

const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2']
const SHORT_NAME: Record<string, string> = { 'United Arab Emirates': 'UAE', 'United Kingdom': 'UK' }

const store = useReportStore()
const selected = computed(() => store.filters.destinationCountries)

const isDimmed = (country: string) => selected.value.length > 0 && !selected.value.includes(country)
const handleCountryClick = (country: string) => store.toggleValue('destinationCountries', country)
</script>

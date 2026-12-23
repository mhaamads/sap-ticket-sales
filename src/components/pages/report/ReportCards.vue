<template>
  <div class="overflow-hidden rounded-lg border bg-card">
    <article v-for="row in store.rows" :key="row.key" class="border-b">
      <button
        type="button"
        class="flex w-full items-center gap-2 px-4 pt-3.5 pb-2 text-start -outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
        :aria-expanded="isOpen(row.key)"
        @click="handleRowClick(row.key)"
      >
        <RowLabel :row="row" :max-sale="maxSale" class="flex-1" />
        <ChevronRight
          class="size-5 shrink-0 text-muted-foreground transition-transform"
          :class="{ 'rotate-90': isOpen(row.key) }"
        />
      </button>
      <div class="px-4 pb-3.5"><TotalsGrid :totals="row" /></div>
      <TicketList v-if="isOpen(row.key)" :records="row.records" class="border-t bg-background" />
    </article>
    <div class="bg-shell px-4 py-4 text-shell-foreground">
      <h2 class="mb-1 font-bold">Grand total</h2>
      <TotalsGrid :totals="store.totals" is-inverted />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import RowLabel from '@/components/pages/report/RowLabel.vue'
import TicketList from '@/components/pages/report/TicketList.vue'
import TotalsGrid from '@/components/pages/report/TotalsGrid.vue'

const store = useReportStore()
const { maxSale } = useReportColumns()

const isOpen = (key: string) => store.openKeys.includes(key)
const handleRowClick = (key: string) => store.toggleRow(key)
</script>

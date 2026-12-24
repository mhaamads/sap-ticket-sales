<template>
  <div class="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
    <article
      v-for="row in rows"
      :key="row.key"
      class="rounded-2xl border bg-background px-4 py-3.5"
    >
      <RowToggle :row="row" class="mb-3 text-sm" />
      <TotalsGrid :totals="row" />
      <section
        v-for="entry in getEntries(row)"
        :key="entry.id"
        class="mt-3 border-t pt-2 text-sm"
        @dblclick="handleEntryDblclick(entry)"
      >
        <EntryLabel :entry="entry" class="mb-1 justify-between" />
        <TotalsGrid :totals="sumSales([entry])" />
      </section>
    </article>
    <div class="rounded-2xl border px-4 py-3.5 md:col-span-full">
      <h2 class="mb-2 text-sm font-medium">Total</h2>
      <TotalsGrid :totals="store.totals" />
    </div>
  </div>
</template>

<script setup lang="ts">
import EntryLabel from '@/components/pages/report/EntryLabel.vue'
import RowToggle from '@/components/pages/report/RowToggle.vue'
import TotalsGrid from '@/components/pages/report/TotalsGrid.vue'
import type { ReportRow } from '@/types/models/report.model'
import type { Sale } from '@/types/models/sale.model'
import { sumSales } from '@/utils/report'

defineProps<{ rows: ReportRow[] }>()

const store = useReportStore()
const salesStore = useSalesStore()

const getEntries = ({ key, entries }: ReportRow) =>
  store.expandedKeys.includes(key) ? entries : []
const handleEntryDblclick = (entry: Sale) => salesStore.openForm(entry)
</script>

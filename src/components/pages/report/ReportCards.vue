<template>
  <div class="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
    <article
      v-for="row in rows"
      :key="row.key"
      class="rounded-2xl border bg-background px-4 py-3.5"
    >
      <RowLabel :row="row" class="mb-3 block text-sm" />
      <TotalsGrid :totals="row" />
    </article>
    <div class="rounded-2xl border px-4 py-3.5 md:col-span-full">
      <h2 class="mb-2 text-sm font-medium">Total</h2>
      <TotalsGrid :totals="store.totals" />
    </div>
  </div>
</template>

<script setup lang="ts">
import RowLabel from '@/components/pages/report/RowLabel.vue'
import TotalsGrid from '@/components/pages/report/TotalsGrid.vue'
import type { ReportRow } from '@/types/models/report.model'

defineProps<{ rows: ReportRow[] }>()

const store = useReportStore()
</script>

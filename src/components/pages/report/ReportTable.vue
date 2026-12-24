<template>
  <div class="overflow-x-auto rounded-lg border">
    <table class="w-full border-collapse text-xs">
      <caption class="sr-only">
        Ticket sales by city, amounts in USD
      </caption>
      <thead class="border-b bg-background text-muted-foreground">
        <tr>
          <th
            v-for="option in SORT_OPTIONS"
            :key="option.value"
            scope="col"
            class="p-0 font-normal"
            :aria-sort="getAriaSort(option.value)"
          >
            <SortButton :label="option.label" :sort-key="option.value" />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in rows"
          :key="row.key"
          class="h-14 border-b transition-colors hover:bg-background"
        >
          <th scope="row" class="px-3 text-start font-normal"><RowLabel :row="row" /></th>
          <td
            v-for="column in COLUMNS"
            :key="column.key"
            class="px-3 text-start whitespace-nowrap tabular-nums"
            :class="{
              'text-muted-foreground': isZeroShown(row, column),
              'text-sm font-medium': column.key === 'net',
            }"
          >
            {{ formatCell(row, column) }}
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="h-12 bg-background font-medium">
          <th scope="row" class="px-3 text-start font-medium">Total</th>
          <td
            v-for="column in COLUMNS"
            :key="column.key"
            class="px-3 text-start whitespace-nowrap tabular-nums"
          >
            {{ formatCell(store.totals, column) }}
          </td>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<script setup lang="ts">
import RowLabel from '@/components/pages/report/RowLabel.vue'
import SortButton from '@/components/pages/report/SortButton.vue'
import type { ReportRow, SortKey } from '@/types/models/report.model'

defineProps<{ rows: ReportRow[] }>()

const store = useReportStore()
const { COLUMNS, SORT_OPTIONS, formatCell } = useReportColumns()

// Grey marks a zero; on a hidden price it would give the value away.
const isZeroShown = (row: ReportRow, { key, isPrice = false }: (typeof COLUMNS)[number]) =>
  row[key] === 0 && (store.showPrices || !isPrice)
const getAriaSort = (key: SortKey) => {
  if (store.sort.key !== key) return undefined
  return store.sort.isDescending ? 'descending' : 'ascending'
}
</script>

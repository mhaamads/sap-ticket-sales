<template>
  <div class="overflow-x-auto rounded-lg border">
    <table class="w-full border-collapse text-xs">
      <caption class="sr-only">
        Sales by city, amounts in USD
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
        <template v-for="row in rows" :key="row.key">
          <tr class="h-14 border-b transition-colors hover:bg-background">
            <th scope="row" class="px-3 text-start font-normal"><RowToggle :row="row" /></th>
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
          <tr
            v-for="entry in getEntries(row)"
            :key="entry.id"
            class="h-11 cursor-pointer border-b bg-muted/50 transition-colors select-none hover:bg-muted"
            title="Double-click to edit"
            @dblclick="handleEntryDblclick(entry)"
          >
            <th scope="row" class="ps-9 pe-3 text-start font-normal whitespace-nowrap">
              <EntryLabel :entry="entry" />
            </th>
            <td
              v-for="column in COLUMNS"
              :key="column.key"
              class="px-3 text-start whitespace-nowrap text-muted-foreground tabular-nums"
            >
              {{ formatCell(sumSales([entry]), column) }}
            </td>
          </tr>
        </template>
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
        <tr class="h-14 border-t bg-background">
          <th scope="row" class="px-3 text-start font-medium whitespace-nowrap">
            Total passengers
            <span class="block font-normal text-muted-foreground">(excluding refunds)</span>
          </th>
          <td :colspan="COLUMNS.length" class="px-3 text-start text-sm font-medium tabular-nums">
            {{ countPassengers(store.totals).toLocaleString('en-US') }}
          </td>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<script setup lang="ts">
import EntryLabel from '@/components/pages/report/EntryLabel.vue'
import RowToggle from '@/components/pages/report/RowToggle.vue'
import SortButton from '@/components/pages/report/SortButton.vue'
import type { ReportRow, SortKey } from '@/types/models/report.model'
import type { Sale } from '@/types/models/sale.model'
import { countPassengers, sumSales } from '@/utils/report'

defineProps<{ rows: ReportRow[] }>()

const store = useReportStore()
const salesStore = useSalesStore()
const { COLUMNS, SORT_OPTIONS, formatCell } = useReportColumns()

// Grey marks a zero; on a hidden price it would give the value away.
const isZeroShown = (row: ReportRow, { key, isPrice = false }: (typeof COLUMNS)[number]) =>
  row[key] === 0 && (store.showPrices || !isPrice)
const getEntries = ({ key, entries }: ReportRow) =>
  store.expandedKeys.includes(key) ? entries : []
const handleEntryDblclick = (entry: Sale) => salesStore.openForm(entry)
const getAriaSort = (key: SortKey) => {
  if (store.sort.key !== key) return undefined
  return store.sort.isDescending ? 'descending' : 'ascending'
}
</script>

<template>
  <div class="overflow-x-auto rounded-lg border bg-card print:border-0">
    <table class="w-full min-w-[56rem] border-collapse text-sm">
      <caption class="sr-only">
        Tickets, passengers and amount sold, refunded and net
      </caption>
      <thead>
        <tr class="text-start">
          <th
            rowspan="2"
            scope="col"
            class="w-60 xl:w-[17rem] border-b p-0 ps-12 text-start align-bottom"
            :aria-sort="getAriaSort('label')"
          >
            <SortButton :label="groupLabel" sort-key="label" />
          </th>
          <th
            v-for="side in SIDES"
            :key="side.key"
            colspan="3"
            scope="colgroup"
            class="border-s px-3 pt-2.5 text-start font-bold"
            :class="[side.tint, side.text]"
          >
            {{ side.label }}
          </th>
        </tr>
        <tr>
          <template v-for="side in SIDES" :key="side.key">
            <th
              v-for="(metric, index) in metrics"
              :key="metric.key"
              scope="col"
              class="border-b p-0 text-end"
              :class="[side.tint, { 'border-s': index === 0 }]"
              :aria-sort="getAriaSort(`${side.key}.${metric.key}`)"
            >
              <SortButton :label="metric.label" :sort-key="`${side.key}.${metric.key}`" is-end />
            </th>
          </template>
        </tr>
      </thead>
      <tbody v-for="row in store.rows" :key="row.key" class="border-b">
        <tr class="transition-colors hover:bg-muted/60">
          <th scope="row" class="p-0 text-start font-normal">
            <button
              type="button"
              class="flex w-full items-center gap-2 py-2.5 ps-3 pe-3 text-start -outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
              :aria-expanded="isOpen(row.key)"
              @click="handleRowClick(row.key)"
            >
              <ChevronRight
                class="size-4 shrink-0 text-muted-foreground transition-transform"
                :class="{ 'rotate-90': isOpen(row.key) }"
              />
              <RowLabel :row="row" :max-sale="maxSale" class="flex-1" />
            </button>
          </th>
          <template v-for="side in SIDES" :key="side.key">
            <td
              v-for="(metric, index) in metrics"
              :key="metric.key"
              class="px-2 text-end tabular-nums xl:px-3"
              :class="[
                getCellClass(row[side.key][metric.key], side.key),
                { 'border-s': index === 0 },
              ]"
            >
              {{ formatCell(row[side.key], metric.key) }}
            </td>
          </template>
        </tr>
        <tr v-if="isOpen(row.key)">
          <td colspan="10" class="border-t bg-background p-0">
            <TicketList :records="row.records" />
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="bg-shell font-bold text-shell-foreground">
          <th scope="row" class="py-3.5 ps-12 text-start">Grand total</th>
          <template v-for="side in SIDES" :key="side.key">
            <td
              v-for="metric in metrics"
              :key="metric.key"
              class="px-2 text-end tabular-nums xl:px-3"
            >
              {{ formatCell(store.totals[side.key], metric.key) }}
            </td>
          </template>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import RowLabel from '@/components/pages/report/RowLabel.vue'
import SortButton from '@/components/pages/report/SortButton.vue'
import TicketList from '@/components/pages/report/TicketList.vue'
import type { Side, SortKey } from '@/types/models/report.model'

const store = useReportStore()
const { SIDES, metrics, groupLabel, maxSale, formatCell } = useReportColumns()

const isOpen = (key: string) => store.openKeys.includes(key)
const getAriaSort = (key: SortKey) => {
  if (store.sort.key !== key) return undefined
  return store.sort.isDescending ? 'descending' : 'ascending'
}
const getCellClass = (value: number, side: Side) => {
  if (value === 0) return 'text-muted-foreground'
  if (side === 'net') return 'font-semibold'
  return side === 'refund' ? 'text-refund' : ''
}

const handleRowClick = (key: string) => store.toggleRow(key)
</script>

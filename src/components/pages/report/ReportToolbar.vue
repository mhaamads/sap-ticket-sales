<template>
  <div class="grid grid-cols-2 items-end gap-2 sm:flex sm:flex-wrap print:hidden">
    <div v-for="view in VIEWS" :key="view.key" class="flex min-w-0 flex-col gap-1.5">
      <Label :for="`view-${view.key}`" class="text-xs">{{ view.label }}</Label>
      <PlainSelect
        :id="`view-${view.key}`"
        v-model="filters[view.key]"
        :options="view.options"
        class="sm:w-32"
      />
    </div>
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button type="button" variant="outline" class="border-input bg-card">
          <Download /> Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-56">
        <DropdownMenuItem @select="handleExportReportSelect">
          <Sheet /> This report (CSV)
        </DropdownMenuItem>
        <DropdownMenuItem @select="handleExportTicketsSelect">
          <Tickets /> Tickets behind it (CSV)
        </DropdownMenuItem>
        <DropdownMenuItem @select="handlePrintSelect"><Printer /> Print</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

<script setup lang="ts">
import { Download, Printer, Sheet, Tickets } from '@lucide/vue'
import { toast } from 'vue-sonner'
import PlainSelect from '@/components/inputs/PlainSelect.vue'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'
import { BASED_ON_OPTIONS, CURRENCY_CODES, GROUP_BY_OPTIONS } from '@/constants/ticket.constants'
import { getReportCsvRows, getTicketCsvRows, toCsv } from '@/utils/report'

const VIEWS = [
  { key: 'groupBy', label: 'Group by', options: GROUP_BY_OPTIONS },
  { key: 'basedOn', label: 'Based on', options: BASED_ON_OPTIONS },
  {
    key: 'currency',
    label: 'Currency',
    options: CURRENCY_CODES.map((code) => ({ value: code, label: code })),
  },
] as const

const store = useReportStore()
const { filters } = storeToRefs(store)

const downloadCsv = (name: string, rows: (string | number)[][]) => {
  // The BOM makes Excel read the file as UTF-8.
  const url = URL.createObjectURL(new Blob(['\uFEFF', toCsv(rows)], { type: 'text/csv' }))
  const fileName = `${name}-${filters.value.from}-${filters.value.to}.csv`
  Object.assign(document.createElement('a'), { href: url, download: fileName }).click()
  URL.revokeObjectURL(url)
  toast.success(`${fileName} downloaded`)
}

const handleExportReportSelect = () =>
  downloadCsv(
    `sales-by-${filters.value.groupBy}`,
    getReportCsvRows(store.rows, { totals: store.totals, filters: filters.value }),
  )
const handleExportTicketsSelect = () => downloadCsv('tickets', getTicketCsvRows(store.matches))
// Wait for the menu to close, or it ends up on the printout.
const handlePrintSelect = () => setTimeout(() => window.print(), 250)
</script>

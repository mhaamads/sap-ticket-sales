<template>
  <div class="p-3 print:p-0">
    <div class="mb-5 flex flex-wrap items-center gap-3 pt-1 lg:gap-5">
      <h1 class="text-xl font-medium">Ticket sales</h1>
      <Button
        type="button"
        variant="outline"
        class="ms-auto print:hidden"
        @click="handlePricesClick"
      >
        <component :is="store.showPrices ? EyeOff : Eye" />
        {{ store.showPrices ? 'Hide prices' : 'Show prices' }}
      </Button>
    </div>

    <div class="flex flex-col gap-4 rounded-2xl bg-card p-3 md:p-4 print:p-0">
      <div
        class="grid grid-cols-2 gap-2 max-md:[&_button]:px-2 md:flex md:flex-wrap md:items-center print:hidden"
      >
        <SearchInput
          v-model="store.search"
          label="Search by city or country…"
          class="max-md:col-span-2 md:max-w-87.5 md:flex-1"
        />
        <FiltersDrawer />
        <SortMenu />
      </div>
      <ActiveFilters />

      <div
        v-if="!store.rows.length"
        class="flex flex-col items-center gap-4 rounded-lg border px-6 py-16 text-center"
      >
        <div>
          <h2 class="font-medium">{{ emptyState.title }}</h2>
          <p class="mt-1 max-w-prose text-sm text-muted-foreground">{{ emptyState.text }}</p>
        </div>
        <Button type="button" variant="outline" @click="handleEmptyClick">
          {{ emptyState.action }}
        </Button>
      </div>
      <template v-else>
        <ReportTable v-if="isTable" :rows="visibleRows" />
        <ReportCards v-else :rows="visibleRows" />
        <ReportPagination />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Eye, EyeOff } from '@lucide/vue'
import SearchInput from '@/components/inputs/SearchInput.vue'
import ActiveFilters from '@/components/pages/report/ActiveFilters.vue'
import FiltersDrawer from '@/components/pages/report/FiltersDrawer.vue'
import ReportCards from '@/components/pages/report/ReportCards.vue'
import ReportPagination from '@/components/pages/report/ReportPagination.vue'
import ReportTable from '@/components/pages/report/ReportTable.vue'
import SortMenu from '@/components/pages/report/SortMenu.vue'
import { Button } from '@/components/ui/button'

const store = useReportStore()
const salesStore = useSalesStore()
const isWide = useMediaQuery('(min-width: 1024px)')
const isPrinting = useMediaQuery('print')

const isTable = computed(() => isPrinting.value || isWide.value)
// Paper has no page buttons, so a printout lists every row.
const visibleRows = computed(() => (isPrinting.value ? store.rows : store.pagedRows))
const hasSales = computed(() => salesStore.sales.length > 0)
const emptyState = computed(() =>
  hasSales.value
    ? {
        title: 'No sales match these filters',
        text: 'Widen the dates, or clear the search and filters.',
        action: 'Clear all',
      }
    : {
        title: 'No sales yet',
        text: 'Add the first sales to see them here.',
        action: 'Add sales',
      },
)

const handlePricesClick = () => store.togglePrices()
const handleEmptyClick = () => {
  if (hasSales.value) store.resetFilters()
  else salesStore.isFormOpen = true
}
</script>

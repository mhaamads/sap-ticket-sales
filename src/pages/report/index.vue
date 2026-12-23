<template>
  <div class="mx-auto grid max-w-[1600px] xl:grid-cols-[21rem_minmax(0,1fr)] print:block">
    <aside
      v-if="isWide"
      aria-label="Filters"
      class="sticky top-0 h-dvh overflow-y-auto border-e bg-panel px-5 py-6 print:hidden"
    >
      <ReportFilterPanel />
    </aside>

    <div class="flex min-w-0 flex-col gap-5 px-4 py-6 lg:px-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h1 class="text-2xl font-bold tracking-tight text-balance">{{ title }}</h1>
        <ReportToolbar class="max-sm:w-full" />
      </div>

      <CountryStamps />

      <div class="flex flex-wrap items-center gap-3">
        <SheetRoot v-if="!isWide">
          <SheetTrigger as-child>
            <Button type="button" class="print:hidden max-sm:w-full">
              <SlidersHorizontal /> {{ filterButtonText }}
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            class="gap-0 bg-panel data-[side=left]:w-full data-[side=left]:sm:max-w-sm"
          >
            <SheetHeader class="border-b">
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription class="sr-only">
                The report updates as you change these.
              </SheetDescription>
            </SheetHeader>
            <div class="flex-1 overflow-y-auto p-4"><ReportFilterPanel /></div>
            <SheetFooter class="flex-row border-t">
              <Button
                type="button"
                variant="outline"
                class="flex-1 bg-card"
                @click="handleResetClick"
              >
                Reset
              </Button>
              <SheetClose as-child>
                <Button type="button" class="flex-1"
                  >Show {{ store.matches.length }} records</Button
                >
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </SheetRoot>
        <ActiveFilters />
      </div>

      <div
        v-if="!store.rows.length"
        class="flex flex-col items-start gap-4 rounded-lg border border-dashed border-input px-6 py-12"
      >
        <div>
          <h2 class="text-lg font-bold">{{ emptyState.title }}</h2>
          <p class="mt-1 max-w-prose text-muted-foreground">{{ emptyState.text }}</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <Button type="button" @click="handleEmptyClick">{{ emptyState.action }}</Button>
          <Button as-child variant="outline">
            <RouterLink :to="{ name: ROUTE.TICKET_CREATE.NAME }">Add a ticket</RouterLink>
          </Button>
        </div>
      </div>
      <ReportTable v-else-if="isTable" />
      <ReportCards v-else />
    </div>
  </div>
</template>

<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'
import ActiveFilters from '@/components/pages/report/ActiveFilters.vue'
import CountryStamps from '@/components/pages/report/CountryStamps.vue'
import ReportCards from '@/components/pages/report/ReportCards.vue'
import ReportFilterPanel from '@/components/pages/report/ReportFilterPanel.vue'
import ReportTable from '@/components/pages/report/ReportTable.vue'
import ReportToolbar from '@/components/pages/report/ReportToolbar.vue'
import { Button } from '@/components/ui/button'
import {
  Sheet as SheetRoot,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { ROUTE } from '@/router/routes'

const store = useReportStore()
const ticketsStore = useTicketsStore()
const { groupLabel } = useReportColumns()
const isWide = useMediaQuery('(min-width: 1280px)')
const isTable = useMediaQuery('(min-width: 900px), print')

const title = computed(() => `Tickets sold by ${groupLabel.value.toLowerCase()}`)
const filterButtonText = computed(() =>
  store.chips.length ? `Filters (${store.chips.length})` : 'Filters',
)
const hasTickets = computed(() => ticketsStore.tickets.length > 0)
const emptyState = computed(() =>
  hasTickets.value
    ? {
        title: 'No tickets match these filters',
        text: 'Widen the dates, include more record types, or remove a filter above.',
        action: 'Reset filters',
      }
    : {
        title: 'No tickets yet',
        text: 'Add the first ticket, or bring back the sample data to explore the report.',
        action: 'Restore sample data',
      },
)

const handleResetClick = () => store.resetFilters()
const handleEmptyClick = () => {
  if (hasTickets.value) store.resetFilters()
  else ticketsStore.resetToSample()
}

// The marker belongs to one visit; coming back later should show a plain report.
onBeforeUnmount(() => {
  store.highlightedId = ''
})
</script>

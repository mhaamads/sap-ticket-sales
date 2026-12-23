<template>
  <div>
    <ul class="divide-y">
      <li
        v-for="ticket in visible"
        :key="ticket.id"
        :data-highlighted-ticket="ticket.id === highlightedId || undefined"
        class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-2.5 text-sm lg:grid-cols-[9.5rem_7rem_minmax(0,1fr)_8rem_4rem_8rem_auto]"
        :class="{ 'bg-secondary ring-2 ring-primary ring-inset': ticket.id === highlightedId }"
      >
        <span class="font-medium tabular-nums">{{ ticket.number }}</span>
        <span class="text-end text-muted-foreground tabular-nums lg:text-start">
          {{ formatDate(ticket.issueDate) }}
        </span>
        <span class="min-w-0 max-lg:col-span-2">
          <span class="block truncate">
            {{ ticket.source }} to {{ ticket.destination }}, {{ AIRLINES[ticket.airline]?.name }}
          </span>
          <span class="block truncate text-xs text-muted-foreground">
            {{ ticket.client }}, sold by {{ ticket.staff }}
          </span>
        </span>
        <span>
          <Badge variant="outline" :class="getStatusClass(ticket)">
            {{ STATUS_BY_VALUE[ticket.status].label }}
          </Badge>
        </span>
        <span class="text-end tabular-nums max-lg:hidden">{{ ticket.pax }} pax</span>
        <span class="text-end font-medium tabular-nums">
          <span class="font-normal text-muted-foreground lg:hidden">{{ ticket.pax }} pax, </span>
          {{ formatAmount(getAmount(ticket, filters), filters.currency) }}
        </span>
        <span class="flex justify-end gap-1 max-lg:col-span-2 print:hidden">
          <Button as-child variant="ghost" size="icon-sm">
            <RouterLink
              :to="{ name: ROUTE.TICKET_EDIT.NAME, params: { id: ticket.id } }"
              :aria-label="`Edit ticket ${ticket.number}`"
            >
              <Pencil />
            </RouterLink>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            :aria-label="`Delete ticket ${ticket.number}`"
            @click="handleDeleteClick(ticket)"
          >
            <Trash2 />
          </Button>
        </span>
      </li>
    </ul>
    <div v-if="hiddenCount" class="border-t p-2 text-center print:hidden">
      <Button type="button" variant="ghost" size="sm" @click="handleShowAllClick">
        Show {{ hiddenCount }} more
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Pencil, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AIRLINES, STATUS_BY_VALUE } from '@/constants/ticket.constants'
import { ROUTE } from '@/router/routes'
import type { Ticket } from '@/types/models/ticket.model'
import { formatDate } from '@/utils/date'
import { formatAmount } from '@/utils/money'
import { getAmount } from '@/utils/report'

const PAGE_SIZE = 8

const { records } = defineProps<{ records: Ticket[] }>()

const ticketsStore = useTicketsStore()
const { filters, highlightedId } = storeToRefs(useReportStore())
const isShowingAll = ref(false)

const visible = computed(() => {
  if (isShowingAll.value) return records
  const first = records.slice(0, PAGE_SIZE)
  // A ticket someone just jumped to must never sit behind "Show more".
  const target = records.find(({ id }) => id === highlightedId.value)
  return target && !first.includes(target) ? [target, ...first] : first
})
const hiddenCount = computed(() => records.length - visible.value.length)

const getStatusClass = (ticket: Ticket) =>
  STATUS_BY_VALUE[ticket.status].isRefund
    ? 'border-refund/40 bg-refund-tint text-refund'
    : 'border-sale/40 bg-sale-tint text-sale'

const handleShowAllClick = () => {
  isShowingAll.value = true
}
const handleDeleteClick = (ticket: Ticket) => {
  ticketsStore.deleteTicket(ticket.id)
  toast(`Ticket ${ticket.number} deleted`, {
    action: { label: 'Undo', onClick: () => ticketsStore.saveTicket(ticket) },
  })
}
</script>

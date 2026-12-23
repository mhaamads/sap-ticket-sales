<template>
  <section aria-label="Ticket preview" class="overflow-hidden rounded-lg border bg-card">
    <div class="flex h-14 items-center justify-between gap-3 bg-shell px-5 text-shell-foreground">
      <span class="truncate font-semibold">{{ airlineName }}</span>
      <span class="shrink-0 text-sm tabular-nums">{{ ticket.number || 'No number yet' }}</span>
    </div>

    <div class="relative isolate flex items-center justify-between gap-3 px-5 pt-6 pb-5">
      <GuillocheArt class="absolute inset-0 -z-10 size-full text-ink-green opacity-15" />
      <div class="min-w-0">
        <p class="text-4xl font-extrabold tracking-tight">{{ ticket.source || '···' }}</p>
        <p class="truncate text-sm text-muted-foreground">{{ sourceCity }}</p>
      </div>
      <Plane class="size-6 shrink-0 rotate-45 text-primary rtl:-rotate-135" aria-hidden="true" />
      <div class="min-w-0 text-end">
        <p class="text-4xl font-extrabold tracking-tight">{{ ticket.destination || '···' }}</p>
        <p class="truncate text-sm text-muted-foreground">{{ destinationCity }}</p>
      </div>
    </div>

    <dl
      class="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-dashed border-input px-5 py-4 text-sm"
    >
      <div v-for="item in details" :key="item.label" class="min-w-0">
        <dt class="text-xs text-muted-foreground">{{ item.label }}</dt>
        <dd class="truncate font-medium tabular-nums">{{ item.value }}</dd>
      </div>
    </dl>

    <div
      class="flex min-h-32 items-center justify-between gap-3 border-t border-dashed border-input px-5 py-4"
    >
      <div class="min-w-0">
        <p class="text-xs text-muted-foreground">{{ priceLabel }}</p>
        <p class="text-xl font-bold tabular-nums">{{ priceText }}</p>
        <p class="text-sm text-muted-foreground tabular-nums">Profit {{ profitText }}</p>
      </div>
      <StampMark
        v-if="isStamped"
        :main="ticket.destination"
        :top="STATUS_BY_VALUE[ticket.status].label"
        :bottom="formatDate(ticket.issueDate)"
        :shape="country?.shape"
        :ink="isRefund ? 'refund' : 'sale'"
        class="stamp-pressed h-24 w-38 shrink-0"
      />
      <p
        v-else
        class="grid h-20 w-32 shrink-0 -rotate-3 place-items-center rounded-md border-2 border-dashed border-input px-3 text-center text-xs text-muted-foreground"
      >
        Stamped when saved
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Plane } from '@lucide/vue'
import GuillocheArt from '@/components/blocks/GuillocheArt.vue'
import StampMark from '@/components/blocks/StampMark.vue'
import { AIRLINES, AIRPORTS, COUNTRIES, STATUS_BY_VALUE } from '@/constants/ticket.constants'
import type { TicketFormData } from '@/types/models/ticket.model'
import { formatDate } from '@/utils/date'
import { formatAmount } from '@/utils/money'

const { ticket, isStamped = false } = defineProps<{
  ticket: TicketFormData
  isStamped?: boolean
}>()

const airlineName = computed(() => AIRLINES[ticket.airline]?.name ?? 'Choose an airline')
const sourceCity = computed(() => AIRPORTS[ticket.source]?.city ?? 'Source')
const destinationCity = computed(() => AIRPORTS[ticket.destination]?.city ?? 'Destination')
const country = computed(() => COUNTRIES[AIRPORTS[ticket.destination]?.country ?? ''])
const isRefund = computed(() => STATUS_BY_VALUE[ticket.status].isRefund)

const details = computed(() => [
  { label: 'Issued', value: formatDate(ticket.issueDate) || 'Not set' },
  { label: 'Travel', value: formatDate(ticket.travelDate) || 'Not set' },
  { label: 'Client', value: ticket.client || 'Not set' },
  { label: 'Sold by', value: ticket.staff || 'Not set' },
  { label: 'Tickets', value: ticket.tickets || 0 },
  { label: 'Passengers', value: ticket.pax || 0 },
])

const priceLabel = computed(() => `${isRefund.value ? 'Refund' : 'Price'} in ${ticket.currency}`)
const toMoney = (amount: number) => formatAmount(isRefund.value ? -amount : amount, ticket.currency)
const priceText = computed(() => toMoney(Number(ticket.price) || 0))
const profitText = computed(() => toMoney((Number(ticket.price) || 0) - (Number(ticket.cost) || 0)))
</script>

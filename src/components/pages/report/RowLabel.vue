<template>
  <div class="flex min-w-0 items-center gap-3">
    <StampMark
      v-if="row.stamp"
      :main="code"
      :shape="row.stamp.shape"
      :ink="row.stamp.ink"
      class="h-9 w-14 shrink-0"
    />
    <div class="min-w-0 flex-1">
      <p class="truncate font-semibold">{{ row.label }}</p>
      <p v-if="row.hint" class="truncate text-xs text-muted-foreground">{{ row.hint }}</p>
      <div class="mt-1.5 flex h-1.5 w-full max-w-44" aria-hidden="true">
        <span class="rounded-s-full bg-sale last:rounded-e-full" :style="{ width: keptWidth }" />
        <span
          v-if="row.refund.tickets"
          class="ms-0.5 rounded-e-full bg-refund"
          :style="{ width: refundWidth }"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import StampMark from '@/components/blocks/StampMark.vue'
import { COUNTRIES } from '@/constants/ticket.constants'
import type { ReportRow } from '@/types/models/report.model'

const { row, maxSale } = defineProps<{ row: ReportRow; maxSale: number }>()

const code = computed(() => COUNTRIES[row.key]?.code ?? row.key)
const toWidth = (tickets: number) =>
  `${(Math.min(Math.max(tickets, 0), maxSale) / (maxSale || 1)) * 100}%`
const keptWidth = computed(() => toWidth(row.net.tickets))
const refundWidth = computed(() => toWidth(-row.refund.tickets))
</script>

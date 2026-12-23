<template>
  <div class="flex flex-wrap items-center gap-2 text-sm">
    <span class="font-medium">{{ dateText }}</span>
    <span class="text-muted-foreground">{{ statusText }}</span>
    <Button
      v-for="chip in store.chips"
      :key="`${chip.key}-${chip.value}`"
      type="button"
      variant="secondary"
      size="sm"
      class="max-w-full print:border-border"
      :aria-label="`Remove filter ${chip.label}: ${chip.text}`"
      @click="handleRemoveClick(chip)"
    >
      <span class="truncate">{{ chip.label }}: {{ chip.text }}</span>
      <X class="print:hidden" />
    </Button>
    <Button
      type="button"
      variant="link"
      size="sm"
      class="px-1 print:hidden"
      @click="handleResetClick"
    >
      Reset filters
    </Button>
  </div>
</template>

<script setup lang="ts">
import { X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import type { ListFilterKey } from '@/constants/filter.constants'
import { DATE_TYPE_OPTIONS, STATUS_OPTIONS } from '@/constants/ticket.constants'
import { formatDate } from '@/utils/date'

const store = useReportStore()

const dateText = computed(() => {
  const { dateType, from, to } = store.filters
  const type = DATE_TYPE_OPTIONS.find(({ value }) => value === dateType)?.label
  if (!from && !to) return `${type}: any`
  return `${type}: ${formatDate(from) || 'any'} to ${formatDate(to) || 'any'}`
})
const statusText = computed(
  () =>
    STATUS_OPTIONS.filter(({ value }) => store.filters.statuses.includes(value))
      .map(({ label }) => label)
      .join(', ') || 'No record types included',
)

const handleRemoveClick = ({ key, value }: { key: ListFilterKey; value: string }) =>
  store.toggleValue(key, value)
const handleResetClick = () => store.resetFilters()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 text-xs">
    <span class="flex min-h-8 items-center gap-1 rounded-lg border bg-background px-2">
      <span class="text-muted-foreground">Date:</span> {{ dateText }}
    </span>
    <span
      v-for="chip in store.chips"
      :key="`${chip.key}-${chip.value}`"
      class="flex min-h-8 max-w-full items-center gap-1 rounded-lg border bg-background ps-2 pe-1"
    >
      <span class="text-muted-foreground">{{ chip.label }}:</span>
      <span class="truncate">{{ chip.value }}</span>
      <button
        type="button"
        class="grid size-6 place-items-center rounded-md text-brand hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring print:hidden"
        :aria-label="`Remove filter ${chip.label}: ${chip.value}`"
        @click="handleRemoveClick(chip)"
      >
        <X class="size-3.5" />
      </button>
    </span>
    <Button
      v-if="isChanged"
      type="button"
      variant="link"
      size="sm"
      class="px-1 text-xs text-foreground underline print:hidden"
      @click="handleClearClick"
    >
      Clear all
    </Button>
  </div>
</template>

<script setup lang="ts">
import { X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import type { ListFilterKey } from '@/constants/filter.constants'
import { formatDate } from '@/utils/date'
import { createDefaultFilters } from '@/utils/report'

const store = useReportStore()

const dateText = computed(() => {
  const { from, to } = store.filters
  return `${formatDate(from) || 'any'} to ${formatDate(to) || 'any'}`
})
const isChanged = computed(() => {
  const defaults = createDefaultFilters()
  const { from, to } = store.filters
  return (
    store.chips.length > 0 || store.search !== '' || from !== defaults.from || to !== defaults.to
  )
})

const handleRemoveClick = ({ key, value }: { key: ListFilterKey; value: string }) =>
  store.removeValue(key, value)
const handleClearClick = () => store.resetFilters()
</script>

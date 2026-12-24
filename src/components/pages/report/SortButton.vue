<template>
  <button
    type="button"
    class="flex w-full items-center gap-1 px-3 py-2 text-start text-xs xl:whitespace-nowrap text-muted-foreground -outline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    :class="{ 'text-foreground': isActive }"
    @click="handleSortClick"
  >
    {{ label }}
    <component :is="icon" class="size-3.5 shrink-0" :class="{ 'opacity-40': !isActive }" />
  </button>
</template>

<script setup lang="ts">
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue'
import type { SortKey } from '@/types/models/report.model'

const { sortKey } = defineProps<{ label: string; sortKey: SortKey }>()

const store = useReportStore()
const isActive = computed(() => store.sort.key === sortKey)
const icon = computed(() => {
  if (!isActive.value) return ChevronsUpDown
  return store.sort.isDescending ? ArrowDown : ArrowUp
})

const handleSortClick = () => store.setSort(sortKey)
</script>

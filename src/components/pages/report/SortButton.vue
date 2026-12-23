<template>
  <button
    type="button"
    class="flex w-full items-center gap-1 px-2 py-2 text-xs font-semibold whitespace-nowrap text-muted-foreground -outline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring xl:px-3"
    :class="[isEnd ? 'justify-end' : '!ps-0', { 'text-foreground': isActive }]"
    @click="handleSortClick"
  >
    {{ label }}
    <component :is="icon" class="size-3.5" :class="{ 'opacity-40': !isActive }" />
  </button>
</template>

<script setup lang="ts">
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue'
import type { SortKey } from '@/types/models/report.model'

const { sortKey } = defineProps<{ label: string; sortKey: SortKey; isEnd?: boolean }>()

const store = useReportStore()
const isActive = computed(() => store.sort.key === sortKey)
const icon = computed(() => {
  if (!isActive.value) return ChevronsUpDown
  return store.sort.isDescending ? ArrowDown : ArrowUp
})

const handleSortClick = () => store.setSort(sortKey)
</script>

<template>
  <button
    type="button"
    class="flex min-h-10 w-full items-center gap-2 rounded-md text-start focus-visible:outline-2 focus-visible:outline-ring"
    :aria-expanded="isExpanded"
    @click="handleToggleClick"
  >
    <ChevronRight
      class="size-4 shrink-0 text-muted-foreground transition-transform print:hidden"
      :class="isExpanded ? 'rotate-90' : 'rtl:rotate-180'"
    />
    <RowLabel :row="row" />
  </button>
</template>

<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import RowLabel from '@/components/pages/report/RowLabel.vue'
import type { ReportRow } from '@/types/models/report.model'

const { row } = defineProps<{ row: ReportRow }>()

const store = useReportStore()
const isExpanded = computed(() => store.expandedKeys.includes(row.key))

const handleToggleClick = () => store.toggleRow(row.key)
</script>

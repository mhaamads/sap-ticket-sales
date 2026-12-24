<template>
  <dl class="grid grid-cols-2 gap-x-4 gap-y-3 text-xs tabular-nums">
    <div v-for="column in COLUMNS" :key="column.key">
      <dt class="text-muted-foreground">{{ column.label }}</dt>
      <dd class="mt-0.5 text-sm" :class="{ 'font-medium': column.key === 'net' }">
        {{ formatCell(totals, column) }}
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import type { Totals } from '@/types/models/report.model'

defineProps<{ totals: Totals }>()

const { COLUMNS, formatCell } = useReportColumns()
</script>

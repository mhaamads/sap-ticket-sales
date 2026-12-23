<template>
  <table class="w-full text-sm tabular-nums">
    <thead>
      <tr class="text-xs" :class="isInverted ? 'text-shell-muted' : 'text-muted-foreground'">
        <td />
        <th
          v-for="metric in metrics"
          :key="metric.key"
          scope="col"
          class="py-1 text-end font-medium"
        >
          {{ metric.label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="side in SIDES" :key="side.key" :class="{ 'font-bold': side.key === 'net' }">
        <th scope="row" class="py-1 text-start font-semibold" :class="{ [side.text]: !isInverted }">
          {{ side.label }}
        </th>
        <td v-for="metric in metrics" :key="metric.key" class="py-1 text-end">
          {{ formatCell(totals[side.key], metric.key) }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import type { SideTotals } from '@/types/models/report.model'

defineProps<{ totals: SideTotals; isInverted?: boolean }>()
const { SIDES, metrics, formatCell } = useReportColumns()
</script>

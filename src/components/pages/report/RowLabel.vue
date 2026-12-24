<template>
  <span class="min-w-0">
    <span class="block truncate font-medium">{{ row.label }}</span>
    <span v-if="row.hint" class="mt-0.5 block truncate text-xs text-muted-foreground">
      {{ row.hint }}
    </span>
  </span>
</template>

<script setup lang="ts">
import type { ReportRow } from '@/types/models/report.model'

defineProps<{ row: ReportRow }>()
</script>

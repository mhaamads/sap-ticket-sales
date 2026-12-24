<template>
  <span class="flex items-center gap-1">
    {{ dates }}
    <Button
      type="button"
      variant="ghost"
      size="icon"
      class="size-8 text-muted-foreground print:hidden"
      :aria-label="`Edit ${entry.city}, ${dates}`"
      title="Edit"
      @click="handleEditClick"
    >
      <Pencil class="size-3.5" />
    </Button>
  </span>
</template>

<script setup lang="ts">
import { Pencil } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import type { Sale } from '@/types/models/sale.model'
import { formatDateRange } from '@/utils/date'

const { entry } = defineProps<{ entry: Sale }>()

const store = useSalesStore()
const dates = computed(() => formatDateRange(entry.from, entry.to))

const handleEditClick = () => store.openForm(entry)
</script>

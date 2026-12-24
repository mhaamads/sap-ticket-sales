<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button type="button" variant="outline"><ArrowUpDown /> Sorting</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" class="w-56">
      <DropdownMenuRadioGroup :model-value="store.sort.key" @update:model-value="handleKeyUpdate">
        <DropdownMenuRadioItem
          v-for="option in SORT_OPTIONS"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem @select="handleDirectionSelect">{{ directionText }}</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { ArrowUpDown } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { SortKey } from '@/types/models/report.model'

const store = useReportStore()
const { SORT_OPTIONS } = useReportColumns()

const directionText = computed(() =>
  store.sort.isDescending ? 'Switch to ascending' : 'Switch to descending',
)

const handleKeyUpdate = (key: unknown) => {
  if (key !== store.sort.key) store.setSort(key as SortKey)
}
const handleDirectionSelect = () => store.setSort(store.sort.key)
</script>

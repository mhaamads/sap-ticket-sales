<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <Button
        :id="id"
        type="button"
        variant="outline"
        :aria-invalid="isInvalid || undefined"
        :aria-describedby="describedby"
        class="w-full min-w-0 justify-between border-input bg-background px-3 font-normal"
        :class="{ 'text-muted-foreground': !from }"
      >
        <span class="truncate">{{ formatDateRange(from, to) || placeholder }}</span>
        <CalendarDays class="text-muted-foreground" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" class="date-range w-auto p-1">
      <VueDatePicker
        :model-value="value"
        model-type="yyyy-MM-dd"
        :range="{ partialRange: false }"
        :time-config="{ enableTimePicker: false }"
        :week-start="0"
        inline
        auto-apply
        @update:model-value="handleRangeUpdate"
      />
      <div v-if="canClear" class="border-t p-1">
        <Button type="button" variant="ghost" size="sm" class="w-full" @click="handleClearClick">
          Clear dates
        </Button>
      </div>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { CalendarDays } from '@lucide/vue'
import { VueDatePicker } from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { formatDateRange } from '@/utils/date'

const { placeholder = 'Choose dates', isClearable = false } = defineProps<{
  id: string
  placeholder?: string
  isClearable?: boolean
  isInvalid?: boolean
  describedby?: string
}>()

/** Both are YYYY-MM-DD, or both empty. */
const from = defineModel<string>('from', { required: true })
const to = defineModel<string>('to', { required: true })
const isOpen = ref(false)

const value = computed(() => (from.value && to.value ? [from.value, to.value] : null))
const canClear = computed(() => isClearable && !!from.value)

const handleRangeUpdate = (range: string[] | null) => {
  if (!range?.[0] || !range[1]) return
  from.value = range[0]
  to.value = range[1]
  isOpen.value = false
}
const handleClearClick = () => {
  from.value = ''
  to.value = ''
  isOpen.value = false
}
</script>

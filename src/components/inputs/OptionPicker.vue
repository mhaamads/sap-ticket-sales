<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <Button
        :id="id"
        type="button"
        variant="outline"
        role="combobox"
        :aria-expanded="isOpen"
        :aria-invalid="isInvalid || undefined"
        :aria-describedby="describedby"
        class="w-full min-w-0 justify-between border-input bg-card font-normal"
        :class="{ 'text-muted-foreground': !summary }"
      >
        <span class="truncate">{{ summary || placeholder }}</span>
        <ChevronsUpDown class="text-muted-foreground" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" class="w-(--reka-popover-trigger-width) min-w-64 p-0">
      <Command>
        <CommandInput :placeholder="`Search ${label.toLowerCase()}`" />
        <CommandList>
          <CommandEmpty>No match. Try a shorter word.</CommandEmpty>
          <CommandGroup>
            <CommandItem
              v-for="option in options"
              :key="option.value"
              :value="option.value"
              :data-checked="selected.includes(option.value)"
              @select="handleSelect(option.value)"
            >
              <span class="min-w-0 truncate">{{ option.label }}</span>
              <span v-if="option.hint" class="ms-auto shrink-0 text-xs text-muted-foreground">
                {{ option.hint }}
              </span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <div v-if="canClear" class="border-t p-1">
        <Button type="button" variant="ghost" size="sm" class="w-full" @click="handleClearClick">
          Clear {{ label.toLowerCase() }}
        </Button>
      </div>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { ChevronsUpDown } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { Option } from '@/constants/filter.constants'

const {
  options,
  label,
  placeholder = 'All',
} = defineProps<{
  id: string
  label: string
  options: readonly Option[]
  placeholder?: string
  isInvalid?: boolean
  describedby?: string
}>()

/** An array model picks many and stays open; a string model picks one and closes. */
const model = defineModel<string | string[]>({ required: true })
const isOpen = ref(false)

const selected = computed(() =>
  Array.isArray(model.value) ? model.value : model.value ? [model.value] : [],
)
const summary = computed(() => {
  const labels = options
    .filter(({ value }) => selected.value.includes(value))
    .map((option) => option.label)
  return labels.length > 2 ? `${labels.length} selected` : labels.join(', ')
})
const canClear = computed(() => Array.isArray(model.value) && model.value.length > 0)

const handleSelect = (value: string) => {
  if (Array.isArray(model.value)) {
    model.value = model.value.includes(value)
      ? model.value.filter((item) => item !== value)
      : [...model.value, value]
    return
  }
  model.value = value
  isOpen.value = false
}
const handleClearClick = () => {
  model.value = []
  isOpen.value = false
}
</script>

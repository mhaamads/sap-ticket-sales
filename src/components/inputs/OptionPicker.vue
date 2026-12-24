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
        class="w-full min-w-0 justify-between border-input bg-background px-3 font-normal"
        :class="{ 'text-muted-foreground': !summary }"
      >
        <span class="truncate">{{ summary || placeholder }}</span>
        <ChevronsUpDown class="text-muted-foreground" />
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start" class="w-(--reka-popover-trigger-width) min-w-64 p-0">
      <ListboxRoot :model-value="model" :multiple="Array.isArray(model)" class="p-1 text-sm">
        <div class="relative p-1">
          <Search
            class="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <ListboxFilter
            v-model="search"
            auto-focus
            class="h-8 w-full rounded-lg border border-input bg-background ps-8 pe-2 outline-none focus-visible:border-ring max-md:text-base"
            :placeholder="searchLabel"
            :aria-label="searchLabel"
          />
        </div>
        <ListboxContent class="max-h-72 overflow-y-auto outline-none">
          <ListboxItem
            v-for="option in visibleOptions"
            :key="option.value"
            :value="option.value"
            class="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 outline-none select-none data-highlighted:bg-muted"
            @select.prevent="handleSelect(option.value)"
          >
            <span class="min-w-0 flex-1 truncate">{{ option.label }}</span>
            <ListboxItemIndicator><Check class="size-4" /></ListboxItemIndicator>
          </ListboxItem>
          <p v-if="!matches.length" class="py-6 text-center">No match. Try a shorter word.</p>
          <p v-if="hiddenCount" class="px-2 py-1.5 text-xs text-muted-foreground">
            {{ hiddenCount.toLocaleString('en-US') }} more. Type to find them.
          </p>
        </ListboxContent>
      </ListboxRoot>
      <div v-if="canClear" class="border-t p-1">
        <Button type="button" variant="ghost" size="sm" class="w-full" @click="handleClearClick">
          Clear {{ label.toLowerCase() }}
        </Button>
      </div>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { Check, ChevronsUpDown, Search } from '@lucide/vue'
import {
  ListboxContent,
  ListboxFilter,
  ListboxItem,
  ListboxItemIndicator,
  ListboxRoot,
  useFilter,
} from 'reka-ui'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import type { Option } from '@/constants/filter.constants'

/** A country can have thousands of cities; more rows than this make the list slow. */
const MAX_VISIBLE = 200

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
const search = ref('')
const { contains } = useFilter({ sensitivity: 'base' })

const searchLabel = computed(() => `Search ${label.toLowerCase()}`)
const matches = computed(() =>
  search.value ? options.filter(({ label }) => contains(label, search.value)) : options,
)
const visibleOptions = computed(() => matches.value.slice(0, MAX_VISIBLE))
const hiddenCount = computed(() => matches.value.length - visibleOptions.value.length)

const selected = computed(() =>
  Array.isArray(model.value) ? model.value : model.value ? [model.value] : [],
)
const summary = computed(() => {
  // A chosen city can be missing while its list loads; show it as it is.
  const labels = selected.value.map(
    (value) => options.find((option) => option.value === value)?.label ?? value,
  )
  return labels.length > 2 ? `${labels.length} selected` : labels.join(', ')
})
const canClear = computed(() => Array.isArray(model.value) && model.value.length > 0)

const handleSelect = (value: string) => {
  search.value = ''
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

watch(isOpen, () => {
  search.value = ''
})
</script>

<template>
  <Select v-model="model">
    <SelectTrigger
      :id="id"
      v-bind="$attrs"
      :class="cn('w-full', $attrs.class as string)"
      :aria-label="label"
    >
      <SelectValue :placeholder="placeholder" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>

<script setup lang="ts" generic="T extends string">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

defineProps<{
  id?: string
  label?: string
  placeholder?: string
  options: readonly { value: T; label: string }[]
}>()
const model = defineModel<T>()
</script>

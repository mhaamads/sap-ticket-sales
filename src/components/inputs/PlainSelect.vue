<template>
  <Select v-model="model">
    <SelectTrigger :id="id" class="w-full border-input bg-card" :aria-label="label">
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

defineProps<{
  id?: string
  label?: string
  placeholder?: string
  options: readonly { value: T; label: string }[]
}>()
const model = defineModel<T>()
</script>

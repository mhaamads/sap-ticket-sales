<template>
  <div class="relative">
    <Search
      class="pointer-events-none absolute start-4 top-1/2 size-4.5 -translate-y-1/2 text-brand"
    />
    <Input v-model="model" type="search" class="ps-12" :placeholder="label" :aria-label="label" />
  </div>
</template>

<script setup lang="ts">
import { Search } from '@lucide/vue'
import { Input } from '@/components/ui/input'

defineProps<{ label: string }>()
const model = defineModel<string>({ required: true })
</script>

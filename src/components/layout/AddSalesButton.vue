<template>
  <div class="border-t border-white/10 py-4">
    <button
      type="button"
      class="flex h-11 w-full items-center gap-3 rounded-lg bg-brand px-3 text-sm text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-white"
      :class="{ 'justify-center': !isExpanded }"
      :title="isExpanded ? undefined : 'Add sales'"
      @click="handleClick"
    >
      <Plus class="size-5 shrink-0" :stroke-width="1.5" />
      <span :class="{ 'sr-only': !isExpanded }">Add sales</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { Plus } from '@lucide/vue'

const { isExpanded = true } = defineProps<{ isExpanded?: boolean }>()

const store = useSalesStore()

const handleClick = () => {
  store.isFormOpen = true
}
</script>

<template>
  <nav aria-label="Main" class="flex flex-col gap-4">
    <p v-if="isExpanded" class="text-xs text-white/70">Main</p>
    <RouterLink
      v-for="link in LINKS"
      :key="link.name"
      :to="{ name: link.name }"
      class="flex h-11 items-center gap-3 rounded-lg px-3 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
      :class="{ 'justify-center': !isExpanded }"
      exact-active-class="bg-white/10 text-white!"
      :title="isExpanded ? undefined : link.label"
    >
      <component :is="link.icon" class="size-5 shrink-0" :stroke-width="1.5" />
      <span :class="{ 'sr-only': !isExpanded }">{{ link.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { ChartColumn } from '@lucide/vue'
import { ROUTE } from '@/router/routes'

const LINKS = [{ name: ROUTE.REPORT.NAME, label: 'Ticket sales', icon: ChartColumn }]

const { isExpanded = true } = defineProps<{ isExpanded?: boolean }>()
</script>

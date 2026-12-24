<template>
  <nav
    aria-label="Main"
    class="flex min-h-0 flex-col gap-5 overflow-y-auto pb-4 [scrollbar-color:rgb(255_255_255/0.25)_transparent]"
    :class="isExpanded ? '[scrollbar-width:thin]' : '[scrollbar-width:none]'"
  >
    <div
      v-for="section in NAV_SECTIONS"
      :key="section.label"
      class="flex flex-col gap-1"
      :class="{ 'border-t border-white/10 pt-4 first:border-0 first:pt-0': !isExpanded }"
    >
      <p v-if="isExpanded" class="mb-1 text-xs text-white/70">{{ section.label }}</p>
      <RouterLink
        v-for="link in section.links"
        :key="link.name"
        :to="{ name: link.name }"
        class="flex h-10 shrink-0 items-center gap-3 rounded-lg px-3 text-sm text-white/80 -outline-offset-2 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        :class="{ 'justify-center': !isExpanded }"
        exact-active-class="bg-white/10 text-white!"
        :title="isExpanded ? undefined : link.label"
      >
        <component :is="link.icon" class="size-5 shrink-0" :stroke-width="1.5" />
        <span :class="{ 'sr-only': !isExpanded }">{{ link.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { NAV_SECTIONS } from '@/constants/navigation.constants'

const { isExpanded = true } = defineProps<{ isExpanded?: boolean }>()
</script>

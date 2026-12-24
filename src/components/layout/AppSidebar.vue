<template>
  <div class="relative z-20">
    <aside
      class="sticky top-0 flex h-dvh flex-col bg-navy transition-[width] duration-300"
      :class="isExpanded ? 'w-80 px-5' : 'w-21 px-4'"
    >
      <div class="flex h-16 shrink-0 items-center justify-center gap-3 border-b border-white/10">
        <template v-if="isExpanded">
          <img :src="logo" alt="Moonline" class="w-30" />
          <span class="rounded-xs bg-brand px-1.5 py-0.5 text-xs text-white">Sales</span>
        </template>
        <img v-else :src="logoMark" alt="Moonline" class="w-9" />
      </div>
      <SidebarNav :is-expanded="isExpanded" class="pt-6" />
      <AddSalesButton :is-expanded="isExpanded" class="mt-auto" />
      <button
        v-if="isWide"
        type="button"
        class="absolute -end-4 top-11 grid size-8 place-items-center rounded-full border-2 border-card bg-brand text-white hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-ring"
        :aria-label="isExpanded ? 'Collapse menu' : 'Expand menu'"
        @click="handleToggleClick"
      >
        <ChevronLeft class="size-4.5" :class="{ 'rotate-180': !isExpanded }" />
      </button>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft } from '@lucide/vue'
import logo from '@/assets/images/logo-white.svg'
import logoMark from '@/assets/images/moonline-logo-check.png'
import AddSalesButton from '@/components/layout/AddSalesButton.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const isOpen = useLocalStorage('ticket-sales:sidebar', true)
// The table needs the room on smaller screens, so the menu stays as icons there.
const isWide = useMediaQuery('(min-width: 1280px)')
const isExpanded = computed(() => isWide.value && isOpen.value)

const handleToggleClick = () => {
  isOpen.value = !isOpen.value
}
</script>

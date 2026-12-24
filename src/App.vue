<template>
  <div class="flex">
    <AppSidebar class="hidden md:block print:hidden" />
    <div class="min-h-dvh w-full min-w-0 bg-background print:bg-transparent">
      <AppMobileBar class="md:hidden print:hidden" />
      <AppHeader class="hidden md:flex print:hidden" />
      <main>
        <RouterView v-slot="{ Component, route }">
          <component :is="Component" :key="route.path" />
        </RouterView>
      </main>
    </div>
  </div>
  <SalesDialog />
  <Toaster position="top-right" :theme="isDark ? 'dark' : 'light'" />
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppMobileBar from '@/components/layout/AppMobileBar.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import SalesDialog from '@/components/pages/report/SalesDialog.vue'
import { Toaster } from '@/components/ui/sonner'

const isDark = useTheme()
</script>

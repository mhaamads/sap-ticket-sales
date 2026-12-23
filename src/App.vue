<template>
  <AppHeader />
  <main>
    <RouterView v-slot="{ Component, route }">
      <component :is="Component" :key="route.path" />
    </RouterView>
  </main>
  <Toaster position="bottom-right" />
</template>

<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import { Toaster } from '@/components/ui/sonner'
</script>

<template>
  <div class="p-3">
    <h1 class="mb-5 pt-1 text-xl font-medium">{{ route.meta.title }}</h1>
    <div class="rounded-2xl bg-card p-3 md:p-4">
      <div class="flex flex-col items-center gap-4 rounded-lg border px-6 py-16 text-center">
        <div>
          <h2 class="font-medium">Not designed yet</h2>
          <p class="mt-1 text-sm text-muted-foreground">
            This review covers the Sales Report only.
          </p>
        </div>
        <Button as-child variant="outline">
          <RouterLink :to="{ name: ROUTE.REPORT.NAME }">Open Sales Report</RouterLink>
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { ROUTE } from '@/router/routes'

const route = useRoute()
</script>

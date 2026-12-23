<template>
  <div class="flex min-w-0 flex-col gap-1.5">
    <Label :for="id">{{ label }}</Label>
    <slot :id="id" :describedby="error ? `${id}-error` : undefined" :is-invalid="!!error" />
    <p v-if="error" :id="`${id}-error`" class="text-sm text-destructive">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { Label } from '@/components/ui/label'

defineProps<{ id: string; label: string; error?: string }>()
</script>

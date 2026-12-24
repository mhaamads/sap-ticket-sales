<template>
  <FormField :id="`${id}-from`" v-slot="{ id: inputId }" label="From">
    <Input :id="inputId" v-model="filters.from" type="date" />
  </FormField>
  <FormField
    :id="`${id}-to`"
    v-slot="{ id: inputId, describedby }"
    label="To"
    :error="store.isRangeInvalid ? 'Must be after “From”' : undefined"
  >
    <Input
      :id="inputId"
      v-model="filters.to"
      type="date"
      :aria-describedby="describedby"
      :aria-invalid="store.isRangeInvalid || undefined"
    />
  </FormField>
</template>

<script setup lang="ts">
import FormField from '@/components/blocks/FormField.vue'
import { Input } from '@/components/ui/input'

const id = useId()
const store = useReportStore()
const { filters } = storeToRefs(store)
</script>

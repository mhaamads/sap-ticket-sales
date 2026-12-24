<template>
  <FormField :id="id" v-slot="{ id: inputId }" :label="field.label">
    <OptionPicker
      :id="inputId"
      v-model="filters[field.key]"
      :label="field.label"
      :options="options"
    />
  </FormField>
</template>

<script setup lang="ts">
import FormField from '@/components/blocks/FormField.vue'
import OptionPicker from '@/components/inputs/OptionPicker.vue'
import { COUNTRY_OPTIONS, type ListFilter, toOptions } from '@/constants/filter.constants'
import { getCities } from '@/utils/report'

const { field } = defineProps<{ field: ListFilter }>()

const id = useId()
const { filters } = storeToRefs(useReportStore())
const salesStore = useSalesStore()

/** Cities come from the entries, and follow the chosen country. */
const options = computed(() =>
  field.key === 'cities'
    ? toOptions(getCities(salesStore.sales, filters.value.countries))
    : COUNTRY_OPTIONS,
)
</script>

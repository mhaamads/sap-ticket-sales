<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <FormField :id="`${id}-period`" v-slot="{ id: inputId }" label="Period">
      <PlainSelect
        :id="inputId"
        :model-value="period"
        :placeholder="periodPlaceholder"
        :options="PERIOD_OPTIONS"
        @update:model-value="handlePeriodUpdate"
      />
    </FormField>
    <FormField :id="`${id}-dates`" v-slot="{ id: inputId }" label="Dates">
      <DateRangePicker
        :id="inputId"
        v-model:from="filters.from"
        v-model:to="filters.to"
        placeholder="All dates"
        is-clearable
      />
    </FormField>

    <FilterField v-for="field in LIST_FILTERS" :key="field.key" :field="field" />
  </div>
</template>

<script setup lang="ts">
import FormField from '@/components/blocks/FormField.vue'
import DateRangePicker from '@/components/inputs/DateRangePicker.vue'
import PlainSelect from '@/components/inputs/PlainSelect.vue'
import FilterField from '@/components/pages/report/FilterField.vue'
import { LIST_FILTERS } from '@/constants/filter.constants'
import { getPeriodRange, PERIOD_OPTIONS, type Period } from '@/utils/date'

const id = useId()
const { filters } = storeToRefs(useReportStore())

const period = computed(
  () =>
    PERIOD_OPTIONS.find(({ value }) => {
      const range = getPeriodRange(value)
      return range.from === filters.value.from && range.to === filters.value.to
    })?.value,
)

const periodPlaceholder = computed(() => (filters.value.from ? 'Custom' : 'All dates'))

const handlePeriodUpdate = (value?: Period) => {
  if (value) Object.assign(filters.value, getPeriodRange(value))
}
</script>

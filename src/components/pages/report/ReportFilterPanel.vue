<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <div class="grid grid-cols-2 gap-4 sm:col-span-2">
      <FormField :id="`${id}-period`" v-slot="{ id: inputId }" label="Period" class="col-span-2">
        <PlainSelect
          :id="inputId"
          :model-value="period"
          placeholder="Custom"
          :options="PERIOD_OPTIONS"
          @update:model-value="handlePeriodUpdate"
        />
      </FormField>
      <DateRange />
    </div>

    <FilterField v-for="field in LIST_FILTERS" :key="field.key" :field="field" />
  </div>
</template>

<script setup lang="ts">
import FormField from '@/components/blocks/FormField.vue'
import PlainSelect from '@/components/inputs/PlainSelect.vue'
import DateRange from '@/components/pages/report/DateRange.vue'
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

const handlePeriodUpdate = (value?: Period) => {
  if (value) Object.assign(filters.value, getPeriodRange(value))
}
</script>

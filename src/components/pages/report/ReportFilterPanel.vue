<template>
  <div class="flex flex-col gap-6">
    <fieldset class="flex flex-col gap-3">
      <legend class="mb-3 text-sm font-bold">Dates</legend>
      <div class="grid grid-cols-2 gap-2">
        <PlainSelect v-model="filters.dateType" label="Date type" :options="DATE_TYPE_OPTIONS" />
        <PlainSelect
          :model-value="period"
          label="Period"
          placeholder="Custom"
          :options="PERIOD_OPTIONS"
          @update:model-value="handlePeriodUpdate"
        />
      </div>
      <div class="grid grid-cols-2 gap-2">
        <FormField :id="`${prefix}-from`" v-slot="{ id }" label="From">
          <Input :id="id" v-model="filters.from" type="date" class="bg-card px-2" />
        </FormField>
        <FormField :id="`${prefix}-to`" v-slot="{ id }" label="To">
          <Input
            :id="id"
            v-model="filters.to"
            type="date"
            class="bg-card px-2"
            :aria-invalid="store.isRangeInvalid || undefined"
          />
        </FormField>
      </div>
      <p v-if="store.isRangeInvalid" role="alert" class="text-sm text-destructive">
        “From” is after “To”. Swap the dates to see results.
      </p>
    </fieldset>

    <fieldset>
      <legend class="mb-3 text-sm font-bold">Include</legend>
      <div class="grid grid-cols-2 gap-x-2 gap-y-3">
        <Label
          v-for="option in STATUS_OPTIONS"
          :key="option.value"
          class="cursor-pointer font-normal"
          :title="option.hint"
        >
          <Checkbox
            class="bg-card px-2"
            :model-value="filters.statuses.includes(option.value)"
            @update:model-value="handleStatusUpdate(option.value)"
          />
          {{ option.label }}
        </Label>
      </div>
    </fieldset>

    <fieldset v-for="group in GROUPS" :key="group" class="flex flex-col gap-3">
      <legend class="mb-3 text-sm font-bold">{{ group }}</legend>
      <FormField
        v-for="field in getFields(group)"
        :id="`${prefix}-${field.key}`"
        :key="field.key"
        v-slot="{ id }"
        :label="field.label"
      >
        <OptionPicker
          :id="id"
          v-model="filters[field.key]"
          :label="field.label"
          :options="getOptions(field)"
        />
      </FormField>
    </fieldset>
  </div>
</template>

<script setup lang="ts">
import FormField from '@/components/blocks/FormField.vue'
import OptionPicker from '@/components/inputs/OptionPicker.vue'
import PlainSelect from '@/components/inputs/PlainSelect.vue'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LIST_FILTERS, type ListFilter } from '@/constants/filter.constants'
import { DATE_TYPE_OPTIONS, STATUS_OPTIONS, type TicketStatus } from '@/constants/ticket.constants'
import { getPeriodRange, PERIOD_OPTIONS, type Period } from '@/utils/date'

const GROUPS = ['Route', 'Booking', 'Office'] as const

// The panel can be on the page and in the drawer; ids need to differ.
const prefix = useId()
const store = useReportStore()
const { filters } = storeToRefs(store)

const period = computed(
  () =>
    PERIOD_OPTIONS.find(({ value }) => {
      const range = getPeriodRange(value)
      return range.from === filters.value.from && range.to === filters.value.to
    })?.value,
)

const getFields = (group: (typeof GROUPS)[number]) =>
  LIST_FILTERS.filter((field) => field.group === group)

/** Airports follow the chosen country, so the list never offers an empty combination. */
const getOptions = ({ key, options }: ListFilter) => {
  const countries =
    key === 'destinations'
      ? filters.value.destinationCountries
      : key === 'sources'
        ? filters.value.sourceCountries
        : []
  return countries.length
    ? options.filter((option) => 'hint' in option && countries.includes(option.hint ?? ''))
    : options
}

const handlePeriodUpdate = (value?: Period) => {
  if (value) Object.assign(filters.value, getPeriodRange(value))
}
const handleStatusUpdate = (status: TicketStatus) => {
  const { statuses } = filters.value
  filters.value.statuses = statuses.includes(status)
    ? statuses.filter((item) => item !== status)
    : [...statuses, status]
}
</script>

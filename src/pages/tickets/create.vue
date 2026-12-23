<template>
  <div class="mx-auto max-w-6xl px-4 py-6 lg:px-6 lg:py-8">
    <div v-if="isMissing" class="flex flex-col items-start gap-4 py-12">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">This ticket no longer exists</h1>
        <p class="mt-1 text-muted-foreground">It was deleted, or the sample data was restored.</p>
      </div>
      <Button as-child>
        <RouterLink :to="{ name: ROUTE.REPORT.NAME }">Back to the report</RouterLink>
      </Button>
    </div>

    <template v-else>
      <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-2xl font-bold tracking-tight">{{ title }}</h1>
        <Button v-if="!id" type="button" variant="outline" class="bg-card" @click="fillExample">
          <WandSparkles /> Fill with an example
        </Button>
      </div>

      <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <form ref="formRef" novalidate class="flex flex-col gap-9" @submit.prevent="handleSubmit">
          <fieldset>
            <legend class="mb-3 font-bold">Record type</legend>
            <RadioGroup v-model="form.status" class="grid grid-cols-2 gap-2">
              <Label
                v-for="option in STATUS_OPTIONS"
                :key="option.value"
                class="cursor-pointer items-start gap-3 rounded-md border border-input bg-card p-3 transition-colors hover:bg-secondary has-data-[state=checked]:border-primary has-data-[state=checked]:bg-secondary"
              >
                <RadioGroupItem :value="option.value" class="mt-0.5" />
                <span>
                  <span class="block font-semibold">{{ option.label }}</span>
                  <span class="mt-1 block font-normal text-muted-foreground">{{
                    option.hint
                  }}</span>
                </span>
              </Label>
            </RadioGroup>
          </fieldset>

          <fieldset v-for="section in SECTIONS" :key="section.title">
            <legend class="mb-3 font-bold">{{ section.title }}</legend>
            <div class="grid gap-4 sm:grid-cols-2">
              <FormField
                v-for="field in section.fields"
                :id="field.key"
                :key="field.key"
                v-slot="{ id: inputId, describedby, isInvalid }"
                :label="field.label"
                :error="errors[field.key]"
              >
                <OptionPicker
                  v-if="field.options"
                  :id="inputId"
                  v-model="form[field.key as PickerKey]"
                  :label="field.label"
                  :options="field.options"
                  placeholder="Choose"
                  :describedby="describedby"
                  :is-invalid="isInvalid"
                />
                <div v-else class="flex items-stretch">
                  <span
                    v-if="field.key === 'number'"
                    class="grid min-w-14 place-items-center rounded-s-md border border-e-0 border-input bg-secondary px-3 text-sm tabular-nums"
                    :title="prefix ? 'Airline prefix' : 'Set by the airline'"
                  >
                    {{ prefix || '···' }}
                  </span>
                  <Input
                    :id="inputId"
                    v-model="form[field.key as TextKey]"
                    v-bind="field.attrs"
                    class="bg-card tabular-nums"
                    :class="{ 'rounded-s-none': field.key === 'number' }"
                    :aria-describedby="describedby"
                    :aria-invalid="isInvalid || undefined"
                  />
                </div>
              </FormField>
              <FormField
                v-if="section.title === 'Amount'"
                id="currency"
                v-slot="{ id: inputId }"
                label="Currency"
              >
                <PlainSelect :id="inputId" v-model="form.currency" :options="CURRENCY_OPTIONS" />
              </FormField>
            </div>
          </fieldset>

          <div class="flex flex-wrap gap-2 border-t pt-5">
            <Button type="submit" size="lg" class="px-5 max-sm:flex-1">{{ submitText }}</Button>
            <Button type="button" variant="ghost" size="lg" class="px-4" @click="clearForm">
              {{ id ? 'Undo changes' : 'Clear form' }}
            </Button>
          </div>
        </form>

        <div ref="previewRef" class="scroll-mt-4 lg:sticky lg:top-6">
          <TicketPreview :ticket="preview" :is-stamped="!!savedTicket" />
          <Button
            v-if="savedTicket"
            type="button"
            variant="outline"
            class="mt-3 w-full bg-card"
            @click="handleViewClick"
          >
            See it in the report
          </Button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { WandSparkles } from '@lucide/vue'
import type { InputHTMLAttributes } from 'vue'
import FormField from '@/components/blocks/FormField.vue'
import OptionPicker from '@/components/inputs/OptionPicker.vue'
import PlainSelect from '@/components/inputs/PlainSelect.vue'
import TicketPreview from '@/components/pages/tickets/TicketPreview.vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  AIRLINE_OPTIONS,
  AIRPORT_OPTIONS,
  CLIENT_OPTIONS,
  COST_CENTRE_OPTIONS,
  CUSTOMER_CATEGORY_OPTIONS,
  DEPARTMENT_OPTIONS,
  type Option,
  STAFF_OPTIONS,
  SUPPLIER_OPTIONS,
} from '@/constants/filter.constants'
import { CURRENCY_CODES, STATUS_OPTIONS } from '@/constants/ticket.constants'
import { ROUTE } from '@/router/routes'

type TextKey = 'number' | 'issueDate' | 'travelDate'
type PickerKey =
  | 'airline'
  | 'source'
  | 'destination'
  | 'client'
  | 'customerCategory'
  | 'staff'
  | 'supplier'
  | 'costCentre'
  | 'department'
type Field = {
  key: TextKey | PickerKey | 'tickets' | 'pax' | 'price' | 'cost'
  label: string
  options?: Option[]
  attrs?: InputHTMLAttributes
}

const COUNT_ATTRS = { type: 'number', min: 1, step: 1, inputmode: 'numeric' } as const
const MONEY_ATTRS = { type: 'number', min: 0, step: 'any', inputmode: 'decimal' } as const
const SECTIONS: { title: string; fields: Field[] }[] = [
  {
    title: 'Ticket',
    fields: [
      { key: 'airline', label: 'Airline', options: AIRLINE_OPTIONS },
      {
        key: 'number',
        label: 'Ticket number',
        attrs: { inputmode: 'numeric', maxlength: 10, autocomplete: 'off' },
      },
      { key: 'source', label: 'Source', options: AIRPORT_OPTIONS },
      { key: 'destination', label: 'Destination', options: AIRPORT_OPTIONS },
      { key: 'issueDate', label: 'Issue date', attrs: { type: 'date' } },
      { key: 'travelDate', label: 'Travel date', attrs: { type: 'date' } },
    ],
  },
  {
    title: 'Booking',
    fields: [
      { key: 'client', label: 'Client', options: CLIENT_OPTIONS },
      { key: 'customerCategory', label: 'Customer category', options: CUSTOMER_CATEGORY_OPTIONS },
      { key: 'staff', label: 'Staff', options: STAFF_OPTIONS },
      { key: 'supplier', label: 'Supplier', options: SUPPLIER_OPTIONS },
      { key: 'costCentre', label: 'Cost centre', options: COST_CENTRE_OPTIONS },
      { key: 'department', label: 'Department', options: DEPARTMENT_OPTIONS },
    ],
  },
  {
    title: 'Amount',
    fields: [
      { key: 'tickets', label: 'No. of tickets', attrs: COUNT_ATTRS },
      { key: 'pax', label: 'No. of pax', attrs: COUNT_ATTRS },
      { key: 'price', label: 'Price', attrs: MONEY_ATTRS },
      { key: 'cost', label: 'Cost', attrs: MONEY_ATTRS },
    ],
  },
]
const CURRENCY_OPTIONS = CURRENCY_CODES.map((code) => ({ value: code, label: code }))

const { id } = defineProps<{ id?: string }>()

const {
  original,
  form,
  prefix,
  errors,
  preview,
  savedTicket,
  submit,
  clearForm,
  fillExample,
  viewInReport,
} = useTicketForm(id)
const formRef = useTemplateRef<HTMLFormElement>('formRef')
const previewRef = useTemplateRef<HTMLDivElement>('previewRef')

const isMissing = computed(() => !!id && !original)
const title = computed(() => (id ? 'Edit ticket' : 'Add a ticket'))
const submitText = computed(() => (id ? 'Save changes' : 'Save ticket'))

const handleSubmit = async () => {
  const isSaved = await submit()
  await nextTick()
  if (isSaved) previewRef.value?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  else formRef.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
const handleViewClick = () => {
  if (savedTicket.value) viewInReport(savedTicket.value)
}
</script>

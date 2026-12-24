<template>
  <Dialog v-model:open="store.isFormOpen">
    <DialogContent class="max-h-dvh overflow-y-auto bg-card sm:max-w-lg">
      <DialogHeader>
        <DialogTitle class="text-lg font-medium">Add sales</DialogTitle>
        <DialogDescription>Totals for one city over the dates you choose.</DialogDescription>
      </DialogHeader>
      <form ref="formRef" novalidate class="grid gap-5" @submit.prevent="handleSubmit">
        <div class="grid grid-cols-2 items-start gap-4 max-sm:[&_label]:text-xs">
          <FormField
            id="sale-dates"
            class="col-span-2"
            v-slot="{ id, describedby, isInvalid }"
            label="Dates"
            :error="errors.from"
          >
            <DateRangePicker
              :id="id"
              v-model:from="form.from"
              v-model:to="form.to"
              :describedby="describedby"
              :is-invalid="isInvalid"
            />
          </FormField>
          <FormField
            id="sale-country"
            class="max-sm:col-span-2"
            v-slot="{ id, describedby, isInvalid }"
            label="Country"
            :error="errors.country"
          >
            <OptionPicker
              :id="id"
              v-model="form.country"
              label="Country"
              :options="COUNTRY_OPTIONS"
              :describedby="describedby"
              :is-invalid="isInvalid"
            />
          </FormField>
          <FormField
            id="sale-city"
            class="max-sm:col-span-2"
            v-slot="{ id, describedby, isInvalid }"
            label="City"
            :error="cityError"
          >
            <OptionPicker
              :id="id"
              v-model="form.city"
              label="City"
              :options="cityOptions"
              :placeholder="isFetching ? 'Loading…' : 'Choose'"
              :describedby="describedby"
              :is-invalid="isInvalid"
            />
          </FormField>
          <FormField
            v-for="field in INPUTS"
            :id="`sale-${field.key}`"
            :key="field.key"
            v-slot="{ id, describedby, isInvalid }"
            :label="field.label"
            :error="errors[field.key]"
          >
            <Input
              :id="id"
              v-model="form[field.key]"
              type="number"
              min="0"
              :step="field.isPrice ? 'any' : 1"
              :inputmode="field.isPrice ? 'decimal' : 'numeric'"
              placeholder="0"
              class="tabular-nums"
              :aria-describedby="describedby"
              :aria-invalid="isInvalid || undefined"
            />
          </FormField>
        </div>
        <div class="flex justify-end gap-2">
          <DialogClose as-child>
            <Button type="button" variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner'
import FormField from '@/components/blocks/FormField.vue'
import DateRangePicker from '@/components/inputs/DateRangePicker.vue'
import OptionPicker from '@/components/inputs/OptionPicker.vue'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { COUNTRY_OPTIONS } from '@/constants/filter.constants'
import { DEFAULT_COUNTRY } from '@/constants/sale.constants'
import { type SaleErrors, validateSale } from '@/schemas/sale.schema'
import type { SaleFormData, SaleNumbers } from '@/types/models/sale.model'

const INPUTS: { key: keyof SaleNumbers; label: string; isPrice?: boolean }[] = [
  { key: 'tickets', label: 'Tickets sold' },
  { key: 'ticketsRefunded', label: 'Tickets refunded' },
  { key: 'pax', label: 'Passengers' },
  { key: 'paxRefunded', label: 'Passengers refunded' },
  { key: 'sales', label: 'Sales (USD)', isPrice: true },
  { key: 'refunds', label: 'Refunds (USD)', isPrice: true },
]
const createForm = (): SaleFormData => ({
  from: '',
  to: '',
  country: DEFAULT_COUNTRY,
  city: '',
  tickets: '',
  ticketsRefunded: '',
  pax: '',
  paxRefunded: '',
  sales: '',
  refunds: '',
})

const store = useSalesStore()
const reportStore = useReportStore()
const form = ref(createForm())
const isSubmitted = ref(false)
const formRef = useTemplateRef<HTMLFormElement>('formRef')
const { options: cityOptions, isFetching, hasFailed, retry } = useCities(() => form.value.country)

const errors = computed<SaleErrors>(() => (isSubmitted.value ? validateSale(form.value) : {}))
const cityError = computed(() =>
  hasFailed.value ? 'Cities did not load. Close this and try again.' : errors.value.city,
)

const handleSubmit = async () => {
  isSubmitted.value = true
  if (Object.keys(errors.value).length) {
    await nextTick()
    formRef.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const { from, to, country, city, tickets, ticketsRefunded, pax, paxRefunded, sales, refunds } =
    form.value
  const id = crypto.randomUUID()
  store.addSale({
    id,
    from,
    to,
    country,
    city,
    tickets: Number(tickets),
    ticketsRefunded: Number(ticketsRefunded),
    pax: Number(pax),
    paxRefunded: Number(paxRefunded),
    sales: Number(sales),
    refunds: Number(refunds),
  })
  // A new entry that the current filters hide would look like it was not saved.
  if (!reportStore.matches.some((sale) => sale.id === id)) reportStore.resetFilters()
  store.isFormOpen = false
  toast.success(`${city} sales saved`, {
    duration: 8000,
    action: { label: 'Undo', onClick: () => store.deleteSale(id) },
  })
}

watch(
  () => store.isFormOpen,
  (isOpen) => {
    if (!isOpen) return
    form.value = createForm()
    isSubmitted.value = false
    if (hasFailed.value) retry()
  },
)
watch(
  () => form.value.country,
  () => {
    form.value.city = ''
  },
)
</script>

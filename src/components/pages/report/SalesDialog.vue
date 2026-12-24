<template>
  <Dialog v-model:open="store.isFormOpen">
    <DialogContent class="max-h-dvh overflow-y-auto bg-card sm:max-w-lg">
      <DialogHeader>
        <DialogTitle class="text-lg font-medium">{{ title }}</DialogTitle>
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
              @update:model-value="handleCountryUpdate"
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
      <OverlapDialog
        v-if="entry"
        v-model="isOverlapOpen"
        :entry="entry"
        :overlaps="overlaps"
        @add="handleOverlapAdd"
        @replace="handleOverlapReplace"
      />
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner'
import FormField from '@/components/blocks/FormField.vue'
import DateRangePicker from '@/components/inputs/DateRangePicker.vue'
import OptionPicker from '@/components/inputs/OptionPicker.vue'
import OverlapDialog from '@/components/pages/report/OverlapDialog.vue'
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
import type { Sale, SaleFormData, SaleNumbers } from '@/types/models/sale.model'
import { filterSales } from '@/utils/report'

const INPUTS: { key: keyof SaleNumbers; label: string; isPrice?: boolean }[] = [
  { key: 'tickets', label: 'Flight Ticket Sold' },
  { key: 'ticketsRefunded', label: 'Flight Ticket Refunded' },
  { key: 'packages', label: 'Travel Package Sold' },
  { key: 'packagesRefunded', label: 'Travel Package Refunded' },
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
  packages: '',
  packagesRefunded: '',
  sales: '',
  refunds: '',
})

const store = useSalesStore()
const reportStore = useReportStore()
const form = ref(createForm())
const isSubmitted = ref(false)
const entry = ref<Sale>()
const overlaps = ref<Sale[]>([])
const isOverlapOpen = ref(false)
const formRef = useTemplateRef<HTMLFormElement>('formRef')
const { options: cityOptions, isFetching, hasFailed, retry } = useCities(() => form.value.country)

const title = computed(() => (store.editedSale ? 'Edit sales' : 'Add sales'))
const errors = computed<SaleErrors>(() => (isSubmitted.value ? validateSale(form.value) : {}))
const cityError = computed(() =>
  hasFailed.value ? 'Cities did not load. Close this and try again.' : errors.value.city,
)

const createSale = (): Sale => {
  const {
    from,
    to,
    country,
    city,
    tickets,
    ticketsRefunded,
    packages,
    packagesRefunded,
    sales,
    refunds,
  } = form.value
  return {
    id: store.editedSale?.id ?? crypto.randomUUID(),
    from,
    to,
    country,
    city,
    tickets: Number(tickets),
    ticketsRefunded: Number(ticketsRefunded),
    packages: Number(packages),
    packagesRefunded: Number(packagesRefunded),
    sales: Number(sales),
    refunds: Number(refunds),
  }
}

/** Saves `sale` in place of the edited entry and of any entries it replaces; Undo brings them back. */
const saveSale = (sale: Sale, overlapping: Sale[] = []) => {
  const replaced = store.editedSale ? [store.editedSale, ...overlapping] : overlapping
  replaced.forEach(({ id }) => store.deleteSale(id))
  store.addSale(sale)
  const handleUndo = () => {
    store.deleteSale(sale.id)
    replaced.forEach(store.addSale)
  }
  // A new entry that the current filters hide would look like it was not saved.
  if (!reportStore.matches.some(({ id }) => id === sale.id)) reportStore.resetFilters()
  store.isFormOpen = false
  toast.success(`${sale.city} sales saved`, {
    duration: 8000,
    action: { label: 'Undo', onClick: handleUndo },
  })
}

/** Correcting only the numbers must not repeat a warning that was already answered. */
const isPlaceAndDatesKept = (sale: Sale) =>
  (['from', 'to', 'country', 'city'] as const).every((key) => sale[key] === store.editedSale?.[key])

const handleCountryUpdate = () => {
  form.value.city = ''
}
const handleSubmit = async () => {
  isSubmitted.value = true
  if (Object.keys(errors.value).length) {
    await nextTick()
    formRef.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const sale = createSale()
  const { from, to, country, city } = sale
  entry.value = sale
  overlaps.value = isPlaceAndDatesKept(sale)
    ? []
    : filterSales(store.sales, { from, to, countries: [country], cities: [city] }).filter(
        ({ id }) => id !== sale.id,
      )
  if (overlaps.value.length) isOverlapOpen.value = true
  else saveSale(sale)
}
const handleOverlapAdd = () => {
  if (entry.value) saveSale(entry.value)
}
const handleOverlapReplace = () => {
  if (entry.value) saveSale(entry.value, overlaps.value)
}

watch(
  () => store.isFormOpen,
  (isOpen) => {
    if (!isOpen) return
    form.value = { ...createForm(), ...store.editedSale }
    isSubmitted.value = false
    if (hasFailed.value) retry()
  },
)
</script>

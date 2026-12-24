<template>
  <AlertDialog v-model:open="isOpen">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ entry.city }} already has sales for some of these days
        </AlertDialogTitle>
        <AlertDialogDescription>
          Choose what to do, so the same sales are not counted twice.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <dl class="max-h-52 divide-y overflow-y-auto rounded-lg border px-3 text-sm">
        <div v-for="row in rows" :key="row.id" class="py-2">
          <dt class="text-xs text-muted-foreground">{{ row.label }}</dt>
          <dd class="flex flex-wrap justify-between gap-x-4">
            <span>{{ row.dates }}</span>
            <span class="tabular-nums">{{ row.counts }}</span>
          </dd>
        </div>
      </dl>
      <ul class="grid gap-2 text-sm text-muted-foreground">
        <li>
          <strong class="font-medium text-foreground">Replace</strong> deletes {{ savedText }} and
          saves yours. Use it to correct a mistake.
        </li>
        <li>
          <strong class="font-medium text-foreground">{{ keepLabel }}</strong> adds the numbers
          together: {{ totalText }}. Use it when these are extra sales.
        </li>
      </ul>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction variant="outline" @click="handleAddClick">
          {{ keepLabel }}
        </AlertDialogAction>
        <AlertDialogAction @click="handleReplaceClick">Replace</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import type { Sale, SaleNumbers } from '@/types/models/sale.model'
import { formatDateRange } from '@/utils/date'
import { sumSales } from '@/utils/report'

const { entry, overlaps } = defineProps<{ entry: Sale; overlaps: Sale[] }>()
const emit = defineEmits<{ add: []; replace: [] }>()
const isOpen = defineModel<boolean>({ default: false })

const formatCounts = ({ tickets, ticketsRefunded, packages, packagesRefunded }: SaleNumbers) =>
  [
    `${tickets.toLocaleString('en-US')} tickets`,
    `${packages.toLocaleString('en-US')} packages`,
    `${(ticketsRefunded + packagesRefunded).toLocaleString('en-US')} refunded`,
  ].join(', ')

const rows = computed(() =>
  [entry, ...overlaps].map((sale) => ({
    id: sale.id,
    label: sale.id === entry.id ? 'You are saving' : 'Already saved',
    dates: formatDateRange(sale.from, sale.to),
    counts: formatCounts(sale),
  })),
)
const isSingle = computed(() => overlaps.length === 1)
const savedText = computed(() =>
  isSingle.value ? 'the whole saved entry' : `the ${overlaps.length} saved entries`,
)
const keepLabel = computed(() => (isSingle.value ? 'Keep both' : 'Keep all'))
const totalText = computed(() => formatCounts(sumSales([entry, ...overlaps])))

const handleAddClick = () => emit('add')
const handleReplaceClick = () => emit('replace')
</script>

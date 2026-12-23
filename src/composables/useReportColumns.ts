import { BASED_ON_OPTIONS, GROUP_BY_OPTIONS } from '@/constants/ticket.constants'
import type { Side, Totals } from '@/types/models/report.model'
import { formatAmount } from '@/utils/money'

const SIDES: { key: Side; label: string; tint: string; text: string }[] = [
  { key: 'sale', label: 'Sale', tint: 'bg-sale-tint', text: 'text-sale' },
  { key: 'refund', label: 'Refund', tint: 'bg-refund-tint', text: 'text-refund' },
  { key: 'net', label: 'Net', tint: 'bg-net-tint', text: 'text-primary' },
]

/** Column labels and cell formatting shared by the desktop table and the phone cards. */
export const useReportColumns = () => {
  const store = useReportStore()

  const metrics = computed<{ key: keyof Totals; label: string }[]>(() => {
    const basedOn = BASED_ON_OPTIONS.find(({ value }) => value === store.filters.basedOn)?.label
    return [
      { key: 'tickets', label: 'Tickets' },
      { key: 'pax', label: 'Pax' },
      { key: 'amount', label: `${basedOn} ${store.filters.currency}` },
    ]
  })
  const groupLabel = computed(
    () => GROUP_BY_OPTIONS.find(({ value }) => value === store.filters.groupBy)?.label ?? '',
  )
  const maxSale = computed(() => Math.max(0, ...store.rows.map((row) => row.sale.tickets)))

  const formatCell = (totals: Totals, metric: keyof Totals) =>
    metric === 'amount'
      ? formatAmount(totals.amount, store.filters.currency)
      : totals[metric].toLocaleString('en-US')

  return { SIDES, metrics, groupLabel, maxSale, formatCell }
}

import type { SortKey, Totals } from '@/types/models/report.model'
import { formatUsd } from '@/utils/money'

type Column = { key: keyof Totals; label: string; isPrice?: boolean }

const HIDDEN_PRICE = '••••'

const COLUMNS: Column[] = [
  { key: 'tickets', label: 'Flight Ticket Sold' },
  { key: 'ticketsRefunded', label: 'Flight Ticket Refunded' },
  { key: 'packages', label: 'Travel Package Sold' },
  { key: 'packagesRefunded', label: 'Travel Package Refunded' },
  { key: 'sales', label: 'Sales (USD)', isPrice: true },
  { key: 'refunds', label: 'Refunds (USD)', isPrice: true },
  { key: 'net', label: 'Net sales (USD)', isPrice: true },
]

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'label', label: 'City' },
  ...COLUMNS.map(({ key, label }) => ({ value: key, label })),
]

/** Columns and cell formatting shared by the desktop table, the cards and the sort menu. */
export const useReportColumns = () => {
  const store = useReportStore()

  const formatCell = (totals: Totals, { key, isPrice }: Column) => {
    if (!isPrice) return totals[key].toLocaleString('en-US')
    return store.showPrices ? formatUsd(totals[key]) : HIDDEN_PRICE
  }

  return { COLUMNS, SORT_OPTIONS, formatCell }
}

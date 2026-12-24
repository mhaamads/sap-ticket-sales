import type { Sale, SaleNumbers } from '@/types/models/sale.model'

export type ReportFilters = {
  from: string
  to: string
  countries: string[]
  cities: string[]
}

export type Totals = SaleNumbers & { net: number }

export type ReportRow = Totals & {
  key: string
  label: string
  hint: string
  /** What was added for this city, oldest first. */
  entries: Sale[]
}

export type SortKey = 'label' | keyof Totals
export type SortState = { key: SortKey; isDescending: boolean }

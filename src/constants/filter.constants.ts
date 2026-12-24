import { COUNTRIES } from '@/constants/sale.constants'
import type { Sale } from '@/types/models/sale.model'

export type Option = { value: string; label: string }

export const toOptions = (values: string[]): Option[] =>
  values.map((value) => ({ value, label: value }))

export const COUNTRY_OPTIONS = toOptions(COUNTRIES)

/** One entry per dropdown: drives the panel, the active-filter chips and the matching itself. */
export const LIST_FILTERS = [
  { key: 'countries', label: 'Country', getValue: (sale: Sale) => sale.country },
  { key: 'cities', label: 'City', getValue: (sale: Sale) => sale.city },
] as const
export type ListFilter = (typeof LIST_FILTERS)[number]
export type ListFilterKey = ListFilter['key']

/** Report rows per page; page buttons show only when there are more. */
export const PAGE_SIZE = 10

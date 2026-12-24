import { LIST_FILTERS } from '@/constants/filter.constants'
import type { ReportFilters, ReportRow, SortState, Totals } from '@/types/models/report.model'
import type { Sale, SaleNumbers } from '@/types/models/sale.model'

export const createDefaultFilters = (): ReportFilters => ({
  from: '',
  to: '',
  countries: [],
  cities: [],
})

export const filterSales = (sales: Sale[], filters: ReportFilters) => {
  const active = LIST_FILTERS.filter(({ key }) => filters[key].length > 0)
  return sales.filter((sale) => {
    // An entry counts in full as soon as one of its days falls inside the filter.
    if (filters.from && sale.to < filters.from) return false
    if (filters.to && sale.from > filters.to) return false
    return active.every(({ key, getValue }) => filters[key].includes(getValue(sale)))
  })
}

/** Every typed word has to appear in the city or its country. */
export const searchSales = (sales: Sale[], query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return sales.filter(({ city, country }) => {
    const text = `${city} ${country}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })
}

/** Cities entered so far, in the chosen countries; no choice means every country. */
export const getCities = (sales: Sale[], countries: string[] = []) => {
  const matches = sales.filter(({ country }) => !countries.length || countries.includes(country))
  return [...new Set(matches.map(({ city }) => city))].sort((a, b) => a.localeCompare(b))
}

export const sumSales = (sales: Sale[]): Totals => {
  const sum = (key: keyof Omit<Totals, 'net'>) =>
    sales.reduce((total, sale) => total + sale[key], 0)
  return {
    tickets: sum('tickets'),
    ticketsRefunded: sum('ticketsRefunded'),
    packages: sum('packages'),
    packagesRefunded: sum('packagesRefunded'),
    sales: sum('sales'),
    refunds: sum('refunds'),
    net: sum('sales') - sum('refunds'),
  }
}

/** Everyone who still travels: a refunded ticket or package is no longer a passenger. */
export const countPassengers = (totals: SaleNumbers) =>
  totals.tickets - totals.ticketsRefunded + totals.packages - totals.packagesRefunded

export const buildRows = (sales: Sale[]): ReportRow[] => {
  const groups = new Map<string, Sale[]>()
  for (const sale of sales) {
    const key = `${sale.country}/${sale.city}`
    groups.set(key, [...(groups.get(key) ?? []), sale])
  }
  return [...groups].map(([key, group]) => ({
    key,
    label: group[0]!.city,
    hint: group[0]!.country,
    entries: [...group].sort((a, b) => a.from.localeCompare(b.from)),
    ...sumSales(group),
  }))
}

export const sortRows = (rows: ReportRow[], { key, isDescending }: SortState) => {
  const direction = isDescending ? -1 : 1
  return [...rows].sort((a, b) => {
    const order = key === 'label' ? a.label.localeCompare(b.label) : a[key] - b[key]
    return direction * order || a.label.localeCompare(b.label)
  })
}

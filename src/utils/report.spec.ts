import { describe, expect, it } from 'vitest'
import { validateSale } from '@/schemas/sale.schema'
import type { Sale } from '@/types/models/sale.model'
import { getPeriodRange } from '@/utils/date'
import {
  buildRows,
  countPassengers,
  createDefaultFilters,
  filterSales,
  getCities,
  searchSales,
  sortRows,
  sumSales,
} from '@/utils/report'

const riyadh: Sale = {
  id: 'a',
  from: '2026-11-10',
  to: '2026-11-20',
  country: 'Saudi Arabia',
  city: 'Riyadh',
  tickets: 5,
  ticketsRefunded: 1,
  packages: 6,
  packagesRefunded: 2,
  sales: 900,
  refunds: 150,
}
const later: Sale = { ...riyadh, id: 'b', from: '2026-12-01', to: '2026-12-31' }
const jeddah: Sale = { ...riyadh, id: 'c', city: 'Jeddah', tickets: 20 }
const filters = { ...createDefaultFilters(), from: '2026-11-01', to: '2026-11-30' }

describe('report', () => {
  it('adds up entries of the same city into one row', () => {
    const rows = buildRows([later, riyadh, jeddah])
    expect(rows).toHaveLength(2)
    expect(rows[0]).toEqual({
      key: 'Saudi Arabia/Riyadh',
      label: 'Riyadh',
      hint: 'Saudi Arabia',
      entries: [riyadh, later],
      tickets: 10,
      ticketsRefunded: 2,
      packages: 12,
      packagesRefunded: 4,
      sales: 1800,
      refunds: 300,
      net: 1500,
    })
  })

  it('filters by date, country and city', () => {
    const all = [riyadh, later, jeddah]
    expect(filterSales(all, filters)).toEqual([riyadh, jeddah])
    expect(filterSales(all, { ...filters, countries: ['Saudi Arabia'] })).toHaveLength(2)
    expect(filterSales(all, { ...filters, cities: ['Jeddah'] })).toEqual([jeddah])
  })

  it('shows an entry when any of its days fall inside the dates', () => {
    const getCount = (from: string, to: string) =>
      filterSales([riyadh], { ...createDefaultFilters(), from, to }).length
    expect(getCount('2026-11-20', '2026-11-30')).toBe(1)
    expect(getCount('2026-11-01', '2026-11-10')).toBe(1)
    expect(getCount('2026-11-12', '2026-11-13')).toBe(1)
    expect(getCount('2026-11-21', '2026-11-30')).toBe(0)
    expect(getCount('2026-11-01', '2026-11-09')).toBe(0)
    expect(getCount('', '')).toBe(1)
  })

  it('finds cities where every typed word matches', () => {
    expect(searchSales([riyadh, jeddah], 'saudi jed')).toEqual([jeddah])
    expect(searchSales([riyadh, jeddah], '  ')).toHaveLength(2)
  })

  it('lists entered cities once, by country', () => {
    const cities = getCities([riyadh, later, jeddah], ['Saudi Arabia'])
    expect(cities).toEqual(['Jeddah', 'Riyadh'])
    expect(getCities([riyadh], ['Kuwait'])).toEqual([])
  })

  it('sorts by number and name', () => {
    const rows = buildRows([later, jeddah])
    const getOrder = (key: 'tickets' | 'label') =>
      sortRows(rows, { key, isDescending: true }).map((row) => row.label)
    expect(getOrder('tickets')).toEqual(['Jeddah', 'Riyadh'])
    expect(getOrder('label')).toEqual(['Riyadh', 'Jeddah'])
  })

  it('keeps the rows equal to the total', () => {
    const sales = [riyadh, later, jeddah]
    const net = buildRows(sales).reduce((sum, row) => sum + row.net, 0)
    expect(net).toBe(sumSales(sales).net)
  })

  it('counts passengers from tickets and packages, without the refunded ones', () => {
    // Riyadh: 5 - 1 tickets + 6 - 2 packages. Jeddah: 20 - 1 tickets + 6 - 2 packages.
    expect(countPassengers(sumSales([riyadh, jeddah]))).toBe(8 + 23)
  })

  it('handles last month across a year boundary', () => {
    expect(getPeriodRange('lastMonth', new Date(2027, 0, 15))).toEqual({
      from: '2026-12-01',
      to: '2026-12-31',
    })
  })
})

describe('sales form', () => {
  const form = { ...riyadh }

  it('accepts empty numbers, and a refund without a sale', () => {
    expect(validateSale({ ...form, packagesRefunded: '', sales: '', refunds: '' })).toEqual({})
    expect(validateSale({ ...form, tickets: '', ticketsRefunded: 2 })).toEqual({})
  })

  it('rejects missing dates', () => {
    expect(Object.keys(validateSale({ ...form, from: '', to: '' }))).toEqual(['from'])
  })

  it('accepts packages without tickets', () => {
    expect(validateSale({ ...form, tickets: '', ticketsRefunded: '' })).toEqual({})
  })

  it('rejects a missing city, no numbers, and bad numbers', () => {
    expect(
      Object.keys(
        validateSale({
          ...form,
          city: '',
          tickets: 0,
          ticketsRefunded: '',
          packages: '',
          packagesRefunded: 0,
        }),
      ),
    ).toEqual(['city', 'tickets'])
    expect(Object.keys(validateSale({ ...form, tickets: 1.5, packages: -1, sales: -5 }))).toEqual([
      'tickets',
      'packages',
      'sales',
    ])
  })
})

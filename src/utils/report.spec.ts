import { describe, expect, it } from 'vitest'
import { validateTicket } from '@/schemas/ticket.schema'
import type { Ticket } from '@/types/models/ticket.model'
import { getPeriodRange } from '@/utils/date'
import { formatAmount } from '@/utils/money'
import { buildRows, createDefaultFilters, filterTickets, sumTickets, toCsv } from '@/utils/report'
import { createSampleTickets } from '@/utils/sample-tickets'

const base: Ticket = {
  id: 'a',
  number: '065-2400000001',
  status: 'sale',
  issueDate: '2026-11-10',
  travelDate: '2026-11-20',
  airline: 'SV',
  source: 'BAH',
  destination: 'RUH',
  client: 'Walk-in customer',
  supplier: 'BSP',
  staff: 'Noor A.',
  costCentre: 'Online',
  department: 'Ticketing',
  customerCategory: 'Retail',
  tickets: 3,
  pax: 2,
  currency: 'SAR',
  price: 997,
  cost: 498.5,
}
const refund: Ticket = { ...base, id: 'b', status: 'refund', tickets: 1, pax: 1, price: 99.7 }
const dubai: Ticket = { ...base, id: 'c', destination: 'DXB', issueDate: '2026-12-01' }
const filters = { ...createDefaultFilters(), from: '2026-11-01', to: '2026-11-30' }

describe('report', () => {
  it('nets refunds against sales in the report currency', () => {
    const totals = sumTickets([base, refund], filters)
    expect(totals.sale).toEqual({ tickets: 3, pax: 2, amount: 100 })
    expect(totals.refund.tickets).toBe(-1)
    expect(totals.net.tickets).toBe(2)
    expect(totals.net.amount).toBeCloseTo(90)
  })

  it('filters by date range, status and destination country', () => {
    const all = [base, refund, dubai]
    expect(filterTickets(all, { filters }).map(({ id }) => id)).toEqual(['a', 'b'])
    const saudi = { ...filters, to: '2026-12-31', destinationCountries: ['Saudi Arabia'] }
    expect(filterTickets(all, { filters: saudi })).toHaveLength(2)
    expect(filterTickets(all, { filters: saudi, ignore: 'destinationCountries' })).toHaveLength(3)
    expect(filterTickets(all, { filters: { ...saudi, statuses: ['refund'] } })).toHaveLength(1)
  })

  it('keeps group rows equal to the grand total for every grouping', () => {
    const tickets = createSampleTickets(new Date(2026, 11, 23))
    for (const groupBy of ['destination', 'country', 'airline', 'client', 'staff'] as const) {
      const rows = buildRows(tickets, { ...filters, groupBy })
      const total = sumTickets(tickets, filters).net
      expect(rows.reduce((sum, row) => sum + row.net.tickets, 0)).toBe(total.tickets)
      expect(rows.reduce((sum, row) => sum + row.net.amount, 0)).toBeCloseTo(total.amount)
    }
  })

  it('escapes quotes and formulas in CSV', () => {
    expect(toCsv([['=1+1', 'a"b', -5]])).toBe(`"'=1+1","a""b","-5"`)
  })

  it('never prints negative zero', () => {
    expect(formatAmount(-0.0001, 'BHD')).toBe('0.000')
  })

  it('handles last month across a year boundary', () => {
    expect(getPeriodRange('lastMonth', new Date(2027, 0, 15))).toEqual({
      from: '2026-12-01',
      to: '2026-12-31',
    })
  })
})

describe('ticket form', () => {
  const form = { ...base, number: '2400000001' }

  it('rejects a second sale but accepts a refund of the same ticket', () => {
    expect(validateTicket(form, { existing: [base] }).number).toBeTruthy()
    expect(validateTicket({ ...form, status: 'refund' }, { existing: [base] })).toEqual({})
    expect(validateTicket(form, { existing: [base], id: 'a' })).toEqual({})
  })

  it('rejects same airport, reversed dates and empty amounts', () => {
    const errors = validateTicket(
      { ...form, destination: 'BAH', travelDate: '2026-11-01', price: '', cost: '' },
      { existing: [] },
    )
    expect(Object.keys(errors).sort()).toEqual(['cost', 'destination', 'price', 'travelDate'])
  })
})

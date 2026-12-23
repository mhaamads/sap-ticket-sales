import { LIST_FILTERS, type ListFilterKey } from '@/constants/filter.constants'
import {
  AIRLINES,
  AIRPORTS,
  COUNTRIES,
  STATUS_BY_VALUE,
  type GroupBy,
} from '@/constants/ticket.constants'
import type {
  ReportFilters,
  ReportRow,
  Side,
  SideTotals,
  SortState,
  Totals,
} from '@/types/models/report.model'
import type { Ticket } from '@/types/models/ticket.model'
import { getPeriodRange } from '@/utils/date'
import { convert, formatAmount } from '@/utils/money'

export const createDefaultFilters = (): ReportFilters => ({
  dateType: 'issueDate',
  ...getPeriodRange('last90'),
  statuses: ['sale', 'refund'],
  destinationCountries: [],
  destinations: [],
  regions: [],
  sourceCountries: [],
  sources: [],
  airlines: [],
  clients: [],
  customerCategories: [],
  suppliers: [],
  staff: [],
  costCentres: [],
  departments: [],
  basedOn: 'price',
  currency: 'BHD',
  groupBy: 'destination',
})

/** `ignore` skips one dropdown, so its own options can show what each choice would give. */
export const filterTickets = (
  tickets: Ticket[],
  { filters, ignore }: { filters: ReportFilters; ignore?: ListFilterKey },
) => {
  const active = LIST_FILTERS.filter(({ key }) => key !== ignore && filters[key].length > 0)
  return tickets.filter((ticket) => {
    const date = ticket[filters.dateType]
    if (filters.from && date < filters.from) return false
    if (filters.to && date > filters.to) return false
    if (!filters.statuses.includes(ticket.status)) return false
    return active.every(({ key, getValue }) => filters[key].includes(getValue(ticket)))
  })
}

/** Signed value of one record in the report currency: refunds are negative. */
export const getAmount = (
  ticket: Ticket,
  { basedOn, currency }: Pick<ReportFilters, 'basedOn' | 'currency'>,
) => {
  const value = basedOn === 'profit' ? ticket.price - ticket.cost : ticket[basedOn]
  const sign = STATUS_BY_VALUE[ticket.status].isRefund ? -1 : 1
  return sign * convert(value, { from: ticket.currency, to: currency })
}

const createTotals = (): Totals => ({ tickets: 0, pax: 0, amount: 0 })
const createSides = (): SideTotals => ({
  sale: createTotals(),
  refund: createTotals(),
  net: createTotals(),
})

export const sumTickets = (tickets: Ticket[], filters: ReportFilters) => {
  const sides = createSides()
  for (const ticket of tickets) {
    const { isRefund } = STATUS_BY_VALUE[ticket.status]
    const sign = isRefund ? -1 : 1
    for (const side of [sides[isRefund ? 'refund' : 'sale'], sides.net]) {
      side.tickets += sign * ticket.tickets
      side.pax += sign * ticket.pax
      side.amount += getAmount(ticket, filters)
    }
  }
  return sides
}

const getGroupKey = (ticket: Ticket, groupBy: GroupBy) =>
  groupBy === 'country' ? (AIRPORTS[ticket.destination]?.country ?? '') : ticket[groupBy]

const describeGroup = (
  key: string,
  groupBy: GroupBy,
): Pick<ReportRow, 'label' | 'hint' | 'stamp'> & { code?: string } => {
  if (groupBy === 'destination') {
    const airport = AIRPORTS[key]
    return {
      label: airport?.city ?? key,
      hint: airport?.country ?? '',
      stamp: COUNTRIES[airport?.country ?? ''],
    }
  }
  if (groupBy === 'country')
    return { label: key, hint: COUNTRIES[key]?.region ?? '', stamp: COUNTRIES[key] }
  if (groupBy === 'airline')
    return { label: AIRLINES[key]?.name ?? key, hint: key, stamp: { shape: 'pill', ink: 'teal' } }
  return { label: key, hint: '' }
}

export const buildRows = (tickets: Ticket[], filters: ReportFilters): ReportRow[] => {
  const groups = new Map<string, Ticket[]>()
  for (const ticket of tickets) {
    const key = getGroupKey(ticket, filters.groupBy)
    groups.set(key, [...(groups.get(key) ?? []), ticket])
  }
  return [...groups].map(([key, records]) => ({
    key,
    ...describeGroup(key, filters.groupBy),
    ...sumTickets(records, filters),
    records: records.sort((a, b) => b.issueDate.localeCompare(a.issueDate)),
  }))
}

export const sortRows = (rows: ReportRow[], { key, isDescending }: SortState) => {
  const direction = isDescending ? -1 : 1
  return [...rows].sort((a, b) => {
    if (key === 'label') return direction * a.label.localeCompare(b.label)
    const [side, metric] = key.split('.') as [Side, keyof Totals]
    return direction * (a[side][metric] - b[side][metric]) || a.label.localeCompare(b.label)
  })
}

export const toCsv = (rows: (string | number)[][]) =>
  rows
    .map((row) =>
      row
        .map((cell) => {
          // Spreadsheets run text starting with these characters as a formula.
          const text =
            typeof cell === 'string' && /^[=+\-@\t\r]/.test(cell) ? `'${cell}` : String(cell)
          return `"${text.replaceAll('"', '""')}"`
        })
        .join(','),
    )
    .join('\r\n')

export const getReportCsvRows = (
  rows: ReportRow[],
  { totals, filters }: { totals: SideTotals; filters: ReportFilters },
) => {
  const sides: Side[] = ['sale', 'refund', 'net']
  const toCells = (source: SideTotals) =>
    sides.flatMap((side) => [
      source[side].tickets,
      source[side].pax,
      Number(formatAmount(source[side].amount, filters.currency).replaceAll(',', '')),
    ])
  return [
    [
      'Code',
      'Name',
      ...['Sale', 'Refund', 'Net'].flatMap((side) => [
        `${side} tickets`,
        `${side} pax`,
        `${side} ${filters.basedOn} ${filters.currency}`,
      ]),
    ],
    ...rows.map((row) => [row.key, row.label, ...toCells(row)]),
    ['', 'Grand total', ...toCells(totals)],
  ]
}

const TICKET_CSV_COLUMNS = [
  'number',
  'status',
  'issueDate',
  'travelDate',
  'airline',
  'source',
  'destination',
  'client',
  'customerCategory',
  'supplier',
  'staff',
  'costCentre',
  'department',
  'tickets',
  'pax',
  'currency',
  'price',
  'cost',
] as const satisfies (keyof Ticket)[]

export const getTicketCsvRows = (tickets: Ticket[]) => [
  [...TICKET_CSV_COLUMNS],
  ...tickets.map((ticket) => TICKET_CSV_COLUMNS.map((column) => ticket[column])),
]

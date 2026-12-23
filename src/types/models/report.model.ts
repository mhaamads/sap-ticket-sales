import type {
  BasedOn,
  CurrencyCode,
  DateType,
  GroupBy,
  Ink,
  StampShape,
  TicketStatus,
} from '@/constants/ticket.constants'
import type { Ticket } from '@/types/models/ticket.model'

export type ReportFilters = {
  dateType: DateType
  from: string
  to: string
  statuses: TicketStatus[]
  destinationCountries: string[]
  destinations: string[]
  regions: string[]
  sourceCountries: string[]
  sources: string[]
  airlines: string[]
  clients: string[]
  customerCategories: string[]
  suppliers: string[]
  staff: string[]
  costCentres: string[]
  departments: string[]
  basedOn: BasedOn
  currency: CurrencyCode
  groupBy: GroupBy
}

export type Totals = { tickets: number; pax: number; amount: number }
export type Side = 'sale' | 'refund' | 'net'
export type SideTotals = Record<Side, Totals>

export type ReportRow = SideTotals & {
  key: string
  label: string
  hint: string
  stamp?: { shape: StampShape; ink: Ink }
  records: Ticket[]
}

export type SortKey = 'label' | `${Side}.${keyof Totals}`
export type SortState = { key: SortKey; isDescending: boolean }

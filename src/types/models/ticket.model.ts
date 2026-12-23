import type { CurrencyCode, TicketStatus } from '@/constants/ticket.constants'

export type Ticket = {
  id: string
  /** Airline prefix and serial, e.g. 072-2400012345. */
  number: string
  status: TicketStatus
  issueDate: string
  travelDate: string
  airline: string
  source: string
  destination: string
  client: string
  supplier: string
  staff: string
  costCentre: string
  department: string
  customerCategory: string
  tickets: number
  pax: number
  currency: CurrencyCode
  /** Always positive; refunds turn negative in the report. */
  price: number
  cost: number
}

export type TicketFormData = Omit<Ticket, 'id' | 'tickets' | 'pax' | 'price' | 'cost'> & {
  tickets: string | number
  pax: string | number
  price: string | number
  cost: string | number
}

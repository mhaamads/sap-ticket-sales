import {
  AIRLINES,
  CLIENTS,
  COST_CENTRES,
  CUSTOMER_CATEGORIES,
  DEPARTMENTS,
  STAFF,
  SUPPLIERS,
  type TicketStatus,
} from '@/constants/ticket.constants'
import type { Ticket } from '@/types/models/ticket.model'
import { addDays, toIsoDate } from '@/utils/date'

// Destination, share of sales, typical BHD fare, airlines that fly it.
const ROUTES: [string, number, number, string[]][] = [
  ['RUH', 17, 68, ['GF', 'SV', 'XY']],
  ['JED', 20, 96, ['GF', 'SV', 'XY']],
  ['DMM', 7, 42, ['GF', 'SV']],
  ['MED', 9, 104, ['SV', 'XY', 'GF']],
  ['HAS', 3, 88, ['SV', 'XY']],
  ['AHB', 3, 92, ['SV', 'XY']],
  ['TUU', 2, 99, ['SV']],
  ['DXB', 12, 74, ['EK', 'GF']],
  ['AUH', 5, 70, ['EY', 'GF']],
  ['KWI', 5, 63, ['KU', 'GF']],
  ['MCT', 4, 81, ['WY', 'GF']],
  ['DOH', 4, 77, ['QR']],
  ['CAI', 5, 128, ['MS', 'GF']],
  ['AMM', 3, 119, ['RJ', 'GF']],
  ['IST', 5, 164, ['TK', 'GF']],
  ['LHR', 4, 312, ['BA', 'GF']],
  ['BOM', 4, 109, ['GF']],
  ['COK', 3, 121, ['GF']],
  ['MNL', 3, 236, ['GF', 'QR']],
]
const STATUSES: [TicketStatus, number][] = [
  ['sale', 70],
  ['refund', 15],
  ['issued', 9],
  ['refund_captured', 6],
]

const createRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/** Invented records spread over the last 120 days; the same every time for a given day. */
export const createSampleTickets = (today = new Date(), count = 320): Ticket[] => {
  const random = createRandom(973)
  const pick = <T>(items: T[]) => items[Math.floor(random() * items.length)]!
  const pickWeighted = <T extends [unknown, number, ...unknown[]]>(items: T[]) => {
    let point = random() * items.reduce((sum, item) => sum + item[1], 0)
    return items.find((item) => (point -= item[1]) < 0) ?? items[0]!
  }

  return Array.from({ length: count }, (_, index) => {
    const [airport, , fare, airlines] = pickWeighted(ROUTES)
    const [status] = pickWeighted(STATUSES)
    const airline = pick(airlines)
    const issued = addDays(today, -Math.floor(random() * 120))
    const tickets = random() < 0.78 ? 1 : 2 + Math.floor(random() * 3)
    // A pair of one-way tickets can cover one passenger, so pax may be lower.
    const pax = tickets > 1 && random() < 0.25 ? tickets - 1 : tickets
    const price = Math.round(fare * tickets * (0.8 + random() * 0.6) * 1000) / 1000
    const isInbound = random() < 0.12
    return {
      id: `sample-${index}`,
      number: `${AIRLINES[airline]!.prefix}-${2400010000 + index * 37}`,
      status,
      issueDate: toIsoDate(issued),
      travelDate: toIsoDate(addDays(issued, 1 + Math.floor(random() * 40))),
      airline,
      source: isInbound ? airport : 'BAH',
      destination: isInbound ? 'BAH' : airport,
      client: pick(CLIENTS),
      supplier: pick(SUPPLIERS),
      staff: pick(STAFF),
      costCentre: pick(COST_CENTRES),
      department: pick(DEPARTMENTS),
      customerCategory: pick(CUSTOMER_CATEGORIES),
      tickets,
      pax,
      currency: 'BHD',
      price,
      cost: Math.round(price * (0.86 + random() * 0.08) * 1000) / 1000,
    }
  })
}

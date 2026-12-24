export type SaleNumbers = {
  tickets: number
  ticketsRefunded: number
  pax: number
  paxRefunded: number
  /** USD, like `refunds`. Both are positive. */
  sales: number
  refunds: number
}

/** What was sold and refunded for one city, added in one go. */
export type Sale = SaleNumbers & {
  id: string
  date: string
  country: string
  city: string
}

export type SaleFormData = Record<keyof SaleNumbers, string | number> & {
  country: string
  city: string
}

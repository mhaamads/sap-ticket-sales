export type SaleNumbers = {
  tickets: number
  ticketsRefunded: number
  packages: number
  packagesRefunded: number
  /** USD, like `refunds`. Both are positive. */
  sales: number
  refunds: number
}

/** What was sold and refunded for one city, added in one go. */
export type Sale = SaleNumbers & {
  id: string
  /** First and last day the numbers cover, as YYYY-MM-DD. */
  from: string
  to: string
  country: string
  city: string
}

export type SaleFormData = Record<keyof SaleNumbers, string | number> & {
  from: string
  to: string
  country: string
  city: string
}

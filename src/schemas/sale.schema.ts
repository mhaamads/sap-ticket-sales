import type { SaleFormData } from '@/types/models/sale.model'

export type SaleErrors = Partial<Record<keyof SaleFormData, string>>

const COUNT_KEYS = ['tickets', 'ticketsRefunded', 'packages', 'packagesRefunded'] as const
const AMOUNT_KEYS = ['sales', 'refunds'] as const

/** An empty number counts as 0. A refund can be for an earlier sale, so it may exceed the sold count. */
export const validateSale = (form: SaleFormData): SaleErrors => {
  const errors: SaleErrors = {}
  if (!form.from || !form.to) errors.from = 'Choose the dates these sales cover'
  if (!form.country) errors.country = 'Choose a country'
  if (!form.city) errors.city = 'Choose a city'
  if (COUNT_KEYS.every((key) => !Number(form[key])))
    errors.tickets = 'Enter at least one ticket or package'
  for (const key of COUNT_KEYS) {
    const value = Number(form[key])
    if (!Number.isSafeInteger(value) || value < 0) errors[key] = 'Enter a whole number, 0 or more'
  }
  for (const key of AMOUNT_KEYS) {
    const value = Number(form[key])
    if (!Number.isFinite(value) || value < 0) errors[key] = 'Enter 0 or more'
  }
  return errors
}

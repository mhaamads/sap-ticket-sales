import { CURRENCIES, type CurrencyCode } from '@/constants/ticket.constants'

export const convert = (amount: number, { from, to }: { from: CurrencyCode; to: CurrencyCode }) =>
  (amount / CURRENCIES[from].rate) * CURRENCIES[to].rate

export const formatAmount = (amount: number, currency: CurrencyCode) => {
  const digits = CURRENCIES[currency].decimals
  // `|| 0` stops tiny float leftovers and -0 from printing as "-0.000".
  return (Number(amount.toFixed(digits)) || 0).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

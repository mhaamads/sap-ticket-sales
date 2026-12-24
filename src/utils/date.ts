/** Local calendar day as YYYY-MM-DD, the format native date inputs use. */
export const toIsoDate = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

export const formatDate = (iso: string) => {
  if (!iso) return ''
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year!, month! - 1, day).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export const formatDateRange = (from: string, to: string) =>
  from === to ? formatDate(from) : `${formatDate(from)} to ${formatDate(to)}`

export const PERIOD_OPTIONS = [
  { value: 'thisMonth', label: 'This month' },
  { value: 'lastMonth', label: 'Last month' },
  { value: 'last90', label: 'Last 90 days' },
  { value: 'thisYear', label: 'This year' },
] as const
export type Period = (typeof PERIOD_OPTIONS)[number]['value']

export const getPeriodRange = (period: Period, today = new Date()) => {
  const year = today.getFullYear()
  const month = today.getMonth()
  const ranges: Record<Period, [Date, Date]> = {
    thisMonth: [new Date(year, month, 1), new Date(year, month + 1, 0)],
    lastMonth: [new Date(year, month - 1, 1), new Date(year, month, 0)],
    last90: [addDays(today, -89), today],
    thisYear: [new Date(year, 0, 1), new Date(year, 11, 31)],
  }
  const [from, to] = ranges[period]
  return { from: toIsoDate(from), to: toIsoDate(to) }
}

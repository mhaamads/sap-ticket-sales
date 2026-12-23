export const TICKET_STATUS = {
  SALE: 'sale',
  REFUND: 'refund',
  ISSUED: 'issued',
  REFUND_CAPTURED: 'refund_captured',
} as const
export type TicketStatus = (typeof TICKET_STATUS)[keyof typeof TICKET_STATUS]

export const STATUS_OPTIONS: {
  value: TicketStatus
  label: string
  hint: string
  isRefund: boolean
}[] = [
  { value: 'sale', label: 'Sale', hint: 'Invoiced to the client', isRefund: false },
  { value: 'refund', label: 'Refund', hint: 'Paid back to the client', isRefund: true },
  { value: 'issued', label: 'Issued', hint: 'Ticketed, not invoiced yet', isRefund: false },
  {
    value: 'refund_captured',
    label: 'Refund captured',
    hint: 'Requested, not paid back yet',
    isRefund: true,
  },
]
export const STATUS_BY_VALUE = Object.fromEntries(
  STATUS_OPTIONS.map((option) => [option.value, option]),
) as Record<TicketStatus, (typeof STATUS_OPTIONS)[number]>

/** Sample fixed rates: units of each currency for 1 BHD. */
export const CURRENCIES = {
  BHD: { rate: 1, decimals: 3 },
  SAR: { rate: 9.97, decimals: 2 },
  AED: { rate: 9.76, decimals: 2 },
  USD: { rate: 2.66, decimals: 2 },
} as const
export type CurrencyCode = keyof typeof CURRENCIES
export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[]

export const DATE_TYPE_OPTIONS = [
  { value: 'issueDate', label: 'Issued date' },
  { value: 'travelDate', label: 'Travel date' },
] as const
export type DateType = (typeof DATE_TYPE_OPTIONS)[number]['value']

export const BASED_ON_OPTIONS = [
  { value: 'price', label: 'Price' },
  { value: 'cost', label: 'Cost' },
  { value: 'profit', label: 'Profit' },
] as const
export type BasedOn = (typeof BASED_ON_OPTIONS)[number]['value']

export const GROUP_BY_OPTIONS = [
  { value: 'destination', label: 'Destination' },
  { value: 'country', label: 'Country' },
  { value: 'airline', label: 'Airline' },
  { value: 'client', label: 'Client' },
  { value: 'staff', label: 'Staff' },
] as const
export type GroupBy = (typeof GROUP_BY_OPTIONS)[number]['value']

export type StampShape = 'rect' | 'oval' | 'hex' | 'octagon' | 'pill'
export type Ink = 'green' | 'blue' | 'teal' | 'plum'
export type Country = { code: string; region: string; shape: StampShape; ink: Ink }

export const COUNTRIES: Record<string, Country> = {
  'Saudi Arabia': { code: 'SAU', region: 'Gulf', shape: 'hex', ink: 'green' },
  'United Arab Emirates': { code: 'ARE', region: 'Gulf', shape: 'oval', ink: 'blue' },
  Bahrain: { code: 'BHR', region: 'Gulf', shape: 'rect', ink: 'plum' },
  Kuwait: { code: 'KWT', region: 'Gulf', shape: 'octagon', ink: 'teal' },
  Oman: { code: 'OMN', region: 'Gulf', shape: 'pill', ink: 'green' },
  Qatar: { code: 'QAT', region: 'Gulf', shape: 'rect', ink: 'plum' },
  Egypt: { code: 'EGY', region: 'Levant and Egypt', shape: 'octagon', ink: 'blue' },
  Jordan: { code: 'JOR', region: 'Levant and Egypt', shape: 'pill', ink: 'teal' },
  Türkiye: { code: 'TUR', region: 'Europe', shape: 'oval', ink: 'plum' },
  'United Kingdom': { code: 'GBR', region: 'Europe', shape: 'rect', ink: 'blue' },
  India: { code: 'IND', region: 'Asia', shape: 'hex', ink: 'teal' },
  Philippines: { code: 'PHL', region: 'Asia', shape: 'oval', ink: 'green' },
}

export const AIRPORTS: Record<string, { city: string; country: string }> = {
  RUH: { city: 'Riyadh', country: 'Saudi Arabia' },
  JED: { city: 'Jeddah', country: 'Saudi Arabia' },
  DMM: { city: 'Dammam', country: 'Saudi Arabia' },
  MED: { city: 'Madinah', country: 'Saudi Arabia' },
  HAS: { city: 'Hail', country: 'Saudi Arabia' },
  AHB: { city: 'Abha', country: 'Saudi Arabia' },
  TUU: { city: 'Tabuk', country: 'Saudi Arabia' },
  BAH: { city: 'Bahrain', country: 'Bahrain' },
  DXB: { city: 'Dubai', country: 'United Arab Emirates' },
  AUH: { city: 'Abu Dhabi', country: 'United Arab Emirates' },
  KWI: { city: 'Kuwait City', country: 'Kuwait' },
  MCT: { city: 'Muscat', country: 'Oman' },
  DOH: { city: 'Doha', country: 'Qatar' },
  CAI: { city: 'Cairo', country: 'Egypt' },
  AMM: { city: 'Amman', country: 'Jordan' },
  IST: { city: 'Istanbul', country: 'Türkiye' },
  LHR: { city: 'London Heathrow', country: 'United Kingdom' },
  BOM: { city: 'Mumbai', country: 'India' },
  COK: { city: 'Kochi', country: 'India' },
  MNL: { city: 'Manila', country: 'Philippines' },
}

export const AIRLINES: Record<string, { name: string; prefix: string }> = {
  GF: { name: 'Gulf Air', prefix: '072' },
  SV: { name: 'Saudia', prefix: '065' },
  XY: { name: 'flynas', prefix: '593' },
  EK: { name: 'Emirates', prefix: '176' },
  EY: { name: 'Etihad Airways', prefix: '607' },
  QR: { name: 'Qatar Airways', prefix: '157' },
  KU: { name: 'Kuwait Airways', prefix: '229' },
  WY: { name: 'Oman Air', prefix: '910' },
  MS: { name: 'EgyptAir', prefix: '077' },
  RJ: { name: 'Royal Jordanian', prefix: '512' },
  TK: { name: 'Turkish Airlines', prefix: '235' },
  BA: { name: 'British Airways', prefix: '125' },
}

// Invented names: nothing below refers to a real client, supplier or employee.
export const CLIENTS = [
  'Walk-in customer',
  'Pearl Coast Trading (sample)',
  'Dilmun Engineering (sample)',
  'Palm Grove Medical (sample)',
  'Causeway Logistics (sample)',
  'Blue Dhow Events (sample)',
  'Northern Sands School (sample)',
]
export const SUPPLIERS = ['BSP', 'Airline direct', 'Consolidator A', 'Consolidator B']
export const STAFF = ['Noor A.', 'Yusuf K.', 'Maryam S.', 'Omar H.', 'Huda R.']
export const COST_CENTRES = ['Head office', 'Airport branch', 'Online', 'Corporate desk']
export const DEPARTMENTS = ['Ticketing', 'Corporate', 'Umrah and Hajj', 'Holidays']
export const CUSTOMER_CATEGORIES = ['Corporate', 'Government', 'Retail', 'Sub-agent']

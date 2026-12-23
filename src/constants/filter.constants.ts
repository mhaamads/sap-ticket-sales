import {
  AIRLINES,
  AIRPORTS,
  CLIENTS,
  COST_CENTRES,
  COUNTRIES,
  CUSTOMER_CATEGORIES,
  DEPARTMENTS,
  STAFF,
  SUPPLIERS,
} from '@/constants/ticket.constants'
import type { Ticket } from '@/types/models/ticket.model'

export type Option = { value: string; label: string; hint?: string }

const toOptions = (values: string[]): Option[] => values.map((value) => ({ value, label: value }))

export const AIRPORT_OPTIONS: Option[] = Object.entries(AIRPORTS).map(([code, airport]) => ({
  value: code,
  label: `${code} ${airport.city}`,
  hint: airport.country,
}))
export const AIRLINE_OPTIONS: Option[] = Object.entries(AIRLINES).map(([code, airline]) => ({
  value: code,
  label: `${code} ${airline.name}`,
  hint: airline.prefix,
}))
export const COUNTRY_OPTIONS = toOptions(Object.keys(COUNTRIES))
export const REGION_OPTIONS = toOptions([
  ...new Set(Object.values(COUNTRIES).map((country) => country.region)),
])
export const CLIENT_OPTIONS = toOptions(CLIENTS)
export const SUPPLIER_OPTIONS = toOptions(SUPPLIERS)
export const STAFF_OPTIONS = toOptions(STAFF)
export const COST_CENTRE_OPTIONS = toOptions(COST_CENTRES)
export const DEPARTMENT_OPTIONS = toOptions(DEPARTMENTS)
export const CUSTOMER_CATEGORY_OPTIONS = toOptions(CUSTOMER_CATEGORIES)

const getCountry = (code: string) => AIRPORTS[code]?.country ?? ''

/** One entry per dropdown: drives the panel, the active-filter chips and the matching itself. */
export const LIST_FILTERS = [
  {
    key: 'destinationCountries',
    label: 'Destination country',
    group: 'Route',
    options: COUNTRY_OPTIONS,
    getValue: (ticket: Ticket) => getCountry(ticket.destination),
  },
  {
    key: 'destinations',
    label: 'Destination',
    group: 'Route',
    options: AIRPORT_OPTIONS,
    getValue: (ticket: Ticket) => ticket.destination,
  },
  {
    key: 'regions',
    label: 'Region',
    group: 'Route',
    options: REGION_OPTIONS,
    getValue: (ticket: Ticket) => COUNTRIES[getCountry(ticket.destination)]?.region ?? '',
  },
  {
    key: 'sourceCountries',
    label: 'Source country',
    group: 'Route',
    options: COUNTRY_OPTIONS,
    getValue: (ticket: Ticket) => getCountry(ticket.source),
  },
  {
    key: 'sources',
    label: 'Source',
    group: 'Route',
    options: AIRPORT_OPTIONS,
    getValue: (ticket: Ticket) => ticket.source,
  },
  {
    key: 'airlines',
    label: 'Airline',
    group: 'Booking',
    options: AIRLINE_OPTIONS,
    getValue: (ticket: Ticket) => ticket.airline,
  },
  {
    key: 'clients',
    label: 'Client',
    group: 'Booking',
    options: CLIENT_OPTIONS,
    getValue: (ticket: Ticket) => ticket.client,
  },
  {
    key: 'customerCategories',
    label: 'Customer category',
    group: 'Booking',
    options: CUSTOMER_CATEGORY_OPTIONS,
    getValue: (ticket: Ticket) => ticket.customerCategory,
  },
  {
    key: 'suppliers',
    label: 'Supplier',
    group: 'Booking',
    options: SUPPLIER_OPTIONS,
    getValue: (ticket: Ticket) => ticket.supplier,
  },
  {
    key: 'staff',
    label: 'Staff',
    group: 'Office',
    options: STAFF_OPTIONS,
    getValue: (ticket: Ticket) => ticket.staff,
  },
  {
    key: 'costCentres',
    label: 'Cost centre',
    group: 'Office',
    options: COST_CENTRE_OPTIONS,
    getValue: (ticket: Ticket) => ticket.costCentre,
  },
  {
    key: 'departments',
    label: 'Department',
    group: 'Office',
    options: DEPARTMENT_OPTIONS,
    getValue: (ticket: Ticket) => ticket.department,
  },
] as const
export type ListFilter = (typeof LIST_FILTERS)[number]
export type ListFilterKey = ListFilter['key']

import { LIST_FILTERS, type ListFilterKey } from '@/constants/filter.constants'
import type { ReportFilters, SortState } from '@/types/models/report.model'
import type { Ticket } from '@/types/models/ticket.model'
import {
  buildRows,
  createDefaultFilters,
  filterTickets,
  sortRows,
  sumTickets,
} from '@/utils/report'
import { AIRPORTS } from '@/constants/ticket.constants'

export const useReportStore = defineStore('report', () => {
  const ticketsStore = useTicketsStore()

  // ── State ──
  const filters = useLocalStorage<ReportFilters>('ticket-sales:filters', createDefaultFilters, {
    mergeDefaults: true,
  })
  const sort = ref<SortState>({ key: 'net.tickets', isDescending: true })
  const openKeys = ref<string[]>([])
  const highlightedId = ref('')

  // ── Computed ──
  const isRangeInvalid = computed(
    () => !!filters.value.from && !!filters.value.to && filters.value.from > filters.value.to,
  )
  const matches = computed(() => filterTickets(ticketsStore.tickets, { filters: filters.value }))
  const rows = computed(() => sortRows(buildRows(matches.value, filters.value), sort.value))
  const totals = computed(() => sumTickets(matches.value, filters.value))
  const countryTotals = computed(() =>
    sortRows(
      buildRows(
        filterTickets(ticketsStore.tickets, {
          filters: filters.value,
          ignore: 'destinationCountries',
        }),
        { ...filters.value, groupBy: 'country' },
      ),
      { key: 'net.tickets', isDescending: true },
    ),
  )
  const chips = computed(() =>
    LIST_FILTERS.flatMap(({ key, label, options }) =>
      filters.value[key].map((value) => ({
        key: key as ListFilterKey,
        label,
        value,
        text: options.find((option) => option.value === value)?.label ?? value,
      })),
    ),
  )

  // ── Actions ──
  const toggleValue = (key: ListFilterKey, value: string) => {
    const current = filters.value[key]
    filters.value[key] = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
  }

  /** Clears what narrows the data; grouping, currency and amount basis are view choices and stay. */
  const resetFilters = () => {
    const { groupBy, currency, basedOn } = filters.value
    filters.value = { ...createDefaultFilters(), groupBy, currency, basedOn }
  }

  const toggleRow = (key: string) => {
    openKeys.value = openKeys.value.includes(key)
      ? openKeys.value.filter((item) => item !== key)
      : [...openKeys.value, key]
  }

  const setSort = (key: SortState['key']) => {
    const isSame = sort.value.key === key
    sort.value = { key, isDescending: isSame ? !sort.value.isDescending : key !== 'label' }
  }

  /** Points the report at one ticket: widens filters until it shows, opens its row, marks it. */
  const focusTicket = (ticket: Ticket) => {
    const next = createDefaultFilters()
    if (ticket.issueDate < next.from) next.from = ticket.issueDate
    if (ticket.issueDate > next.to) next.to = ticket.issueDate
    if (!next.statuses.includes(ticket.status)) next.statuses.push(ticket.status)
    filters.value = { ...next, currency: filters.value.currency, basedOn: filters.value.basedOn }
    openKeys.value = [ticket.destination]
    highlightedId.value = ticket.id
  }

  // ── Watchers ──
  watch(
    () => filters.value.groupBy,
    (groupBy) => {
      if (groupBy !== 'destination') openKeys.value = []
    },
  )
  // Drop chosen airports that a new country choice rules out, or the report would silently go empty.
  watch(
    () => filters.value.destinationCountries,
    (countries) => {
      if (!countries.length) return
      filters.value.destinations = filters.value.destinations.filter((code) =>
        countries.includes(AIRPORTS[code]?.country ?? ''),
      )
    },
  )
  watch(
    () => filters.value.sourceCountries,
    (countries) => {
      if (!countries.length) return
      filters.value.sources = filters.value.sources.filter((code) =>
        countries.includes(AIRPORTS[code]?.country ?? ''),
      )
    },
  )

  return {
    filters,
    sort,
    openKeys,
    highlightedId,
    isRangeInvalid,
    matches,
    rows,
    totals,
    countryTotals,
    chips,
    toggleValue,
    resetFilters,
    toggleRow,
    setSort,
    focusTicket,
  }
})

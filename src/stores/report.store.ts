import { LIST_FILTERS, type ListFilterKey, PAGE_SIZE } from '@/constants/filter.constants'
import type { ReportFilters, SortState } from '@/types/models/report.model'
import {
  buildRows,
  createDefaultFilters,
  filterSales,
  getCities,
  searchSales,
  sortRows,
  sumSales,
} from '@/utils/report'

export const useReportStore = defineStore('report', () => {
  const salesStore = useSalesStore()

  // ── State ──
  const filters = useLocalStorage<ReportFilters>('ticket-sales:filters-v6', createDefaultFilters)
  const showPrices = useLocalStorage('ticket-sales:show-prices', true)
  const sort = ref<SortState>({ key: 'tickets', isDescending: true })
  const search = ref('')
  const page = ref(1)
  const expandedKeys = ref<string[]>([])

  // ── Computed ──
  const matches = computed(() =>
    searchSales(filterSales(salesStore.sales, filters.value), search.value),
  )
  const rows = computed(() => sortRows(buildRows(matches.value), sort.value))
  // Undoing an entry on the last page must not leave an empty page behind.
  const currentPage = computed(() =>
    Math.min(page.value, Math.max(1, Math.ceil(rows.value.length / PAGE_SIZE))),
  )
  const pagedRows = computed(() => {
    const start = (currentPage.value - 1) * PAGE_SIZE
    return rows.value.slice(start, start + PAGE_SIZE)
  })
  const totals = computed(() => sumSales(matches.value))
  const chips = computed(() =>
    LIST_FILTERS.flatMap(({ key, label }) =>
      filters.value[key].map((value) => ({
        key: key as ListFilterKey,
        label,
        value,
      })),
    ),
  )

  // ── Actions ──
  const removeValue = (key: ListFilterKey, value: string) => {
    filters.value[key] = filters.value[key].filter((item) => item !== value)
  }

  const resetFilters = () => {
    filters.value = createDefaultFilters()
    search.value = ''
  }

  const setSort = (key: SortState['key']) => {
    const isSame = sort.value.key === key
    sort.value = { key, isDescending: isSame ? !sort.value.isDescending : key !== 'label' }
  }

  const toggleRow = (key: string) => {
    expandedKeys.value = expandedKeys.value.includes(key)
      ? expandedKeys.value.filter((item) => item !== key)
      : [...expandedKeys.value, key]
  }

  const togglePrices = () => {
    showPrices.value = !showPrices.value
  }

  // ── Watchers ──
  watch(
    [filters, search, sort],
    () => {
      page.value = 1
    },
    { deep: true },
  )
  // Drop chosen cities that a new country choice rules out, or the report would silently go empty.
  watch(
    () => filters.value.countries,
    (countries) => {
      const allowed = getCities(salesStore.sales, countries)
      filters.value.cities = filters.value.cities.filter((city) => allowed.includes(city))
    },
  )

  return {
    filters,
    showPrices,
    sort,
    search,
    page,
    currentPage,
    expandedKeys,
    pagedRows,
    matches,
    rows,
    totals,
    chips,
    removeValue,
    resetFilters,
    setSort,
    toggleRow,
    togglePrices,
  }
})

import { DEFAULT_COUNTRY } from '@/constants/sale.constants'
import type { Sale } from '@/types/models/sale.model'

/** Airport codes that entries were saved with before cities were stored by name. */
const OLD_CITY_CODES: Record<string, string> = {
  RUH: 'Riyadh',
  JED: 'Jeddah',
  DMM: 'Dammam',
  MED: 'Madinah',
  HAS: 'Hail',
  AHB: 'Abha',
  TUU: 'Tabuk',
}

type OldSale = Sale & { date?: string; pax?: number; paxRefunded?: number }

export const useSalesStore = defineStore('sales', () => {
  const sales = useLocalStorage<Sale[]>('ticket-sales:sales-v1', [])
  // Earlier versions started with example entries; drop them, keep what the user added.
  if (sales.value.some(({ id }) => id.startsWith('sample-')))
    sales.value = sales.value.filter(({ id }) => !id.startsWith('sample-'))
  if (sales.value.some(({ country }) => !country))
    sales.value = sales.value.map((sale) =>
      sale.country
        ? sale
        : { ...sale, country: DEFAULT_COUNTRY, city: OLD_CITY_CODES[sale.city] ?? sale.city },
    )
  // Entries used to hold a single day, and passengers where packages are now.
  if (sales.value.some((sale) => 'date' in sale || 'pax' in sale))
    sales.value = (sales.value as OldSale[]).map(({ date, pax, paxRefunded, ...sale }) => ({
      ...sale,
      from: date ?? sale.from,
      to: date ?? sale.to,
      packages: pax ?? sale.packages,
      packagesRefunded: paxRefunded ?? sale.packagesRefunded,
    }))
  const isFormOpen = ref(false)
  /** The entry open in the form; empty while adding a new one. */
  const editedSale = ref<Sale>()

  const openForm = (sale?: Sale) => {
    editedSale.value = sale
    isFormOpen.value = true
  }

  const addSale = (sale: Sale) => {
    sales.value.unshift(sale)
  }

  const deleteSale = (id: string) => {
    sales.value = sales.value.filter((sale) => sale.id !== id)
  }

  const clearSales = () => {
    sales.value = []
  }

  return { sales, isFormOpen, editedSale, openForm, addSale, deleteSale, clearSales }
})

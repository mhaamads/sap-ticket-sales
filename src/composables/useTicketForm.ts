import { toast } from 'vue-sonner'
import { AIRLINES } from '@/constants/ticket.constants'
import { ROUTE } from '@/router/routes'
import { type TicketErrors, validateTicket } from '@/schemas/ticket.schema'
import type { Ticket, TicketFormData } from '@/types/models/ticket.model'
import { addDays, toIsoDate } from '@/utils/date'
import { createSampleTickets } from '@/utils/sample-tickets'

const createEmptyForm = (): TicketFormData => ({
  number: '',
  status: 'sale',
  issueDate: toIsoDate(new Date()),
  travelDate: toIsoDate(addDays(new Date(), 7)),
  airline: '',
  source: 'BAH',
  destination: '',
  client: '',
  supplier: '',
  staff: '',
  costCentre: '',
  department: '',
  customerCategory: '',
  tickets: 1,
  pax: 1,
  currency: 'BHD',
  price: '',
  cost: '',
})

const toFormData = (ticket: Ticket): TicketFormData => ({
  ...ticket,
  number: ticket.number.split('-')[1] ?? '',
})

/** Form state for adding a ticket, or editing the one with this id. */
export const useTicketForm = (id?: string) => {
  const router = useRouter()
  const ticketsStore = useTicketsStore()
  const reportStore = useReportStore()

  // ── State ──
  const original = id ? ticketsStore.getTicket(id) : undefined
  const form = ref<TicketFormData>(original ? toFormData(original) : createEmptyForm())
  const isSubmitted = ref(false)
  const savedTicket = ref<Ticket>()

  // ── Computed ──
  const prefix = computed(() => AIRLINES[form.value.airline]?.prefix ?? '')
  const errors = computed<TicketErrors>(() =>
    isSubmitted.value ? validateTicket(form.value, { existing: ticketsStore.tickets, id }) : {},
  )
  /** Right after a save the preview keeps showing the stamped ticket until typing starts again. */
  const preview = computed<TicketFormData>(
    () =>
      savedTicket.value ?? {
        ...form.value,
        number: form.value.number && [prefix.value, form.value.number].filter(Boolean).join('-'),
      },
  )

  // ── Actions ──
  const viewInReport = (ticket: Ticket) => {
    reportStore.focusTicket(ticket)
    router.push({ name: ROUTE.REPORT.NAME })
  }

  /** Returns false when something needs fixing, so the page can move focus to it. */
  const submit = async () => {
    isSubmitted.value = true
    if (Object.keys(errors.value).length) return false

    const { tickets, pax, price, cost, number, ...rest } = form.value
    const ticket: Ticket = {
      ...rest,
      id: id ?? crypto.randomUUID(),
      number: `${prefix.value}-${number}`,
      tickets: Number(tickets),
      pax: Number(pax),
      price: Number(price),
      cost: Number(cost),
    }
    ticketsStore.saveTicket(ticket)

    if (id) {
      toast.success(`Ticket ${ticket.number} updated`)
      viewInReport(ticket)
      return true
    }
    // Office details rarely change between two entries, so they stay filled in.
    form.value = {
      ...form.value,
      number: '',
      destination: '',
      tickets: 1,
      pax: 1,
      price: '',
      cost: '',
    }
    isSubmitted.value = false
    await nextTick()
    savedTicket.value = ticket
    toast.success(`Ticket ${ticket.number} saved`)
    return true
  }

  const clearForm = () => {
    form.value = original ? toFormData(original) : createEmptyForm()
    isSubmitted.value = false
  }

  const fillExample = () => {
    const samples = createSampleTickets().filter(({ status }) => status === 'sale')
    const sample = samples[Math.floor(Math.random() * samples.length)]!
    form.value = {
      ...toFormData(sample),
      status: form.value.status,
      number: String(Math.floor(3e9 + Math.random() * 6e9)),
      issueDate: toIsoDate(new Date()),
      travelDate: toIsoDate(addDays(new Date(), 14)),
    }
  }

  // ── Watchers ──
  watch(
    form,
    () => {
      savedTicket.value = undefined
    },
    { deep: true },
  )

  return {
    original,
    form,
    prefix,
    errors,
    preview,
    savedTicket,
    submit,
    clearForm,
    fillExample,
    viewInReport,
  }
}

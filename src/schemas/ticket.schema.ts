import { AIRLINES, STATUS_BY_VALUE } from '@/constants/ticket.constants'
import type { Ticket, TicketFormData } from '@/types/models/ticket.model'

export type TicketErrors = Partial<Record<keyof TicketFormData, string>>

const REQUIRED = {
  airline: 'Choose an airline',
  issueDate: 'Enter the issue date',
  travelDate: 'Enter the travel date',
  source: 'Choose where the trip starts',
  destination: 'Choose where the trip ends',
  client: 'Choose a client',
  customerCategory: 'Choose a customer category',
  staff: 'Choose who sold the ticket',
  supplier: 'Choose a supplier',
  costCentre: 'Choose a cost centre',
  department: 'Choose a department',
} as const satisfies Partial<Record<keyof TicketFormData, string>>

const isWhole = (value: string | number) => Number.isInteger(Number(value)) && Number(value) >= 1

/** `number` in the form is the 10-digit serial only; the prefix comes from the airline. */
export const validateTicket = (
  form: TicketFormData,
  { existing, id }: { existing: Ticket[]; id?: string },
): TicketErrors => {
  const errors: TicketErrors = {}
  for (const [field, message] of Object.entries(REQUIRED) as [keyof typeof REQUIRED, string][])
    if (!form[field]) errors[field] = message

  if (!/^\d{10}$/.test(form.number)) errors.number = 'Enter the 10 digits after the airline prefix'
  else {
    const number = `${AIRLINES[form.airline]?.prefix}-${form.number}`
    const { isRefund } = STATUS_BY_VALUE[form.status]
    // A sale and its refund share a number; two sales or two refunds cannot.
    const isTaken = existing.some(
      (ticket) =>
        ticket.id !== id &&
        ticket.number === number &&
        STATUS_BY_VALUE[ticket.status].isRefund === isRefund,
    )
    if (isTaken) errors.number = `This ticket already has a ${isRefund ? 'refund' : 'sale'}`
  }

  if (form.source && form.source === form.destination)
    errors.destination = 'Destination must differ from the source'
  if (form.issueDate && form.travelDate && form.travelDate < form.issueDate)
    errors.travelDate = 'Travel date cannot be before the issue date'
  if (!isWhole(form.tickets)) errors.tickets = 'Enter 1 or more'
  if (!isWhole(form.pax)) errors.pax = 'Enter 1 or more'
  if (!(Number(form.price) > 0)) errors.price = 'Enter a price above 0'
  if (form.cost === '' || !(Number(form.cost) >= 0)) errors.cost = 'Enter the cost, or 0'
  return errors
}

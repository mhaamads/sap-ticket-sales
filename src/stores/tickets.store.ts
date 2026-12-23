import type { Ticket } from '@/types/models/ticket.model'
import { createSampleTickets } from '@/utils/sample-tickets'

export const useTicketsStore = defineStore('tickets', () => {
  const tickets = useLocalStorage<Ticket[]>('ticket-sales:tickets', () => createSampleTickets())

  const getTicket = (id: string) => tickets.value.find((ticket) => ticket.id === id)

  const saveTicket = (ticket: Ticket) => {
    const index = tickets.value.findIndex(({ id }) => id === ticket.id)
    if (index === -1) tickets.value.unshift(ticket)
    else tickets.value[index] = ticket
  }

  const deleteTicket = (id: string) => {
    tickets.value = tickets.value.filter((ticket) => ticket.id !== id)
  }

  const resetToSample = () => {
    tickets.value = createSampleTickets()
  }

  const clearTickets = () => {
    tickets.value = []
  }

  return { tickets, getTicket, saveTicket, deleteTicket, resetToSample, clearTickets }
})

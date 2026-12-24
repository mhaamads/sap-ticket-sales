import {
  Building2,
  ChartColumn,
  CreditCard,
  Handshake,
  LayoutDashboard,
  Luggage,
  Plane,
  ReceiptText,
  Settings,
  Undo2,
  UserCog,
  Users,
} from '@lucide/vue'

/** The sidebar. Only the Sales Report is designed; the other links open a placeholder page. */
export const NAV_SECTIONS = [
  {
    label: 'Main',
    links: [
      { name: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { name: 'report', label: 'Sales Report', icon: ChartColumn },
    ],
  },
  {
    label: 'Sales',
    links: [
      { name: 'flight-tickets', label: 'Flight Tickets', icon: Plane },
      { name: 'travel-packages', label: 'Travel Packages', icon: Luggage },
      { name: 'refunds', label: 'Refunds', icon: Undo2 },
      { name: 'customers', label: 'Customers', icon: Users },
    ],
  },
  {
    label: 'Finance',
    links: [
      { name: 'invoices', label: 'Invoices', icon: ReceiptText },
      { name: 'payments', label: 'Payments', icon: CreditCard },
      { name: 'suppliers', label: 'Suppliers', icon: Handshake },
    ],
  },
  {
    label: 'Management',
    links: [
      { name: 'branches', label: 'Branches', icon: Building2 },
      { name: 'users', label: 'Users', icon: UserCog },
      { name: 'settings', label: 'Settings', icon: Settings },
    ],
  },
]

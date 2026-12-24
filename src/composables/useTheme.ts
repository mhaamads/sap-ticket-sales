/** Dark by default, like the CRM; the choice is kept in this browser. */
export const useTheme = () => useDark({ storageKey: 'ticket-sales:theme', initialValue: 'dark' })

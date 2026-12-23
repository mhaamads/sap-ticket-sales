<template>
  <header class="relative isolate overflow-hidden bg-shell text-shell-foreground print:hidden">
    <GuillocheArt class="absolute inset-0 -z-10 size-full opacity-20" />
    <div class="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 sm:gap-8 lg:px-6">
      <RouterLink
        :to="{ name: ROUTE.REPORT.NAME }"
        class="hidden rounded-sm text-lg font-bold tracking-tight outline-offset-4 focus-visible:outline-2 focus-visible:outline-shell-foreground sm:block"
      >
        Ticket sales
      </RouterLink>
      <nav aria-label="Main" class="flex h-full items-stretch gap-1">
        <RouterLink
          v-for="link in LINKS"
          :key="link.name"
          :to="{ name: link.name }"
          class="relative flex items-center gap-2 px-3 text-sm font-medium text-shell-muted -outline-offset-4 transition-colors hover:text-shell-foreground focus-visible:outline-2 focus-visible:outline-shell-foreground"
          exact-active-class="text-shell-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-1 after:rounded-t-sm after:bg-shell-foreground"
        >
          <component :is="link.icon" class="size-4" aria-hidden="true" />
          {{ link.label }}
        </RouterLink>
      </nav>
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button
            type="button"
            variant="ghost"
            class="ms-auto text-shell-foreground hover:bg-shell-foreground/15 hover:text-shell-foreground aria-expanded:bg-shell-foreground/15 aria-expanded:text-shell-foreground"
          >
            <Database aria-hidden="true" />
            <span class="max-sm:sr-only">Sample data</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" class="w-64">
          <DropdownMenuLabel class="font-normal text-muted-foreground">
            {{ store.tickets.length }} records, saved only in this browser
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem @select="handleResetSelect">
            <RotateCcw /> Restore sample data
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" @select="handleClearSelect">
            <Trash2 /> Delete all records
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

    <AlertDialog v-model:open="isConfirmOpen">
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{{ confirm.title }}</AlertDialogTitle>
          <AlertDialogDescription>{{ confirm.text }}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep records</AlertDialogCancel>
          <AlertDialogAction @click="handleConfirmClick">{{ confirm.action }}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </header>
</template>

<script setup lang="ts">
import { ChartNoAxesColumn, Database, RotateCcw, TicketPlus, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
import GuillocheArt from '@/components/blocks/GuillocheArt.vue'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ROUTE } from '@/router/routes'

const LINKS = [
  { name: ROUTE.REPORT.NAME, label: 'Report', icon: ChartNoAxesColumn },
  { name: ROUTE.TICKET_CREATE.NAME, label: 'Add ticket', icon: TicketPlus },
]

const store = useTicketsStore()
const isConfirmOpen = ref(false)
const isClearing = ref(false)

const confirm = computed(() =>
  isClearing.value
    ? {
        title: 'Delete all records?',
        text: 'Every ticket in this browser is removed, including the ones you added.',
        action: 'Delete all',
      }
    : {
        title: 'Restore sample data?',
        text: 'The sample tickets come back. Tickets you added or edited are removed.',
        action: 'Restore sample',
      },
)

const handleResetSelect = () => {
  isClearing.value = false
  isConfirmOpen.value = true
}
const handleClearSelect = () => {
  isClearing.value = true
  isConfirmOpen.value = true
}
const handleConfirmClick = () => {
  if (isClearing.value) {
    store.clearTickets()
    toast.success('All records deleted')
    return
  }
  store.resetToSample()
  toast.success('Sample data restored')
}
</script>

<template>
  <div class="flex items-center gap-2 md:gap-5">
    <Button
      type="button"
      variant="ghost"
      size="icon"
      :class="BUTTON_CLASS"
      :aria-label="isDark ? 'Use light theme' : 'Use dark theme'"
      @click="handleThemeClick"
    >
      <component :is="isDark ? Sun : Moon" class="size-5" :stroke-width="1.5" />
    </Button>
    <span class="hidden h-6 w-px bg-border md:block" />
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          :class="BUTTON_CLASS"
          aria-label="Data settings"
        >
          <Settings class="size-5" :stroke-width="1.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-64">
        <DropdownMenuLabel class="font-normal text-muted-foreground">
          {{ countText }}, saved only in this browser
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          :disabled="!store.sales.length"
          @select="handleClearSelect"
        >
          Delete all records
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <AlertDialog v-model:open="isConfirmOpen">
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete all records?</AlertDialogTitle>
          <AlertDialogDescription
            >Every entry in this browser is removed. This cannot be undone.</AlertDialogDescription
          >
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep records</AlertDialogCancel>
          <AlertDialogAction @click="handleConfirmClick">Delete all</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>

<script setup lang="ts">
import { Moon, Settings, Sun } from '@lucide/vue'
import { toast } from 'vue-sonner'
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

const BUTTON_CLASS =
  'rounded-full max-md:hover:bg-white/10 max-md:hover:text-white max-md:aria-expanded:bg-white/10 max-md:aria-expanded:text-white md:size-9 md:border-border'

const isDark = useTheme()
const store = useSalesStore()
const isConfirmOpen = ref(false)

const countText = computed(() => {
  const { length } = store.sales
  return `${length} ${length === 1 ? 'record' : 'records'}`
})

const handleThemeClick = () => {
  isDark.value = !isDark.value
}
const handleClearSelect = () => {
  isConfirmOpen.value = true
}
const handleConfirmClick = () => {
  store.clearSales()
  toast.success('All records deleted')
}
</script>

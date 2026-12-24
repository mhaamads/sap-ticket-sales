<template>
  <Sheet>
    <SheetTrigger as-child>
      <Button type="button" variant="outline">
        <SlidersHorizontal /> Filtering
        <span
          v-if="store.chips.length"
          class="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs text-white"
        >
          {{ store.chips.length }}
        </span>
      </Button>
    </SheetTrigger>
    <SheetContent
      class="gap-0 bg-card data-[side=right]:w-full data-[side=right]:sm:max-w-150 sm:rounded-s-3xl"
    >
      <SheetHeader class="border-b px-5 py-5">
        <SheetTitle class="text-lg font-medium">Filtering</SheetTitle>
        <SheetDescription class="sr-only">The report updates as you change these.</SheetDescription>
      </SheetHeader>
      <div class="flex-1 overflow-y-auto p-5"><ReportFilterPanel /></div>
      <SheetFooter class="flex-row justify-between border-t px-5 py-4">
        <Button type="button" variant="outline" @click="handleClearClick">Clear all</Button>
        <SheetClose as-child>
          <Button type="button">Show results</Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'
import ReportFilterPanel from '@/components/pages/report/ReportFilterPanel.vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const store = useReportStore()

const handleClearClick = () => store.resetFilters()
</script>

<template>
  <div v-if="hasPages" class="flex justify-center text-sm print:hidden">
    <PaginationRoot
      v-model:page="page"
      :total="store.rows.length"
      :items-per-page="PAGE_SIZE"
      :sibling-count="1"
      show-edges
    >
      <PaginationList v-slot="{ items }" class="flex items-center gap-2">
        <PaginationPrev :class="BUTTON_CLASS" aria-label="Previous page">
          <ChevronLeft class="size-4 rtl:rotate-180" />
        </PaginationPrev>
        <template v-for="(item, index) in items">
          <PaginationListItem
            v-if="item.type === 'page'"
            :key="item.value"
            :value="item.value"
            :class="BUTTON_CLASS"
          >
            {{ item.value }}
          </PaginationListItem>
          <PaginationEllipsis v-else :key="`gap-${index}`">…</PaginationEllipsis>
        </template>
        <PaginationNext :class="BUTTON_CLASS" aria-label="Next page">
          <ChevronRight class="size-4 rtl:rotate-180" />
        </PaginationNext>
      </PaginationList>
    </PaginationRoot>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import {
  PaginationEllipsis,
  PaginationList,
  PaginationListItem,
  PaginationNext,
  PaginationPrev,
  PaginationRoot,
} from 'reka-ui'
import { PAGE_SIZE } from '@/constants/filter.constants'

const BUTTON_CLASS =
  'grid size-8 place-items-center rounded-lg bg-accent text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50 data-[selected=true]:bg-brand data-[selected=true]:text-white'

const store = useReportStore()

const page = computed({
  get: () => store.currentPage,
  set: (value) => {
    store.page = value
  },
})
const hasPages = computed(() => store.rows.length > PAGE_SIZE)
</script>

<template>
  <header class="flex h-16 items-center gap-2 bg-navy px-4 text-white">
    <img :src="logo" alt="Moonline" class="me-auto w-28" />
    <HeaderActions />
    <Sheet v-model:open="isOpen">
      <SheetTrigger as-child>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          class="hover:bg-white/10 hover:text-white"
        >
          <Menu class="size-5.5" />
          <span class="sr-only">Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        class="bg-navy p-5 text-white [&_[data-slot=sheet-close]]:hover:bg-white/10 [&_[data-slot=sheet-close]]:hover:text-white"
      >
        <SheetTitle class="sr-only">Menu</SheetTitle>
        <SheetDescription class="sr-only">Pages in this app</SheetDescription>
        <img :src="logo" alt="" class="mb-4 w-24" />
        <SidebarNav @click="handleMenuDone" />
        <AddSalesButton class="mt-auto" @click="handleMenuDone" />
      </SheetContent>
    </Sheet>
  </header>
</template>

<script setup lang="ts">
import { Menu } from '@lucide/vue'
import logo from '@/assets/images/logo-white.svg'
import HeaderActions from '@/components/layout/HeaderActions.vue'
import AddSalesButton from '@/components/layout/AddSalesButton.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const isOpen = ref(false)

const handleMenuDone = () => {
  isOpen.value = false
}
</script>

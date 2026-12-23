<template>
  <svg viewBox="0 0 140 88" fill="none" stroke="currentColor" :class="INK_CLASS[ink]">
    <g stroke-width="3">
      <path :d="SHAPE_PATH[shape]" />
      <path
        :d="SHAPE_PATH[shape]"
        stroke-width="1.5"
        transform="translate(70 44) scale(0.89 0.84) translate(-70 -44)"
      />
    </g>
    <g fill="currentColor" stroke="none" text-anchor="middle">
      <text v-if="top" x="70" y="27" class="text-[10px] font-bold">{{ top }}</text>
      <text x="70" :y="mainY" :class="mainClass">{{ main }}</text>
      <text v-if="bottom" x="70" y="70" class="text-[10px] font-semibold">{{ bottom }}</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import type { Ink, StampShape } from '@/constants/ticket.constants'

const {
  main,
  shape = 'rect',
  ink = 'green',
  top = '',
  bottom = '',
} = defineProps<{
  main: string
  shape?: StampShape
  ink?: Ink | 'sale' | 'refund'
  top?: string
  bottom?: string
}>()

const SHAPE_PATH: Record<StampShape, string> = {
  rect: 'M8 6H132V82H8Z',
  oval: 'M70 4C108 4 137 21 137 44S108 84 70 84 3 67 3 44 32 4 70 4Z',
  hex: 'M26 5H114L137 44 114 83H26L3 44Z',
  octagon: 'M24 5H116L135 24V64L116 83H24L5 64V24Z',
  pill: 'M42 6H98A38 38 0 0 1 98 82H42A38 38 0 0 1 42 6Z',
}
const INK_CLASS = {
  green: 'text-ink-green',
  blue: 'text-ink-blue',
  teal: 'text-ink-teal',
  plum: 'text-ink-plum',
  sale: 'text-sale',
  refund: 'text-refund',
}

const hasCaption = computed(() => !!top || !!bottom)
const mainY = computed(() => (hasCaption.value ? 54 : 57))
const mainClass = computed(() =>
  hasCaption.value ? 'text-[27px] font-extrabold tabular-nums' : 'text-[36px] font-extrabold',
)
</script>

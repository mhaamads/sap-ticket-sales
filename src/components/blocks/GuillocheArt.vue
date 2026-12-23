<template>
  <svg
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
    fill="none"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path v-for="path in PATHS" :key="path" :d="path" vector-effect="non-scaling-stroke" />
  </svg>
</template>

<script setup lang="ts">
// Security-print line work: phase-shifted waves under one slow envelope.
const PATHS = Array.from({ length: 18 }, (_, line) => {
  const points = Array.from({ length: 201 }, (_, step) => {
    const x = step * 6
    const envelope = 18 + 34 * Math.abs(Math.sin((x / 1200) * Math.PI * 3))
    const y = 60 + envelope * Math.sin((x / 1200) * Math.PI * 10 + (line * Math.PI) / 9)
    return `${x} ${y.toFixed(1)}`
  })
  return `M${points.join('L')}`
})
</script>

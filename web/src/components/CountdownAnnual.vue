<!--
Component: CountdownAnnual

A self-contained annual countdown timer to the next Jan 1 at 00:00:00 (local time).

Usage:
  <script setup>
  import CountdownAnnual from '@/components/CountdownAnnual.vue'
  </script>

  <template>
    <CountdownAnnual />
  </template>
-->
<template>
  <div class="annual-countdown" role="timer" aria-live="polite">
    <div class="countdown-label">距离新年</div>
    <div class="countdown-text">{{ display }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { startAnnualCountdown, formatParts } from '../utils/annualCountdown'

const display = ref('0:00:00:00')
let controller = null

onMounted(() => {
  controller = startAnnualCountdown((parts) => {
    display.value = formatParts(parts)
  })
})

onBeforeUnmount(() => {
  if (controller && typeof controller.stop === 'function') {
    controller.stop()
  }
})
</script>

<style scoped>
.annual-countdown {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  margin-bottom: 0.5rem;
}

.countdown-label {
  font-size: 0.9rem;
  opacity: 0.9;
  margin-bottom: 0.1rem;
}

.countdown-text {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  font-weight: 700;
  letter-spacing: 0.04em;
  /* Responsive size: between 1.25rem and 2rem depending on viewport */
  font-size: clamp(1.25rem, 4.5vw, 2rem);
  background: rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  padding: 0.25rem 0.5rem;
  backdrop-filter: blur(6px);
}

@media (max-width: 768px) {
  .countdown-label {
    font-size: 0.8rem;
  }
  .countdown-text {
    font-size: clamp(1rem, 6vw, 1.5rem);
  }
}
</style>

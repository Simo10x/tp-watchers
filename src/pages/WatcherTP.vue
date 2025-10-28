<template>
  <div class="tp-watcher">
    <h2>TP 1 — Watcher</h2>

    <p>Valeur : <strong>{{ count }}</strong></p>
    <div class="controls">
      <button @click="increment">Incrémenter</button>
      <button @click="decrement">Décrémenter</button>
      <button @click="reset">Remettre à 0</button>
    </div>

    <p class="info">Si la valeur atteint <strong>7</strong>, elle sera remise automatiquement à 0</p>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const count = ref(0)

function increment() {
  count.value++
}

function decrement() {
  count.value--
}

function reset() {
  count.value = 0
}

watch(count, (newVal, oldVal) => {
  if (newVal == 7) {
    count.value = 0
  }
})
</script>


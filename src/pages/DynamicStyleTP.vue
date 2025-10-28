<template>
  <div class="tp-dynamic">
    <h2>TP 2 — Dynamic Styling</h2>

    <div class="cards">
      <div
        class="card"
        :class="{ active: activeCard == 1 }"
        @click="toggleCard(1)"
      >
        Carte 1
      </div>

      <div
        class="card"
        :class="{ active: activeCard == 2 }"
        @click="toggleCard(2)"
      >
        Carte 2
      </div>
    </div>

    <hr />

    <div class="cards">
      <div
        class="card"
        @click="toggleColor(1)"
        :style="getStyle(1)"
      >
        Carte 3
      </div>
      <div
        class="card"
        @click="toggleColor(2)"
        :style="getStyle(2)"
      >
        Carte 4
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeCard = ref(null)
function toggleCard(n) {
  activeCard.value = activeCard.value == n ? null : n
}

const cardColors = ref({ 1: null, 2: null })
function toggleColor(n) {
  cardColors.value[n] = cardColors.value[n] ? null : (n == 1 ? 'lightgreen' : 'lightblue')
}
function getStyle(n) {
  return { backgroundColor: cardColors.value[n] }
}
</script>

<style scoped>
.tp-dynamic {
  font-family: system-ui;
  max-width: 600px;
  margin: auto;
}
.cards {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}
.card {
  padding: 30px;
  width: 120px;
  border: 1px solid #ccc;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s ease;
}
.card.active {
  border-color: #007bff;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transform: scale(1.05);
}
</style>

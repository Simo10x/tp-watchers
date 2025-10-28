<template>
  <div class="tp-eval-style">
    <h2>TP / Évaluation — Style Dynamique</h2>

    <div class="inputs">
      <label>
        1 : Tape "helllo" ou "world" :
        <input v-model="textInput" placeholder="helllo ou world" />
      </label>

      <label>
        2 : Choisis une couleur de fond :
        <input v-model="bgColor" placeholder="ex: red, #00ff00" />
      </label>
    </div>

    <button @click="toggleVisible">
      {{ isVisible ? 'Masquer' : 'Afficher' }} le H2
    </button>

    <h2
      v-show="isVisible"
      :class="appliedClass"
      :style="{ backgroundColor: bgColor || 'transparent' }"
    >
      Titre Dynamique 🎨
    </h2>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const textInput = ref('')
const bgColor = ref('')
const isVisible = ref(true)

watch(textInput, (newVal) => {
  console.log('Texte saisi :', newVal)
})

const appliedClass = computed(() => {
  if (textInput.value == 'helllo') return 'maClasseHello'
  if (textInput.value == 'world') return 'maClasseWorld'
  return ''
})

function toggleVisible() {
  isVisible.value = !isVisible.value
}
</script>

<style scoped>
.tp-eval-style {
  font-family: system-ui;
  max-width: 600px;
  margin: auto;
  padding: 20px;
}

.inputs {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  margin-left: 8px;
  padding: 5px 8px;
}

button {
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 15px;
}

.maClasseHello {
  color: white;
  background-color: #333;
  padding: 10px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.maClasseWorld {
  color: #222;
  background-color: #a7d2ff;
  padding: 10px;
  border: 2px dashed #007bff;
  border-radius: 6px;
  transition: all 0.2s ease;
}
</style>

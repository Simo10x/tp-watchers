<template>
  <div class="tp-films-delete">
    <h2>TP 5 — Liste de Films avec suppression</h2>

    <div class="add-section">
      <input
        v-model="nouveauFilm"
        placeholder="Nom du film"
        @keyup.enter="addFilm"
      />
      <button @click="addFilm">Ajouter</button>
    </div>

    <div v-if="mesFilms.length > 0">
      <h3> Mes films :</h3>

      <transition-group name="list" tag="ul">
        <li
          v-for="(film, index) in mesFilms"
          :key="film"
          @click="removeFilm(index)"
          title="Clique pour supprimer ce film"
        >
          {{ film }}
        </li>
      </transition-group>
    </div>

    <div v-else>
      <p>Aucun film ajouté pour le moment</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const nouveauFilm = ref('')
const mesFilms = ref([])

function addFilm() {
  const titre = nouveauFilm.value.trim()
  if (titre && !mesFilms.value.includes(titre)) {
    mesFilms.value.push(titre)
    nouveauFilm.value = ''
  }
}

function removeFilm(index) {
  if (confirm(`Supprimer "${mesFilms.value[index]}" ?`)) {
    mesFilms.value.splice(index, 1)
  }
}
</script>

<style scoped>
.tp-films-delete {
  font-family: system-ui;
  max-width: 500px;
  margin: auto;
  padding: 20px;
}

.add-section {
  display: flex;
  gap: 8px;
  margin-bottom: 15px;
}

input {
  flex: 1;
  padding: 6px 8px;
}

button {
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 8px 10px;
  border-bottom: 1px solid #ddd;
  cursor: pointer;
  transition: background 0.2s ease;
}

li:hover {
  background-color: #f5f5f5;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

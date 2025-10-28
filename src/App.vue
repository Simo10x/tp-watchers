<template>
  <div id="app">
    <nav class="navbar">
      <RouterLink to="/" class="link">TP 1 — Watchers</RouterLink>
      <RouterLink to="/dynamic-style" class="link">TP 2 — Dynamic Style</RouterLink>
      <RouterLink to="/style-eval" class="link">TP 3 — Éval Style</RouterLink>
      <RouterLink to="/films" class="link">TP 4 — Liste de Films</RouterLink>
      <RouterLink to="/films-delete" class="link">TP 5 — Films Supprimables</RouterLink>
    </nav>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped>
.navbar {
  display: flex;
  gap: 20px;
  background: #2c3e50;
  padding: 15px;
}
.link {
  color: white;
  text-decoration: none;
  font-weight: 500;
}
.link.router-link-active {
  text-decoration: underline;
}
.content {
  padding: 20px;
}
</style>

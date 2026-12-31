<template>
  <div class="grid">
    <div v-for="domaine in competences" :key="domaine.titre" class="domaine">
      <h3>{{ domaine.titre }}</h3>
      <div v-for="(label, niveau) in niveauxCompetences" :key="niveau" class="niveau" :class="niveau">
        <template v-if="domaine[niveau].length">
          <div class="label">{{ label }}</div>
          <ul>
            <li v-for="item in domaine[niveau]" :key="item.nom">
              <RouterLink v-if="item.slug" :to="'/projects/' + item.slug" :title="'Voir un projet : ' + nomProjet(item.slug)">{{ item.nom }}</RouterLink>
              <span v-else>{{ item.nom }}</span>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { competences, niveauxCompetences } from '@/data/competences'
import { projects } from '@/data/projects'

function nomProjet(slug) { return projects.find(project => project.slug === slug)?.name }
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.25rem;
}

.domaine {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.1rem 1.25rem;
}

h3 {
  color: var(--font-main);
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

.label {
  color: var(--font-main2);
  font-size: 0.75rem;
  margin-bottom: 0.4rem;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

li > * {
  display: inline-block;
  font-size: 0.8rem;
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 2px 8px;
  text-decoration: none;
}

.projet li > * { color: var(--font-sub); }
.projet li > a:hover { border-color: var(--font-sub); }
.cours li > * { color: var(--font-sub2); }
</style>

<template>
  <div class="about">
    <div class="head">
      <div class="sub">À PROPOS</div>
      <h1>{{ profil.nom }}</h1>
      <p class="lead">{{ profil.titre }}</p>
      <div class="actions">
        <a v-if="cv" :href="cv" class="button" :download="`CV - ${profil.nom}.pdf`">Télécharger mon CV</a>
        <RouterLink to="/export" class="button">Exporter le portfolio en PDF</RouterLink>
      </div>
    </div>

    <section v-if="profil.presentation">
      <h2>Présentation</h2>
      <div class="text" v-html="marked(profil.presentation)"></div>
    </section>

    <section>
      <h2>En bref</h2>
      <dl class="facts">
        <div v-for="info in infosProfil" :key="info.label">
          <dt>{{ info.label }}</dt>
          <dd>{{ info.valeur }}</dd>
        </div>
      </dl>
    </section>

    <section>
      <div class="section-head">
        <h2>Compétences</h2>
        <!-- l'arbre serait illisible sur un petit écran : la liste y est seule -->
        <div class="vues">
          <button :aria-pressed="vue === 'arbre'" @click="vue = 'arbre'">Arbre</button>
          <button :aria-pressed="vue === 'liste'" @click="vue = 'liste'">Liste</button>
        </div>
      </div>
      <div v-if="vue === 'arbre'" class="vue-arbre"><ArbreCompetences /></div>
      <Competences :class="{ 'petit-ecran': vue === 'arbre' }" />
    </section>

    <section v-for="bloc in parcoursProfil" :key="bloc.titre">
      <h2>{{ bloc.titre }}</h2>
      <div v-for="ligne in bloc.lignes" :key="ligne.titre + ligne.periode" class="step">
        <div class="step-title">{{ ligne.titre }}</div>
        <div class="step-meta">{{ [ligne.lieu, ligne.periode].filter(Boolean).join(' · ') }}</div>
        <p v-if="ligne.description">{{ ligne.description }}</p>
      </div>
    </section>

    <section v-if="contactsProfil.length">
      <h2>Contact</h2>
      <dl class="facts">
        <div v-for="contact in contactsProfil" :key="contact.label">
          <dt>{{ contact.label }}</dt>
          <dd><a :href="contact.url">{{ contact.texte }}</a></dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { marked } from 'marked'
import Competences from '@/components/Competences.vue'
import ArbreCompetences from '@/components/ArbreCompetences.vue'
import { profil, cv, infosProfil, contactsProfil, parcoursProfil } from '@/data/profil'

const vue = ref('arbre')
</script>

<style scoped>
.about {
  font-size: small;
  padding: 75px 150px 100px 150px;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.head {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sub,
h2 {
  color: var(--font-sub);
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.03em;
  margin: 0;
}

h1 {
  font-size: xx-large;
  font-weight: 500;
  color: var(--font-main);
  margin: 0;
}

.lead,
.text,
.step p {
  color: var(--font-sub2);
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
}

.text :deep(p) {
  margin: 0 0 1rem 0;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.button {
  color: var(--font-sub);
  border: 1px solid var(--font-sub);
  border-radius: 6px;
  padding: 8px 14px;
  font-size: 0.9rem;
  text-decoration: none;
}

.button:hover {
  background: var(--border);
}

section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vues {
  display: flex;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 3px;
}

.vues button {
  font: inherit;
  font-size: 0.8rem;
  color: var(--font-main2);
  background: none;
  border: none;
  border-radius: 5px;
  padding: 5px 12px;
  cursor: pointer;
}

.vues button[aria-pressed="true"] {
  background: var(--border);
  color: var(--font-sub);
}

@media (min-width: 1101px) {
  .petit-ecran { display: none; }
}

@media (max-width: 1100px) {
  .vues,
  .vue-arbre { display: none; }
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.25rem 2rem;
  margin: 0;
}

dt,
.step-meta {
  color: var(--font-main2);
  font-size: 0.8rem;
  margin-bottom: 0.25rem;
}

dd,
.step-title {
  color: var(--font-main);
  font-size: 0.95rem;
  margin: 0;
  overflow-wrap: anywhere;
}

dd a {
  color: var(--font-main);
  text-decoration: none;
  border-bottom: 1px solid var(--border);
}

dd a:hover {
  color: var(--font-sub);
}

@media (max-width: 1024px) {
  .about {
    padding: 60px 60px 80px 60px;
  }
}

@media (max-width: 768px) {
  .about {
    padding: 40px 24px 60px 24px;
  }

  h1 {
    font-size: x-large;
  }
}

@media (max-width: 480px) {
  .about {
    padding: 32px 16px 48px 16px;
  }
}
</style>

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
      <h2>Compétences</h2>
      <Competences />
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
import { RouterLink } from 'vue-router'
import { marked } from 'marked'
import Competences from '@/components/Competences.vue'
import { profil, cv, infosProfil, contactsProfil, parcoursProfil } from '@/data/profil'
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

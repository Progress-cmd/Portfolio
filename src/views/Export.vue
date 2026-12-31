<template>
  <div class="export">
    <div class="toolbar">
      <p>Tout le portfolio sur une seule page. Dans la fenêtre d'impression, choisir « Enregistrer au format PDF ».</p>
      <button :disabled="!ready" @click="print">{{ ready ? 'Enregistrer en PDF' : 'Chargement des images…' }}</button>
    </div>

    <header class="cover">
      <h1>{{ profil.nom }}</h1>
      <p class="lead">{{ profil.titre }}</p>
      <div v-if="profil.presentation" class="text" v-html="marked(profil.presentation)"></div>
      <dl class="facts">
        <div v-for="info in infosProfil" :key="info.label"><dt>{{ info.label }}</dt><dd>{{ info.valeur }}</dd></div>
        <div v-for="contact in contactsProfil" :key="contact.label"><dt>{{ contact.label }}</dt><dd><a :href="contact.url">{{ contact.texte }}</a></dd></div>
      </dl>
      <template v-for="bloc in parcoursProfil" :key="bloc.titre">
        <h3>{{ bloc.titre }}</h3>
        <p v-for="ligne in bloc.lignes" :key="ligne.titre + ligne.periode" class="step">
          <b>{{ ligne.titre }}</b>
          <template v-if="ligne.lieu || ligne.periode"> · {{ [ligne.lieu, ligne.periode].filter(Boolean).join(' · ') }}</template>
          <template v-if="ligne.description"><br>{{ ligne.description }}</template>
        </p>
      </template>
      <h3>Compétences</h3>
      <p v-for="domaine in competences" :key="domaine.titre" class="step">
        <b>{{ domaine.titre }}</b>
        <template v-for="(label, niveau) in niveauxCompetences" :key="niveau">
          <template v-if="domaine[niveau].length"><br>{{ label }} : {{ domaine[niveau].map(item => item.nom).join(', ') }}</template>
        </template>
      </p>
      <h3>La part de l'IA</h3>
      <p v-for="niveau in niveauxIa" :key="niveau.label" class="step"><b>{{ niveau.label }}</b> : {{ niveau.description }}</p>
    </header>

    <article v-for="project in detailed" :key="project.slug">
      <h2>{{ project.name }}</h2>
      <p class="lead">{{ project.description }}</p>
      <p class="meta">{{ [project.state, etiquetteIa(project), project.projectType, project.periodLabel].filter(Boolean).join(' · ') }}</p>
      <p class="meta">{{ [...(project.languages || []), ...(project.tools || [])].join(', ') }}</p>
      <p v-if="project.role" class="meta">Rôle : {{ project.role }}</p>
      <p v-if="project.sourceUrl" class="meta">Code source : <a :href="project.sourceUrl">{{ project.sourceUrl }}</a></p>
      <div v-if="project.screenshots?.length" class="shots">
        <img v-for="src in project.capturesExport || project.screenshots.slice(0, 2)" :key="src" :src="src" alt="">
      </div>
      <template v-if="project.maPart">
        <h3>Ma part et celle de l'IA</h3>
        <p class="text">{{ project.maPart }}</p>
      </template>
      <template v-for="section in sectionsProjet(project)" :key="section.title">
        <h3>{{ section.title }}</h3>
        <div class="text" v-html="marked(section.text)"></div>
      </template>
    </article>

    <article v-if="others.length">
      <h2>Autres projets</h2>
      <p v-for="project in others" :key="project.slug" class="step">
        <b>{{ project.name }}</b> · {{ [project.state, etiquetteIa(project), project.periodLabel].filter(Boolean).join(' · ') }}<br>{{ project.description }}
      </p>
    </article>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { marked } from 'marked'
import { projects } from '@/data/projects'
import { niveauxIa, etiquetteIa } from '@/data/ia'
import { competences, niveauxCompetences } from '@/data/competences'
import { sectionsProjet } from '@/data/sections'
import { profil, infosProfil, contactsProfil, parcoursProfil } from '@/data/profil'

const detailed = projects.filter(project => project.contexte)
const others = projects.filter(project => !project.contexte)

// Imprimer avant la fin du chargement laisserait des images vides.
const ready = ref(false)
const previousTitle = document.title

onMounted(async () => {
  document.title = `Portfolio - ${profil.nom}` // nom proposé pour le fichier PDF
  await Promise.all([...document.querySelectorAll('.shots img')].map(img => img.decode().catch(() => {})))
  ready.value = true
})
onUnmounted(() => { document.title = previousTitle })

function print() { window.print() }
</script>

<style scoped>
.export {
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 24px 80px 24px;
  color: var(--font-sub2);
  font-size: 0.85rem;
  line-height: 1.55;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.toolbar button {
  flex-shrink: 0;
  font: inherit;
  color: var(--font-sub);
  background: none;
  border: 1px solid var(--font-sub);
  border-radius: 6px;
  padding: 8px 14px;
  cursor: pointer;
}

.toolbar button:disabled {
  opacity: 0.5;
  cursor: default;
}

p {
  margin: 0;
}

h1,
h2 {
  color: var(--font-main);
  font-weight: 500;
  margin: 0 0 0.5rem 0;
}

h1 { font-size: 2rem; }
h2 { font-size: 1.5rem; }

h3 {
  color: var(--font-sub);
  font-size: 0.8rem;
  text-transform: uppercase;
  margin: 1.25rem 0 0.4rem 0;
}

b,
.text :deep(strong) {
  color: var(--font-main);
}

a {
  color: var(--font-sub);
  overflow-wrap: anywhere;
}

.lead {
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

.meta,
dt {
  color: var(--font-main2);
  font-size: 0.8rem;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.75rem 1.5rem;
  margin: 1rem 0 0 0;
}

dd {
  margin: 0;
  color: var(--font-main);
}

.step {
  margin-bottom: 0.6rem;
}

article {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

.shots {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin-top: 1rem;
}

.shots img {
  width: 100%;
  height: 220px;
  object-fit: contain;
  object-position: left top;
}

.text :deep(p) { margin: 0 0 0.6rem 0; }
.text :deep(ul) { margin: 0 0 0.6rem 0; padding-left: 1.2rem; }

@media (max-width: 600px) {
  .toolbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .shots { grid-template-columns: 1fr; }
  .shots img { height: auto; }
}

@media print {
  .export {
    max-width: none;
    padding: 0;
    font-size: 8.5pt;
    line-height: 1.42;
  }

  .toolbar { display: none; }

  article {
    break-before: page;
    margin: 0;
    padding: 0;
    border: none;
  }

  h3 { margin: 0.8rem 0 0.25rem 0; }
  .text :deep(p), .text :deep(ul) { margin-bottom: 0.4rem; }
  h2, h3 { break-after: avoid; }
  .shots, .step, .text :deep(li) { break-inside: avoid; }
  .shots { grid-template-columns: 1fr 1fr; }
  .shots img { height: 46mm; }
}
</style>

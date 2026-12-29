<template>
  <div id="body">
    <div class="body-head">
      <!-- Colonne gauche : texte -->
      <div class="body-head-left">
        <div id="sub">PORTFOLIO DE PROJETS</div>
        <div id="title">{{ counted.length }} projets, du papier à la mise en production</div>
        <div id="description">Étudiant en BTS SIO SLAM à Nantes, je recherche une alternance en développement back-end. J'ai conçu Orisio, un portail logistique multi-clients actuellement en test, et mené des projets scolaires et personnels. Voici ce que j'ai codé, avec pour chacun ma part de travail et celle de l'IA.</div>
        <div class="contacts">
          <RouterLink class="contact" to="/a-propos">À propos et contact</RouterLink>
          <a class="contact" href="https://github.com/Progress-cmd">Mon GitHub</a>
        </div>
      </div>


      <!-- Colonne droite : statistiques -->
      <div class="body-head-right">
        <StatBlock v-for="(stat, index) in stats" :key="index" :number="stat.number" :label="stat.label"></StatBlock>
      </div>
    </div>
    <div class="body-body">
      <ProjectCard v-for="(project, index) in featuredProjects" :key="index" :name="project.name" :description="project.description" :tags="project.tags" :state="project.state" :ia="etiquetteIa(project)" :sourceUrl="project.sourceUrl" :demoUrl="project.demoUrl" :slug="project.slug"></ProjectCard>
    </div>
    <RouterLink to="/projects" class="all-projects-link">Voir tous les projets →</RouterLink>
  </div>
</template>

<script setup>
import StatBlock from '@/components/StatBlock.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { RouterLink } from 'vue-router'
import { projects } from '../data/projects.js'
import { etiquetteIa } from '../data/ia.js'

const featuredProjects = projects.slice(0, 5)

// Calculés depuis la liste, pour rester justes à chaque ajout.
// Ce site n'est pas compté parmi les projets.
const counted = projects.filter(p => p.slug !== 'portfolio')
const count = (test) => counted.filter(test).length
const stats = [
  { number: count(p => !['Archivé', 'Terminé'].includes(p.state)), label: 'en cours (actifs ou en développement)' },
  { number: count(p => p.ia === 'main'), label: 'codés main' },
  { number: count(p => p.projectType !== 'Projet personnel'), label: 'scolaires ou professionnels' }
]
</script>

<style scoped>
#body {
  font-size: small;
  padding: 75px 150px 0 150px;
}

.body-head {
  display: grid;
  grid-template-columns: 2fr 1fr;
  /* Colonne gauche plus grande */
  gap: 4rem;
  padding-bottom: 30px;
  border-bottom: 1px solid var(--border);
}

.body-head-left {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

#sub {
  color: var(--font-sub);
  text-transform: uppercase;
  font-size: 0.9rem;
}

#title {
  font-size: xx-large;
  color: var(--font-main);
  font-weight: 500;
}

#description {
  color: var(--font-sub2);
  line-height: 1.6;
  font-size: 0.95rem;
}

.contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
}

.contact {
  color: var(--font-sub);
  font-size: 0.9rem;
  text-decoration: none;
  border-bottom: 1px solid var(--border);
  padding-bottom: 2px;
}

.contact:hover {
  border-bottom-color: var(--font-sub);
}

.body-head-right {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: flex-end;
}

.body-body {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 40px 0 30px 0;
}

.all-projects-link {
  display: inline-block;
  margin-bottom: 60px;
  color: var(--font-sub);
  text-decoration: none;
  font-size: 0.9rem;
  border-bottom: 1px solid var(--border);
  padding-bottom: 2px;
}

.all-projects-link:hover {
  border-bottom-color: var(--font-sub);
}

@media (max-width: 1024px) {
  #body {
    padding: 60px 60px 0 60px;
  }

  .body-head {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .body-head-right {
    justify-content: flex-start;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }
}

@media (max-width: 768px) {
  #body {
    padding: 40px 24px 0 24px;
  }

  #title {
    font-size: x-large;
  }

  .body-body {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 32px 0 24px 0;
  }
}

@media (max-width: 480px) {
  #body {
    padding: 32px 16px 0 16px;
  }

  .body-head-right {
    flex-direction: column;
    gap: 0.75rem;
  }
}
</style>
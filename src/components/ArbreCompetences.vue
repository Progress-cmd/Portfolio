<template>
  <svg class="arbre" :class="{ focus: actif !== null }" :viewBox="`0 0 ${LARGEUR} ${HAUTEUR}`" role="group" aria-label="Arbre des compétences">
    <path v-for="d in domaines" :key="d.titre" :d="d.tronc" class="tronc" :class="{ actif: actif === d.titre }" />

    <g
      v-for="(d, i) in domaines"
      :key="d.titre"
      class="domaine"
      :class="{ actif: actif === d.titre }"
      :style="{ '--delai': -i * 1.3 + 's' }"
      @mouseenter="actif = d.titre"
      @mouseleave="actif = null"
      @focusin="actif = d.titre"
      @focusout="actif = null"
    >
      <!-- zone invisible : le survol tient aussi entre les branches -->
      <rect v-bind="d.zone" fill="transparent" />
      <path v-for="s in d.feuilles" :key="s.nom" :d="s.branche" class="branche" :class="s.niveau" />
      <circle :cx="d.x" :cy="d.y" r="9" class="noeud" />
      <text class="titre" text-anchor="middle">
        <tspan v-for="(ligne, l) in d.lignes" :key="l" :x="d.x" :y="d.y - 20 - (d.lignes.length - 1 - l) * 16">{{ ligne }}</tspan>
      </text>

      <component
        :is="s.slug ? RouterLink : 'g'"
        v-for="s in d.feuilles"
        :key="s.nom"
        v-bind="s.slug ? { to: '/projects/' + s.slug } : {}"
        class="feuille"
        :class="s.niveau"
      >
        <title>{{ niveauxCompetences[s.niveau] }}</title>
        <circle :cx="s.x" :cy="s.y" r="5" />
        <text :x="s.x + d.sens * 13" :y="s.y + 4" :text-anchor="d.sens > 0 ? 'start' : 'end'">{{ s.nom }}</text>
      </component>
    </g>

    <g class="centre">
      <rect :x="CX - 78" :y="CY - 21" width="156" height="42" rx="21" />
      <text :x="CX" :y="CY + 5" text-anchor="middle">{{ profil.nom }}</text>
    </g>
  </svg>

  <div class="legende">
    <span v-for="(label, niveau) in niveauxCompetences" :key="niveau" :class="niveau"><i></i>{{ label }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { competences, niveauxCompetences } from '@/data/competences'
import { profil } from '@/data/profil'

const LARGEUR = 1200
const HAUTEUR = 780
const CX = LARGEUR / 2
const CY = HAUTEUR / 2
const LIGNE = 26 // hauteur d'une compétence

const actif = ref(null)

// Les quatre premiers domaines (développement) à droite, les suivants (infrastructure) à gauche.
const domaines = [...placer(competences.slice(0, 4), 1), ...placer(competences.slice(4), -1)]

function placer(liste, sens) {
  const taille = d => (d.projet.length + d.cours.length) * LIGNE
  const libre = HAUTEUR - liste.reduce((total, d) => total + taille(d), 0)
  const ecart = libre / (liste.length + 1)
  let haut = ecart

  return liste.map(d => {
    const h = taille(d)
    const y = haut + h / 2
    // les domaines du haut et du bas se rapprochent du centre, pour dessiner un arrondi
    const x = CX + sens * (185 - 45 * Math.abs(y - CY) / CY)
    const noms = [...d.projet.map(s => ({ ...s, niveau: 'projet' })), ...d.cours.map(s => ({ ...s, niveau: 'cours' }))]
    const feuilles = noms.map((s, i) => {
      const t = noms.length > 1 ? (i / (noms.length - 1)) * 2 - 1 : 0 // de -1 (haut) à 1 (bas)
      const fx = x + sens * (128 - 34 * t * t)
      const fy = haut + (i + 0.5) * LIGNE
      const mx = x + sens * 55
      return { ...s, x: fx, y: fy, branche: `M${x},${y} C${mx},${y} ${mx},${fy} ${fx},${fy}` }
    })
    const tx = CX + sens * 100
    const resultat = {
      titre: d.titre,
      lignes: d.titre.split(/ (?=et )/),
      sens, x, y, feuilles,
      tronc: `M${CX},${CY} C${tx},${CY} ${CX + sens * 60},${y} ${x},${y}`,
      zone: { x: sens > 0 ? x - 10 : 0, y: haut, width: sens > 0 ? LARGEUR - x + 10 : x + 10, height: h }
    }
    haut += h + ecart
    return resultat
  })
}
</script>

<style scoped>
.arbre {
  width: 100%;
  height: auto;
  overflow: visible;
  font-family: inherit;
}

.tronc,
.branche {
  fill: none;
  stroke: var(--font-main2);
  transition: opacity 0.25s ease, stroke 0.25s ease;
}

.tronc { stroke-width: 2; opacity: 0.6; }
.branche { opacity: 0.55; }
.branche.cours { stroke-dasharray: 3 4; }

.domaine {
  animation: flotter 7s ease-in-out infinite;
  animation-delay: var(--delai);
  transition: opacity 0.25s ease;
}

@keyframes flotter {
  0%, 100% { transform: translateY(-3px); }
  50% { transform: translateY(3px); }
}

.noeud {
  fill: var(--background);
  stroke: var(--font-sub);
  stroke-width: 2.5;
}

.titre {
  fill: var(--font-main);
  font-size: 13px;
  font-weight: 700;
  /* liseré de la couleur du fond : les branches ne barrent pas le titre */
  paint-order: stroke;
  stroke: var(--background);
  stroke-width: 6px;
  stroke-linejoin: round;
}

.feuille { text-decoration: none; }
.feuille text { font-size: 12.5px; fill: var(--font-main); }
.feuille.cours text { fill: var(--font-sub2); }
.feuille circle { stroke: var(--font-sub); stroke-width: 1.5; }
.feuille.projet circle { fill: var(--font-sub); }
.feuille.cours circle { fill: var(--background); stroke: var(--font-main2); }

a.feuille { cursor: pointer; }
a.feuille:hover text,
a.feuille:focus-visible text { fill: var(--font-sub); text-decoration: underline; }

/* survol : le domaine s'éclaire, le reste s'estompe */
.focus .domaine:not(.actif) { opacity: 0.22; }
.focus .tronc:not(.actif) { opacity: 0.15; }
.tronc.actif,
.domaine.actif .branche { stroke: var(--font-sub); opacity: 0.9; }
.domaine.actif .noeud { fill: var(--font-sub); }

.centre rect { fill: var(--background); stroke: var(--font-sub); stroke-width: 2; }
.centre text { fill: var(--font-main); font-size: 14px; font-weight: 700; }

.legende {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  color: var(--font-sub2);
  font-size: 0.8rem;
}

.legende i {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 0.5rem;
  border-radius: 50%;
  border: 1.5px solid var(--font-main2);
}

.legende .projet i { background: var(--font-sub); border-color: var(--font-sub); }

@media (prefers-reduced-motion: reduce) {
  .domaine { animation: none; }
}
</style>

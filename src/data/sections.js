// Sections de texte d'un projet. Seules celles qui sont remplies s'affichent.
export function sectionsProjet(project) {
    return [
        { title: 'Contexte', text: project.contexte },
        { title: 'Ce que ça fait', text: project.ceQueJaiConstruit },
        { title: 'Choix techniques', text: project.choixTechniques },
        { title: "Ce que j'ai appris", text: project.ceQueJaiAppris },
        { title: 'La suite', text: project.prochainesEvolutions }
    ].filter(section => section.text)
}

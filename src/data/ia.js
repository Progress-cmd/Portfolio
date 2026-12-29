// Part de l'IA dans chaque projet. `description` sert de légende sur la page « Tous les projets ».
export const niveauxIa = {
    main: {
        label: "Codé main",
        description: "J'ai écrit le code. L'IA a pu servir de documentation ou débloquer un point précis."
    },
    assiste: {
        label: "Assisté par IA",
        description: "Une partie du code vient de moi, une autre de l'IA."
    },
    pilote: {
        label: "Piloté",
        description: "L'IA écrit l'essentiel du code. Je fixe le cadre et je prends les décisions."
    },
    vibe: {
        label: "Vibe codé",
        description: "L'IA écrit tout. Je donne l'idée et je juge le résultat."
    }
}

// Un projet peut préciser son étiquette avec `iaLabel`.
export function etiquetteIa(project) {
    return project.iaLabel || niveauxIa[project.ia]?.label || null
}

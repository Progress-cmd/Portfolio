// Mes informations, affichées sur la page « À propos » et en tête de l'export PDF.
// Un champ vide ("" ou []) ne s'affiche pas. Tout ce qui est rempli ici est public.
export const profil = {
    nom: "Francis Haspot",
    titre: "Étudiant en BTS SIO SLAM, à la recherche d'une alternance en développement back-end",

    // Quelques phrases de présentation. Markdown accepté.
    presentation: "",

    recherche: "Alternance en développement back-end",
    disponibilite: "Rentrée 2027",
    rythme: "",             // ex. "1 semaine en cours, 1 semaine en entreprise"
    ville: "Nantes",
    mobilite: "",           // ex. "Permis B, 30 km autour de Nantes"

    email: "fhaspot@contact.pi5.ovh",
    telephone: "",
    liens: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/francishaspot" },
        { label: "GitHub", url: "https://github.com/Progress-cmd" }
    ],

    // Du plus récent au plus ancien.
    formations: [
        { titre: "Bachelor SIN", lieu: "EPSI Nantes", periode: "2025 – 2028" },
        { titre: "BTS SIO, option SLAM", lieu: "EPSI Nantes", periode: "2025 – 2027" }
    ],
    experiences: [
        // { titre: "Stage en développement web", lieu: "", periode: "", description: "" }
    ],
    langues: [],            // ex. ["Français", "Anglais (B2)"]
    interets: []
}

// Le PDF déposé dans src/cv/, s'il y en a un.
const fichiersCv = import.meta.glob("../cv/*.pdf", { query: "?url", import: "default", eager: true })
export const cv = Object.values(fichiersCv)[0] || null

// Les informations courtes, prêtes à afficher, sans les champs vides.
export const infosProfil = [
    { label: "Recherche", valeur: profil.recherche },
    { label: "Disponibilité", valeur: profil.disponibilite },
    { label: "Rythme", valeur: profil.rythme },
    { label: "Ville", valeur: profil.ville },
    { label: "Mobilité", valeur: profil.mobilite },
    { label: "Langues", valeur: profil.langues.join(", ") },
    { label: "Centres d'intérêt", valeur: profil.interets.join(", ") }
].filter(info => info.valeur)

export const contactsProfil = [
    profil.email && { label: "E-mail", texte: profil.email, url: "mailto:" + profil.email },
    profil.telephone && { label: "Téléphone", texte: profil.telephone, url: "tel:" + profil.telephone.replace(/\s/g, "") },
    ...profil.liens.map(lien => ({ label: lien.label, texte: lien.url.replace(/^https?:\/\/(www\.)?/, ""), url: lien.url }))
].filter(Boolean)

export const parcoursProfil = [
    { titre: "Expériences", lignes: profil.experiences },
    { titre: "Formation", lignes: profil.formations }
].filter(bloc => bloc.lignes.length)

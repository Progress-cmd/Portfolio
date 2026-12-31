// Compétences par domaine, affichées sur « À propos » et dans l'export PDF.
// `projet` : utilisé dans un projet ou sur mon serveur. `slug` (facultatif) mène à la page du projet.
// `cours` : étudié en cours, en théorie ou en exercice.
export const niveauxCompetences = {
    projet: "Pratiqué en projet",
    cours: "Étudié en cours"
}

export const competences = [
    {
        titre: "Back-end",
        projet: [
            { nom: "PHP", slug: "orisio" },
            { nom: "Symfony", slug: "orisio" },
            { nom: "Python", slug: "gameoflife" },
            { nom: "C++", slug: "minecraft" }
        ],
        cours: [{ nom: "Java" }, { nom: "Conception d'un framework (routeur, vues)" }]
    },
    {
        titre: "Front-end",
        projet: [
            { nom: "JavaScript", slug: "unison" },
            { nom: "Vue.js", slug: "alternative" },
            { nom: "Bootstrap", slug: "epsinkarena" },
            { nom: "HTML / CSS", slug: "epsinkarena" },
            { nom: "Twig", slug: "unison" }
        ],
        cours: [{ nom: "Responsive design" }]
    },
    {
        titre: "Bases de données",
        projet: [
            { nom: "SQL", slug: "orisio" },
            { nom: "PostgreSQL", slug: "orisio" },
            { nom: "MariaDB", slug: "epsinkarena" }
        ],
        cours: [{ nom: "SQL Server" }, { nom: "MongoDB" }, { nom: "Redis" }]
    },
    {
        titre: "Conception et méthodes",
        projet: [
            { nom: "Programmation orientée objet", slug: "minecraft" },
            { nom: "UML", slug: "orisio" },
            { nom: "User stories", slug: "epsinkarena" },
            { nom: "Git et GitHub", slug: "epsinkarena" }
        ],
        cours: [{ nom: "MCD" }, { nom: "Algorithmique" }]
    },
    {
        titre: "Déploiement et automatisation",
        projet: [
            { nom: "Docker", slug: "orisio" },
            { nom: "Traefik", slug: "unison" },
            { nom: "Apache", slug: "orisio" },
            { nom: "n8n", slug: "orisio" }
        ],
        cours: [{ nom: "Scripts Bash" }, { nom: "cron" }]
    },
    {
        titre: "Systèmes et réseaux",
        projet: [
            { nom: "Linux (Debian, Ubuntu)", slug: "orisio" },
            { nom: "Auto-hébergement sur Raspberry Pi", slug: "unison" },
            { nom: "SSH" },
            { nom: "DNS" }
        ],
        cours: [{ nom: "Architecture réseau" }, { nom: "Windows" }, { nom: "Active Directory" }, { nom: "Virtualisation (KVM, virt-manager)" }]
    },
    {
        titre: "Sécurité et sauvegarde",
        projet: [
            { nom: "HTTPS (Let's Encrypt)", slug: "orisio" },
            { nom: "VPN (NetBird)" },
            { nom: "Sauvegardes (restic, rclone)" }
        ],
        cours: [{ nom: "Pare-feu" }, { nom: "Sécurité applicative" }]
    }
]

// Ordre d'affichage : les trois premiers sont mis en avant sur l'accueil.
// Un projet a sa page dès qu'il a un `contexte`. Champs texte : Markdown accepté.
export const projects = [
    // ===== Projets principaux =====
    {
        name: "Orisio",
        slug: "orisio",
        description: "Un portail web qui montre en temps réel aux clients d'un logisticien l'état de leur stock.",
        state: "Bêta",
        ia: "assiste",

        languages: ["PHP", "SQL", "YAML"],
        tools: ["Symfony", "Docker", "Apache", "PostgreSQL", "n8n"],
        tags: ["Symfony", "PostgreSQL", "Docker", "n8n"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet professionnel (stage, puis freelance)",
        role: "Conception, développement, déploiement, maintenance",
        team: "1",
        periodLabel: "Avril 2026 → en cours",

        maPart: "L'IA m'a aidé pour la recherche, le débogage et le guidage. Le code n'est pas public, et les données des captures sont masquées.",
        anecdote: "L'application s'est arrêtée un jour, et il a fallu deux semaines pour s'en apercevoir : les logs de n8n avaient rempli le disque. J'ai ensuite dû réindexer quinze jours de fichiers.",

        contexte: "Un logisticien stocke la marchandise de ses clients. Leurs logiciels communiquent, mais **pas en temps réel** : le client ne voit son stock qu'en partie, et en retard. Orisio comble ce manque.\n\nJ'ai commencé le projet pendant un stage de huit semaines. Je le poursuis en freelance, avec mon entreprise individuelle.",
        ceQueJaiConstruit: "- Suivi des **réceptions**, des **expéditions** et du **stock**, avec l'historique des mouvements\n- Plusieurs logisticiens et plusieurs clients, avec des **données strictement séparées**\n- Une **administration** : utilisateurs, organisations, logs, terminal SQL\n- L'**import automatique** des fichiers du logisticien, avec une remise à niveau du stock chaque nuit",
        choixTechniques: "J'ai comparé les outils possibles par une analyse SWOT, puis modélisé la base en **UML** avant de coder. **Symfony** et **PostgreSQL** portent l'application. **n8n** traite les fichiers reçus par SFTP : un workflow principal en pilote huit autres, un par type de flux.\n\nLe tout tourne dans des conteneurs **Docker** sur un serveur Linux, derrière Apache en HTTPS. La connexion unique (SSO) a été écartée : trop complexe pour le temps disponible.",
        ceQueJaiAppris: "À mener un projet **de la conception à la maintenance**, à distance et en autonomie, sur des besoins réels. À **comprendre le besoin du client et son métier**, la logistique, avant de chercher la solution. J'y ai aussi découvert ou approfondi Symfony, Docker, PostgreSQL, n8n et l'administration Linux.",
        prochainesEvolutions: "Orisio est en phase de test et continue d'évoluer, avec une présentation à un client prévue prochainement. L'étape suivante : pouvoir **agir** sur les commandes, et plus seulement les consulter.",

        screenshots: ["/img/orisio/1.png", "/img/orisio/2.png", "/img/orisio/3.png", "/img/orisio/4.png", "/img/orisio/5.png", "/img/orisio/6.png"]
    },
    {
        name: "Unison",
        slug: "unison",
        description: "Mon application de musique auto-hébergée : près de 2 000 titres sur mon propre serveur, à écouter sur ordinateur, sur téléphone ou en voiture.",
        state: "Actif",
        ia: "pilote",
        iaLabel: "v1 codée main, v2 pilotée",

        languages: ["PHP", "JavaScript", "Twig", "SQL"],
        tools: ["Symfony", "Docker", "MariaDB", "yt-dlp", "ffmpeg", "Traefik"],
        tags: ["PHP", "Symfony", "Docker", "JS", "SQL"],

        sourceUrl: "https://github.com/Progress-cmd/Unison.git",
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Conception, développement, hébergement, maintenance",
        team: "1",
        periodLabel: "Octobre 2025 → en cours",

        maPart: "La v1 est entièrement de ma main. Pour la v2, j'ai posé les premières briques, puis délégué de plus en plus le code à Claude Code. Je garde les choix, la relecture, les tests et la mise en production.",
        anecdote: "Pendant la reprise des 1 750 premiers titres, YouTube a bloqué les téléchargements au bout d'une heure. Unison reconnaît maintenant cette limite, fait une pause et reprend seul.",

        contexte: "Je voulais écouter ma musique sans dépendre d'un abonnement, d'un catalogue ou d'une interface imposée. Avec Unison, **je possède mes titres** et je décide de tout : l'interface, les fonctions, les recommandations.\n\nNous sommes deux à l'utiliser, en famille. Le cercle est restreint, et c'est voulu.",
        ceQueJaiConstruit: "- **Bibliothèque commune**, avec les playlists, les favoris et l'historique de chacun\n- **Import** depuis YouTube Music ou une playlist Spotify, en arrière-plan\n- **Lecteur** complet : file d'attente, paroles, fondu, reprise d'un appareil à l'autre\n- **Écoute hors ligne**, et en voiture avec Android Auto\n- **Radio** et playlists intelligentes, d'après le genre, l'énergie et le rythme des morceaux\n- **Mes écoutes** : statistiques et récapitulatif de l'année\n- **Administration** : erreurs, doublons, comptes, maintenance",
        choixTechniques: "La v1, en PHP sans framework, a tourné un an avant de devenir difficile à faire évoluer. Je suis reparti de zéro avec **Symfony**. **Hotwire** permet de changer de page sans couper la musique, sans framework JavaScript.\n\nLes téléchargements passent par un **worker** séparé, pour ne jamais bloquer le site. L'application, le worker et la base tournent dans trois conteneurs **Docker** sur un Raspberry Pi. Seule l'application est exposée, derrière **Traefik**.",
        ceQueJaiAppris: "À utiliser un framework pour de bon, à migrer des données sans en perdre, et surtout à faire vivre un projet en **production** : publier, observer, corriger, parfois dans la même journée. Unison en est à la version 2.57.",

        screenshots: ["/img/unison/1.webp", "/img/unison/2.webp", "/img/unison/3.webp", "/img/unison/4.webp", "/img/unison/5.webp", "/img/unison/6.webp"]
    },
    {
        name: "NewGate",
        slug: "newgate",
        description: "Une suite collaborative libre et auto-hébergée : fichiers, documents, agenda, contacts et mail, pour garder la main sur mes données.",
        state: "En développement",
        ia: "pilote",

        languages: ["TypeScript", "SQL"],
        tools: ["React", "Fastify", "PostgreSQL", "Keycloak", "Docker"],
        tags: ["TypeScript", "React", "PostgreSQL", "Docker"],

        sourceUrl: "https://github.com/Progress-cmd/newgate",
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Cadrage, décisions, direction des agents IA",
        team: "1, avec des agents IA",
        periodLabel: "Décembre 2026 → en cours",

        maPart: "Les agents IA écrivent le code. Je fixe le cadre et la direction, puis je valide ou refuse ce qu'ils proposent.",

        contexte: "Je voulais savoir s'il était possible de refaire, à mon échelle, les outils qu'on utilise tous les jours chez Google ou Microsoft. Le but n'est pas d'apprendre un langage, mais de m'en servir vraiment : **posséder mes données**, savoir ce qu'on en fait, et pouvoir ajouter une fonction le jour où j'en ai envie.",
        ceQueJaiConstruit: "- **Fichiers**, l'application la plus aboutie : partage, recherche, aperçu, analyse antivirus, édition des documents Office et Markdown\n- **Agenda** et **contacts**, synchronisables avec un téléphone. L'agenda s'améliore encore\n- **Mail** : il fonctionne, mais il me reste des problèmes à régler\n\nNewGate tourne aujourd'hui sur un serveur chez moi.",
        choixTechniques: "J'ai passé beaucoup de temps à **cadrer avant de coder**. Huit agents ont chacun leur domaine, dont l'architecture, la sécurité, le juridique et la qualité. Ils me remontent les choix à faire, et chaque décision est consignée dans un registre qui en compte plus de 130.\n\nLe chat et la visio étaient prévus. **Je les ai retirés** : je n'ai pas besoin de faire des réunions, et ce gros morceau éloignait le projet de son but.\n\nCôté technique, NewGate assemble des briques libres éprouvées (Keycloak pour les comptes, Stalwart pour le mail et l'agenda, Collabora pour les documents) derrière une seule interface. Le code est découpé en modules, et chaque modification passe par des tests et des contrôles de sécurité automatiques.",
        ceQueJaiAppris: "À **gérer une équipe**, même faite d'agents. Elle se disperse parfois, et la direction qu'elle propose n'est pas toujours la bonne. Un projet bien cadré dès le départ peut aller loin, et vite.",
        prochainesEvolutions: "Fiabiliser le mail, compléter l'agenda, puis passer du serveur de la maison à un vrai VPS.",

        screenshots: ["/img/newgate/1.webp", "/img/newgate/2.webp", "/img/newgate/3.webp", "/img/newgate/4.webp", "/img/newgate/5.webp"]
    },

    // ===== Pages courtes =====
    {
        name: "Minecraft",
        slug: "minecraft",
        description: "Une copie de Minecraft écrite de zéro en C++, moteur 3D compris, pour apprendre en profondeur.",
        state: "Archivé",
        ia: "main",
        iaLabel: "Codé main (un peu d'IA à la fin)",

        languages: ["C++", "GLSL"],
        tools: ["OpenGL", "GLFW", "glm", "Freetype"],
        tags: ["C++", "OpenGL", "GLSL"],

        sourceUrl: "https://github.com/Progress-cmd/Minecraft-5.1.git",
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Développement complet",
        team: "1",
        periodLabel: "Juillet 2025 → Février 2026",
        timeSpent: "8 mois",

        maPart: "Tout le cheminement est de moi. À la fin, l'IA en faisait trop et je comprenais de moins en moins mon propre code : j'ai préféré m'arrêter là.",
        anecdote: "J'ai recommencé ce projet cinq fois. Quand mon premier cube s'est affiché, j'y travaillais depuis trois mois.",

        contexte: "L'été après le lycée, je voulais un gros projet pour **progresser vite**. Je connaissais un peu Python et le web. J'ai choisi le C++, un langage que je n'avais jamais touché, et l'un des rares jeux qui m'aient vraiment plu.",
        ceQueJaiConstruit: "- Un **moteur 3D** : fenêtre, caméra, textures, shaders\n- Un **monde infini**, généré au fil des déplacements\n- Un **relief** créé par un bruit de Perlin que j'ai codé moi-même\n- Une **optimisation** poussée : faces cachées ignorées, zones lointaines libérées, calcul du terrain dans un thread séparé. Le jeu dépasse 900 images par seconde sur terrain plat",
        ceQueJaiAppris: "Surtout à **apprendre par moi-même** : les cours d'OpenClassrooms pour le C++ et la programmation objet, des tutoriels YouTube pour OpenGL.\n\n- Le **C++** et la **programmation orientée objet**, que je ne connaissais pas du tout\n- Le fonctionnement d'un **moteur 3D** et tout ce qu'il implique, jusqu'au multithreading\n- La **compilation**, le **débogage** et Git\n- La **persévérance** : les échecs ont été nombreux, et les résultats rares pendant des mois",

        codeSnippetIntro: "Le bruit de Perlin classique donne un relief lisse et répétitif. Pour obtenir un terrain crédible, plusieurs couches de bruit (des *octaves*) sont superposées : une couche grossière pour les grandes formes du relief, puis des couches de plus en plus fines pour les détails.",
        codeSnippetLang: "cpp",
        codeSnippet: "float Noise::getFractalNoise(float x, float y, int octaves, float persistence, float lacunarity) {\n    float total = 0;\n    float layerFreq = 1.0f;\n    float layerAmp = 1.0f;\n    float maxValue = 0;  // Utilisé pour normaliser le résultat final\n\n    for (int i = 0; i < octaves; i++) {\n        // On additionne les couches\n        total += getValue(x * layerFreq, y * layerFreq) * layerAmp;\n\n        maxValue += layerAmp;\n        layerAmp *= persistence; // L'amplitude diminue à chaque octave\n        layerFreq *= lacunarity;  // La fréquence augmente (plus de détails)\n    }\n\n    return total / maxValue; // On ramène le résultat entre -1 et 1\n}",

        capturesExport: ["/img/minecraft/5.png", "/img/minecraft/6.png"], // les deux captures de l'export PDF (par défaut : les deux premières)
        screenshots: ["/img/minecraft/1.png", "/img/minecraft/2.png", "/img/minecraft/3.png", "/img/minecraft/4.png", "/img/minecraft/5.png", "/img/minecraft/6.png"]
    },
    {
        name: "Arcade",
        slug: "arcade",
        description: "Une salle de jeux de cartes en ligne, pour jouer en famille malgré la distance.",
        state: "Actif",
        ia: "pilote",

        languages: ["PHP", "JavaScript"],
        tools: [],
        tags: ["PHP", "JS"],

        sourceUrl: "https://github.com/Progress-cmd/Arcade.git",
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Idée, choix, tests",
        team: "1",
        periodLabel: "Octobre 2026 → en cours",

        maPart: "L'IA écrit l'essentiel du code. Je choisis les jeux et je décide de la direction.",

        contexte: "Je l'ai créée pour jouer en famille quand on est séparés par la distance. Un lien suffit pour s'asseoir à la table, sans inscription.",
        ceQueJaiConstruit: "- **Six jeux à plusieurs** : Uno, Crapette, Phase 10, Skip-Bo, Skyjo et 6 qui prend\n- **Trois jeux en solo** : Solitaire, Spider et FreeCell\n- Une **roulette** qui choisit le prochain jeu quand personne n'arrive à se décider\n\nLe serveur applique les règles, et il n'y a pas de base de données : chaque partie tient dans un petit fichier.",

        screenshots: ["/img/arcade/1.webp", "/img/arcade/2.webp", "/img/arcade/3.webp", "/img/arcade/4.webp", "/img/arcade/5.webp", "/img/arcade/6.webp"]
    },
    {
        name: "Unknow",
        slug: "unknow",
        description: "Le fond d'écran animé et interactif de mon PC, avec tâches, agenda, musique et mini-jeux.",
        state: "Terminé",
        ia: "pilote",

        languages: ["JavaScript", "GLSL", "Python"],
        tools: ["WebGL", "GNOME"],
        tags: ["JS", "WebGL", "Python"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Idée, choix, tests",
        team: "1",
        periodLabel: "Décembre 2026",

        maPart: "L'IA écrit l'essentiel du code. Je décide de ce qui entre dans le fond d'écran.",

        contexte: "C'est le fond d'écran de mon PC : un décor vivant, avec par-dessus ce dont j'ai besoin dans la journée.",
        ceQueJaiConstruit: "- **Quatre décors animés** : ciel étoilé, mer de nuages, aurores boréales et mer au couchant\n- Les **tâches**, les habitudes, les notes, la météo et les prochains rendez-vous\n- Le **morceau en cours**, avec ses commandes\n- L'état du PC et de mes serveurs, en graphiques\n- Un tableau blanc et six mini-jeux\n\nLes animations ralentissent au repos et s'arrêtent quand une fenêtre les cache, pour ménager le PC.",

        capturesExport: ["/img/unknow/2.webp", "/img/unknow/5.webp"], // les deux captures de l'export PDF (par défaut : les deux premières)
        screenshots: ["/img/unknow/1.webp", "/img/unknow/2.webp", "/img/unknow/3.webp", "/img/unknow/4.webp", "/img/unknow/5.webp", "/img/unknow/6.webp", "/img/unknow/7.webp"]
    },
    {
        name: "Candidev",
        slug: "candidev",
        description: "Une application de bureau pour suivre mes candidatures et envoyer mes mails, dans un style cyberpunk.",
        state: "Actif",
        ia: "vibe",

        languages: ["Python"],
        tools: ["Qt", "SQLite"],
        tags: ["Python", "Qt"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Idée et tests",
        team: "1",
        periodLabel: "Octobre 2026 → Novembre 2026",

        maPart: "L'IA a écrit tout le code. J'ai donné l'idée, le style et les retours.",

        contexte: "Candidev centralise ma recherche d'alternance : tout ce que je sais d'une entreprise est au même endroit, de la première recherche à la réponse.",
        ceQueJaiConstruit: "- Une **fiche par entreprise** : coordonnées, contact, offre, documents, notes, dates et historique\n- L'**envoi des mails** depuis l'application, avec des modèles, le CV et la lettre en pièces jointes\n- Des **lettres** remplies depuis la fiche de l'entreprise, exportées en PDF\n- Un **tableau de bord** avec les relances à faire\n- Une **recherche d'entreprises** dans l'annuaire officiel, par secteur et par distance",

        screenshots: ["/img/candidev/1.webp", "/img/candidev/2.webp", "/img/candidev/3.webp", "/img/candidev/4.webp", "/img/candidev/5.webp"]
    },
    {
        name: "Learnish",
        slug: "learnish",
        description: "Un entraîneur d'anglais quotidien, connecté à un LLM, pour préparer l'épreuve du BTS SIO.",
        state: "Actif",
        ia: "vibe",

        languages: ["Python", "JavaScript"],
        tools: ["GTK", "Whisper", "Claude"],
        tags: ["Python", "JS", "LLM"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Idée et tests",
        team: "1",
        periodLabel: "Novembre 2026",

        maPart: "L'IA a écrit tout le code. J'ai donné l'idée et les retours.",

        contexte: "Learnish propose une session par jour, construite autour de l'épreuve d'anglais du BTS plutôt que d'un programme généraliste. Un **LLM**, Claude, travaille derrière l'application : il corrige, explique et adapte les exercices à mon niveau.",
        ceQueJaiConstruit: "- Du **vocabulaire** en répétition espacée et 33 leçons de grammaire\n- De l'**écoute** et de la **lecture** sur de vrais podcasts et articles\n- De l'**écrit** et de l'**oral**, notés et corrigés par le LLM, avec l'explication de chaque faute\n- Un **tuteur** avec qui discuter en anglais, qui fait le bilan des fautes à la fin\n- Des **examens blancs** au format du BTS",

        screenshots: ["/img/learnish/1.webp", "/img/learnish/2.webp", "/img/learnish/3.webp"]
    },
    {
        name: "EpsinkArena",
        slug: "epsinkarena",
        description: "Un portail de gestion de tournois de jeux, réalisé pour le BTS.",
        state: "En développement",
        ia: "main",

        languages: ["PHP", "Twig", "SQL"],
        tools: ["Symfony", "MariaDB", "Docker"],
        tags: ["PHP", "Symfony", "MariaDB"],

        sourceUrl: "https://github.com/Progress-cmd/SLAM_EpsinkArena",
        demoUrl: null,

        projectType: "Projet scolaire",
        role: "Conception et développement",
        team: "1",
        periodLabel: "Décembre 2026 → en cours",

        maPart: "J'écris le code. L'IA a seulement servi, au départ, à vérifier la cohérence de la conception.",

        contexte: "Le but : gérer des tournois du début à la fin, des inscriptions des équipes au tableau des matchs.",
        ceQueJaiConstruit: "La **conception**, la **base de données** et la **connexion** sont faites. Restent les écrans de gestion des tournois, puis un client de bureau en Java.",
        choixTechniques: "La **gestion de projet** est au cœur du développement. Le travail est découpé en **user stories**, suivies sur GitHub. Chacune a sa **branche**, ses commits qui la citent, puis une pull request avant de rejoindre la branche principale.",

        screenshots: ["/img/epsinkarena/2.webp", "/img/epsinkarena/3.webp", "/img/epsinkarena/1.webp"]
    },
    {
        name: "Alternative",
        slug: "alternative",
        description: "Un petit site local pour suivre mes candidatures en alternance.",
        state: "Actif",
        ia: "assiste",

        languages: ["TypeScript"],
        tools: ["Vue.js", "Vite"],
        tags: ["Vue.js", "TypeScript"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Conception et développement",
        team: "1",
        periodLabel: "Décembre 2026",

        contexte: "Un outil volontairement simple, qui tourne en local : mes données restent sur mon ordinateur.",
        ceQueJaiConstruit: "Un **tableau de bord**, la liste des candidatures avec leur statut, un **calendrier** des relances et des réglages pour adapter les listes à ses besoins. Les données des captures sont fictives.",

        screenshots: ["/img/alternative/1.webp", "/img/alternative/2.webp", "/img/alternative/3.webp"]
    },
    {
        name: "Conway's Game of Life",
        slug: "gameoflife",
        description: "Le jeu de la vie de Conway : deux règles simples, et des formes qui naissent, bougent et disparaissent.",
        state: "Archivé",
        ia: "main",

        languages: ["Python"],
        tools: ["Tkinter"],
        tags: ["Python"],

        sourceUrl: null,
        demoUrl: null,

        projectType: "Projet personnel",
        role: "Développement complet",
        team: "1",
        periodLabel: "31 juillet → 1er août 2026",
        timeSpent: "Moins de 10 heures",

        maPart: "J'ai codé avec la documentation et les forums. L'IA m'a débloqué deux fois : sur la boucle d'affichage et sur le mode édition.",

        contexte: "Je voulais me remettre à Python avec un projet court et complet, en autonomie.",
        ceQueJaiConstruit: "Une grille de 100 × 100 cellules, avec trois modes : évolution, pause, et édition à la souris pour dessiner ses propres formes.",

        screenshots: ["/img/gameoflife/2.webp", "/img/gameoflife/3.webp", "/img/gameoflife/1.webp"]
    },
    {
        name: "Pacman",
        slug: "pacman",
        description: "Le classique de l'arcade, recréé à deux en C++.",
        state: "Archivé",
        ia: "main",

        languages: ["C++"],
        tools: ["SFML"],
        tags: ["C++", "SFML"],

        sourceUrl: "https://github.com/Progress-cmd/Pacman.git",
        demoUrl: null,

        projectType: "Projet scolaire",
        role: "Développement, tâches réparties à deux",
        team: "2",
        periodLabel: "Février 2026 → Mars 2026",

        contexte: "Un projet de cours en binôme, où nous nous sommes réparti les tâches.",
        ceQueJaiConstruit: "Le labyrinthe, les déplacements, le score, les vies et les bonus, avec quatre fantômes qui sortent l'un après l'autre.",

        screenshots: ["/img/pacman/1.webp", "/img/pacman/2.webp"]
    },

    // ===== Simples lignes =====
    {
        name: "Portfolio",
        slug: "portfolio",
        description: "Ce site, qui m'a aussi servi à apprendre Vue.js.",
        state: "Actif",
        ia: "assiste",
        tags: ["Vue.js"],
        sourceUrl: "https://github.com/Progress-cmd/Portfolio.git",
        demoUrl: "https://portfolio.pi5.ovh/",
        projectType: "Projet personnel",
        periodLabel: "Août 2026 → en cours"
    },
    {
        name: "Chess",
        slug: "chess",
        description: "Un jeu d'échecs, avec le calcul des coups possibles et la détection du mat.",
        state: "Archivé",
        ia: "main",
        tags: ["Python"],
        sourceUrl: null,
        demoUrl: null,
        projectType: "Projet personnel",
        periodLabel: "Juillet 2026 → Août 2026"
    },
    {
        name: "Forge",
        slug: "forge",
        description: "Gestion de projets de développement : tâches, calendrier, temps passé, terminal intégré.",
        state: "Archivé",
        ia: "vibe",
        tags: ["Python", "JS"],
        sourceUrl: null,
        demoUrl: null,
        projectType: "Projet personnel",
        periodLabel: "Juillet 2026"
    },
    {
        name: "Scrible",
        slug: "scrible",
        description: "Prise de notes en Markdown, avec liens entre notes, formules et dessin.",
        state: "Archivé",
        ia: "vibe",
        tags: ["Python", "JS"],
        sourceUrl: null,
        demoUrl: null,
        projectType: "Projet personnel",
        periodLabel: "Juillet 2026"
    },
    {
        name: "Cortex",
        slug: "cortex",
        description: "Une carte de mes connaissances, par domaine et par niveau de maîtrise.",
        state: "Archivé",
        ia: "vibe",
        tags: ["Python", "JS"],
        sourceUrl: null,
        demoUrl: null,
        projectType: "Projet personnel",
        periodLabel: "Juillet 2026"
    },
    {
        name: "Trader Tracker",
        slug: "trader-tracker",
        description: "Un mod Minecraft qui prévoit l'arrivée du marchand ambulant.",
        state: "Actif",
        ia: "vibe",
        tags: ["Java", "Fabric"],
        sourceUrl: null,
        demoUrl: null,
        projectType: "Projet personnel",
        periodLabel: "Décembre 2026"
    }
]

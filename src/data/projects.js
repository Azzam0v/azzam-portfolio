// Sources: local repositories and the supplied CV; see docs/PROJECTS.md.
export const profile = {
  name: "Azzam El Kettani",
  github: "https://github.com/Azzam0v",
  linkedin: "https://www.linkedin.com/in/azzam-el-kettani-656b3b301/",
  resume: "Azzam_El_Kettani_Resume.pdf",
};
// RZO facts come from the RZO-SPORTS-CLIENT, -SERVER and -MOBILE repositories
// and from rzosports.com (October 2026). The repositories are private.
export const rzo = {
  live: "https://rzosports.com/",
  venues: "https://rzosports.com/complexes",
  technologies: [
    "React",
    "React Native",
    "Java 21",
    "Spring Boot",
    "MySQL",
    "Stripe Connect",
    "Docker",
  ],
  // Screenshots exist in both languages: `{lang}` is replaced at render time.
  shots: [
    {
      image: "images/rzo-home-{lang}.webp",
      alt: "Page d’accueil de RZO Sports : réserver un terrain, rejoindre ou créer une partie, puis choisir son sport.",
      caption: "01 / ACCUEIL JOUEURS · RZOSPORTS.COM",
      wide: true,
    },
    {
      image: "images/rzo-venues-{lang}.webp",
      alt: "Page RZO pour les complexes : tableau de bord et notifications de nouvelle demande, réservation garantie et partie complète.",
      caption: "02 / L’OFFRE POUR LES COMPLEXES",
    },
    {
      image: "images/rzo-agenda-{lang}.webp",
      alt: "Agenda hebdomadaire des réservations d’un complexe de démonstration, avec les réservations par terrain.",
      caption: "03 / AGENDA D’UN COMPLEXE (DONNÉES DE DÉMO)",
    },
  ],
  mobile: {
    title: "L’app mobile, en route vers les stores.",
    text: "Une app iOS et Android pour les joueurs, construite avec React Native, Expo et TypeScript sur la même API que le site. On l’explore sans compte, on réserve et on paie avec Stripe, on se connecte avec Google, et on retrouve la carte des complexes, les avis et les parties à rejoindre. Elle est annoncée sur le site, sortie prévue sur l’App Store et Google Play.",
    points: [
      "Jeton JWT conservé dans le trousseau du téléphone, plutôt que le cookie HttpOnly du web",
      "Formulaire de paiement Stripe natif, qui enregistre la carte pour la préautorisation",
      "QR code d’entrée pour les joueurs et scanner pour l’accueil des complexes, en cours d’intégration",
    ],
    shots: [
      ["explore", "Explorer : sports et complexes d’Ottawa–Gatineau"],
      ["game", "Parties à venir et prix par joueur"],
      ["slots", "Créneaux libres d’un terrain"],
    ],
  },
};
export const projects = [
  {
    id: "tacozzo",
    number: "04",
    name: "Tacozzo",
    location: "Restaurant · Ottawa",
    headline: "Une identité qui ouvre l’appétit.",
    description: "Un site vendu au restaurant : menu filtrable, galerie et accès direct à la commande en ligne.",
    live: "https://tacozzo-on.ca/",
    image: "images/tacozzo-preview.jpg",
    alt: "Aperçu du site Tacozzo : identité jaune, menu et photographies des plats.",
    technologies: ["HTML", "CSS", "JavaScript", "Vite"],
  },
  {
    id: "lyz",
    number: "05",
    name: "Lyz Barbier",
    location: "Salon & barbier · Gatineau",
    headline: "De la vitrine à la plateforme complète.",
    description: "D’abord une vitrine, qui a doublé les réservations en trois mois. Aujourd’hui une plateforme avec comptes, boutique, abonnements, visites à domicile et paiements Stripe, couverte par plus de 540 tests et hébergée sur un serveur Linux que j’administre.",
    live: "https://lyzbarbier.ca/",
    image: "images/lyz-preview.jpg",
    alt: "Aperçu du site Lyz Barbier : accueil élégant et présentation des univers du salon.",
    technologies: [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Stripe Connect",
      "Docker"
    ],
  },
  {
    id: "roundstyle",
    number: "06",
    name: "Round Style",
    location: "Marque de vêtements · Ottawa",
    headline: "Une pièce. Une histoire.",
    description: "Une vitrine vendue à une jeune marque : sa première collection, l’histoire du fondateur et des demandes d’achat par courriel.",
    live: "https://roundstyles.com/",
    image: "images/roundstyle-preview.jpg",
    alt: "Aperçu du site Round Style : nom de la marque en grand sur fond noir et logo circulaire Round Style 1960.",
    technologies: ["HTML", "CSS", "JavaScript", "Vite"],
  },
];

export const softwareProjects = [
  {
    id: "overy",
    number: "02",
    name: "Overy",
    category: "BACKEND / SYSTÈMES DISTRIBUÉS / PRODUIT EN PRODUCTION",
    role: "Fondateur & développeur principal",
    headline:
      "D’un serveur Minecraft à un réseau multijoueur classé jusqu’au 7e rang mondial.",
    description: "Un réseau de serveurs Minecraft Bedrock que j’ai fondé et développé, avec une équipe de plus de 50 personnes au fil du projet. J’ai aussi réalisé des graphismes et des modèles 3D pour le serveur.",
    plugins: ["Huit plugins PHP, plus de 5 000 commits en équipe", "J’ai signé près de 1 200 commits dans les quatre plugins principaux, développés sur PocketMine : lobby, minions, trophées, caisses de récompenses, quêtes et pêche. J’ai aussi codé la Bourse, où les prix montent et descendent selon les ventes des joueurs."],
    technologies: ["PHP", "PocketMine", "Java", "MySQL", "Node.js", "Linux"],
    results: [
      [
        "#7",
        "meilleur rang mondial sur MinecraftPocket-Servers"
      ],
      [
        "10 000+",
        "joueurs accueillis, jusqu’à 200 en même temps"
      ],
      [
        "32 000 $+",
        "de ventes, et 1 acheteur sur 2 revient"
      ]
    ],
    challenges: [
      [
        "Cohérence",
        "Cohérence des données",
        "Les écritures d’un même joueur passent une à la fois, même quand il change de serveur."
      ],
      [
        "Performance",
        "Performance temps réel",
        "Un cache et des requêtes asynchrones évitent de bloquer la boucle de jeu."
      ],
      [
        "Fiabilité",
        "Exploitation en production",
        "Achats livrés automatiquement, anti-cheat et défense contre de vraies attaques DDoS."
      ]
    ],
    links: [
      { label: "Site officiel", href: "https://overymc.fr/" },
      { label: "Voir la boutique", href: "https://overy.tebex.io/" },
      {
        label: "Classement MinecraftPocket-Servers",
        href: "https://minecraftpocket-servers.com/server/119622/",
      },
    ],
    showcase: {
      title: "Un site relié au serveur en temps réel.",
      text: "J’ai créé overymc.fr, connecté au VPS du serveur de jeu. Chaque joueur y suit son niveau, sa fortune, ses métiers et son classement. On y voit aussi les joueurs en ligne et les prix du marché du jeu, mis à jour toutes les 5 minutes.",
      shots: [
        {
          image: "images/overy-site-home.webp",
          alt: "Accueil du site Overy, avec le nombre de joueurs en ligne.",
          caption: "Accueil, avec les joueurs en ligne",
        },
        {
          image: "images/overy-site-player.webp",
          alt: "Profil d’un joueur sur le site Overy : niveau, prestige, fortune, temps de jeu et métiers.",
          caption: "Profil d’un joueur (pseudo masqué)",
        },
      ],
    },
    details: [],
  },
  {
    id: "capstone",
    number: "03",
    name: "ARDus — Drone d’intervention d’urgence",
    category: "ROBOTIQUE / STATION SOL / CAPSTONE",
    role: "Interface de contrôle de mission · depuis septembre 2026",
    headline: "Suivre une mission de recherche, sans jamais piloter le drone.",
    description: "Un projet de fin d’études à cinq : un drone autonome qui cherche des victimes avec une caméra thermique. J’ai conçu et développé sa station sol, une application web pour planifier la recherche, vérifier le drone, suivre la mission et revoir le vol.",
    technologies: [
      "React",
      "Node.js",
      "WebSocket",
      "MAVLink",
      "ROS 2",
      "PX4",
      "Playwright"
    ],
    results: [
      [
        "33/33",
        "vérifications contre le logiciel PX4 en simulation"
      ],
      [
        "106",
        "vérifications de bout en bout dans un navigateur"
      ],
      [
        "3",
        "sources de données, une seule interface"
      ]
    ],
    challenges: [
      [
        "SÉCURITÉ",
        "Une interface qui ne pilote pas",
        "Un seul canal de commande vers le drone. L’interface garde seulement le retour et l’atterrissage d’urgence, confirmés en deux clics."
      ],
      [
        "FIABILITÉ",
        "Perdre la liaison sans perdre le drone",
        "Si la télémétrie se coupe, la mission continue. L’opérateur voit l’alerte, l’âge des données et la dernière position."
      ],
      [
        "INTÉGRATION",
        "Avancer sans attendre le matériel",
        "Un simulateur a permis de développer l’interface en parallèle du drone, avant de la valider contre PX4."
      ]
    ],
    details: [
      [
        "Mon rôle",
        "Exigences, maquettes et développement des 4 écrans : plan, pré-vol, suivi en direct et revue. J’ai aussi construit le simulateur et relevé 5 problèmes d’intégration entre sous-groupes."
      ],
      [
        "La suite",
        "Le branchement au vrai drone est prévu à la session d’hiver. Les détections montrées en démo sont encore simulées."
      ]
    ],
  },
];

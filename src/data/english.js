// French is the editorial source. Keep complete sentences together so that
// the English version can read naturally instead of translating word by word.
export const english = {
  "Un réseau Minecraft Bedrock composé de plusieurs serveurs reliés par un proxy, avec données partagées, matchmaking, boutique automatisée et outils d’administration.":
    "A Minecraft Bedrock network of servers connected through a proxy, with shared data, matchmaking, an automated store and administration tools.",
  "joueurs accueillis": "players welcomed",
  "joueurs simultanés au pic": "concurrent players at peak",
  "personnes dans l’équipe": "team members",
  "Cohérence des données": "Data consistency",
  "Sérialisation des écritures d’un même joueur et fusion des modifications concurrentes, avec MySQL comme source de vérité.":
    "Serializing writes for each player and merging concurrent changes, with MySQL as the source of truth.",
  "Performance temps réel": "Real-time performance",
  "Requêtes asynchrones, cache write-behind et regroupement des mises à jour pour ne pas bloquer la boucle de jeu.":
    "Asynchronous queries, write-behind caching and batched updates to keep the game loop responsive.",
  "Exploitation en production": "Production operations",
  "Livraison automatisée des achats, anti-cheat, gestion des erreurs et protection face à de véritables attaques DDoS.":
    "Automated purchase delivery, anti-cheat, error handling and protection against real DDoS attacks.",
  "J’ai piloté la roadmap, les mises en production et une équipe de plus de 50 développeurs, modélisateurs 3D et artistes. Le panel du staff, le bot Discord et les statistiques d’activité permettaient d’exploiter et de faire évoluer le réseau.":
    "I led the roadmap, production releases and a team of over 50 developers, 3D modelers and artists. The staff panel, Discord bot and activity analytics supported daily operations and the network’s development.",
  "Les débuts": "The beginnings",
  "Overy a commencé comme un serveur Minecraft quand j’avais 12 ou 13 ans. Avec la croissance de la communauté, il est devenu un produit dont j’assurais la direction et le développement.":
    "Overy started as a Minecraft server when I was 12 or 13. As the community grew, it became a product that I both led and developed.",
  "Produit et leadership": "Product and leadership",
  "Avec mon cofondateur Mehdi Semmar, nous avons rencontré des gestionnaires de complexes sportifs pour comprendre leurs problèmes de réservation, de paiement et d’organisation. Ces échanges ont conduit à une plateforme commune pour les joueurs et les complexes.":
    "With my co-founder Mehdi Semmar, we met sports facility managers to understand their booking, payment and scheduling challenges. Those conversations led to a shared platform for players and venues.",
  "Le prototype est devenu un produit composé d’un site web, d’une API et d’une application mobile. RZO Sports est aujourd’hui une entreprise incorporée, avec un modèle sans abonnement pour les complexes : des frais de service de 1 % sont ajoutés au prix payé par les joueurs.":
    "The prototype grew into a product with a website, an API and a mobile app. RZO Sports is now an incorporated company, with no subscription for venues: a 1% service fee is added to the price paid by players.",
  "Une app iOS et Android en développement avec React Native et Expo, sur la même API : découvrir les complexes, réserver et payer depuis son téléphone.":
    "An iOS and Android app in development with React Native and Expo, using the same API to explore venues, book and pay from a phone.",
  "Réservation et concurrence": "Bookings and concurrency",
  "Calcul des disponibilités et gestion des fuseaux horaires. La vérification et la confirmation partagent une transaction avec verrou sur le terrain pour empêcher les doubles réservations.":
    "Availability calculation and time-zone handling. Checking and confirming a slot share a transaction with a lock on the field to prevent double bookings.",
  "Tests de concurrence": "Concurrency tests",
  "Paiements distribués": "Distributed payments",
  "Préautorisations, partage des frais et webhooks Stripe vérifiés. Des clés d’idempotence permettent de réessayer une opération sans débiter deux fois.":
    "Preauthorizations, split payments and verified Stripe webhooks. Idempotency keys allow an operation to be retried without charging twice.",
  Idempotence: "Idempotency",
  "Sécurité et qualité": "Security and quality",
  "Permissions, JWT et OAuth2 encadrent les accès. Environ 300 tests JUnit et des tests de mutation vérifient les règles métier ; Docker et Nginx assurent le déploiement sur AWS EC2.":
    "Permissions, JWT and OAuth2 control access. Around 300 JUnit tests and mutation tests check business rules; Docker and Nginx support deployment on AWS EC2.",
  "connexion unique et transfert": "single connection and transfers",
  "Messagerie interserveurs": "Cross-server messaging",
  "Cache + accès asynchrones": "Cache + asynchronous access",
  "comptes · monnaie · grades · sanctions":
    "accounts · currency · ranks · sanctions",
  "Réseau de jeu": "Game network",
  "Achats, administration et communauté reliés au réseau.":
    "Purchases, administration and community connected to the network.",
  "ARDus — Drone d’intervention d’urgence": "ARDus — Emergency Response Drone",
  "ROBOTIQUE / INTERFACE DE MISSION / CAPSTONE": "ROBOTICS / MISSION CONTROL / CAPSTONE",
  "Interface de contrôle de mission · depuis septembre 2026": "Mission-control interface · since September 2026",
  "Piloter une mission de recherche là où le GPS ne passe plus.": "Running a search mission where GPS no longer reaches.",
  "Un projet de fin d’études mené à cinq : un drone de recherche et sauvetage conçu pour les sites sans GPS ni liaison radio fiable. Je conçois l’interface de contrôle de mission en React et son lien ROS 2 avec le contrôleur de vol PX4.":
    "A five-person capstone: a search-and-rescue drone built for sites without GPS or a reliable radio link. I am designing the React mission-control interface and its ROS 2 link to the PX4 flight controller.",
  "React · ROS 2": "React · ROS 2",
  "interface de mission": "mission interface",
  "En conception": "In design",
  "Conception de l’interface de contrôle de mission en React.": "Designing the React mission-control interface.",
  "Conception du lien ROS 2 entre l’interface et le contrôleur de vol PX4.": "Designing the ROS 2 link between the interface and the PX4 flight controller.",
  "Télémétrie qui signale les données périmées quand la liaison est coupée.": "Telemetry that flags stale data when the link drops.",
  "Depuis septembre 2026, notre équipe de cinq conçoit ARDus, un drone d’intervention d’urgence pour la recherche et le sauvetage dans des sites où le GPS et les communications radio ne sont pas fiables.":
    "Since September 2026, our team of five has been designing ARDus, an emergency response drone for search and rescue in sites where GPS and radio communications are unreliable.",
  "Mon rôle : le contrôle de mission": "My role: mission control",
  "Je conçois l’interface React qui permet de suivre et de piloter la mission, ainsi que son lien ROS 2 avec le contrôleur de vol PX4.":
    "I am designing the React interface used to follow and run the mission, and its ROS 2 link to the PX4 flight controller.",
  "Une interface honnête sur ce qu’elle sait": "An interface honest about what it knows",
  "Quand la liaison avec le drone se coupe, la télémétrie affichée est signalée comme périmée plutôt que présentée comme à jour. Le projet est en phase de conception.":
    "When the link to the drone drops, the telemetry on screen is flagged as stale instead of being shown as current. The project is in the design phase.",
  "Drone autonome — Capstone": "Autonomous Drone — Capstone",
  "ROBOTIQUE / COMMANDES DE VOL / SYSTÈMES EMBARQUÉS":
    "ROBOTICS / FLIGHT CONTROLS / EMBEDDED SYSTEMS",
  "Commandes de vol & intégration · depuis septembre 2026":
    "Flight controls & integration · since September 2026",
  "De la simulation au contrôle d’un drone autonome.":
    "From simulation to autonomous flight control.",
  "Un projet de fin d’études mené à cinq : un drone autonome combinant vision accélérée sur FPGA et imagerie thermique. Je suis responsable des commandes de vol, de la simulation et de leur intégration avec le Raspberry Pi 5.":
    "A five-person capstone project: an autonomous drone combining FPGA-accelerated vision and thermal imaging. I am responsible for flight controls, simulation and their integration with the Raspberry Pi 5.",
  "membres dans l’équipe": "team members",
  "simulation de vol SITL": "SITL flight simulation",
  "En cours": "In progress",
  "projet de fin d’études · 2026": "capstone project · 2026",
  "Responsabilité des commandes de vol et de la simulation PX4 en mode SITL dans Gazebo.":
    "Responsible for flight controls and PX4 SITL simulation in Gazebo.",
  "Intégration MAVLink / ROS 2 avec le Raspberry Pi 5 embarqué.":
    "MAVLink / ROS 2 integration with the onboard Raspberry Pi 5.",
  "Travail au sein d’une équipe de cinq sur un drone intégrant vision accélérée sur FPGA et imagerie thermique.":
    "Working on a five-person team’s drone with FPGA-accelerated vision and thermal imaging.",
  "Le projet": "The project",
  "Depuis septembre 2026, notre équipe de cinq travaille sur un drone autonome dans le cadre du capstone en génie informatique. Le projet associe commandes de vol, vision accélérée sur FPGA et imagerie thermique.":
    "Since September 2026, our team of five has been working on an autonomous drone for our Computer Engineering capstone. The project combines flight controls, FPGA-accelerated vision and thermal imaging.",
  "Mon rôle : commandes et simulation": "My role: controls and simulation",
  "Je suis responsable des commandes de vol et de la simulation avec PX4 SITL dans Gazebo. Cet environnement permet de travailler sur le comportement du drone en simulation avant les essais physiques.":
    "I am responsible for flight controls and simulation using PX4 SITL in Gazebo. This environment lets us work on the drone’s behaviour in simulation before physical testing.",
  "L’intégration embarquée": "Onboard integration",
  "Mon périmètre comprend les échanges MAVLink / ROS 2 avec le Raspberry Pi 5. Le travail d’intégration relie la partie vol aux autres sous-systèmes développés par l’équipe. Le projet est en cours de développement.":
    "My scope includes MAVLink / ROS 2 communication with the Raspberry Pi 5. Integration connects flight controls with the other subsystems developed by the team. The project is currently in development.",
  "Robotique, simulation et systèmes embarqués.":
    "Robotics, simulation and embedded systems.",
  "Illustration du réseau Overy : un proxy relie le lobby, les mini-jeux et les modes de jeu à des données MySQL partagées.":
    "Illustration of the Overy network: a proxy connects the lobby, minigames and game modes with shared MySQL data.",
  "MINI-JEUX": "MINIGAMES",
  "MODES DE JEU": "GAME MODES",
  "données partagées": "shared data",
  "Un univers de jeu. Tout un système derrière.":
    "A gaming world. A whole system behind it.",
  "Illustration du réseau multi-serveurs":
    "Illustration of the multi-server network",
  "Étudiant en génie informatique à uOttawa et cofondateur de RZO Sports. Du backend Java à une plateforme multijoueur monétisée, je construis des produits et les fais vivre en production.":
    "Computer Engineering student at uOttawa and RZO Sports co-founder. From Java backend development to a monetized multiplayer platform, I build products and run them in production.",
  "GÉNIE INFORMATIQUE · UOTTAWA": "COMPUTER ENGINEERING · UOTTAWA",
  "Du logiciel concret.": "Real-world software.",
  "Produit full-stack. Backend en production.":
    "Full-stack products. Backend in production.",
  "Données, automatisation et IA locale.": "Data, automation and local AI.",
  "Et deux sites vitrines en complément.": "Plus two showcase websites.",
  "Voir l’étude de cas": "View case study",
  "AUTRES RÉALISATIONS / SITES VITRINES": "MORE WORK / SHOWCASE WEBSITES",
  "J’étudie le génie informatique à l’Université d’Ottawa, avec l’option gestion et entrepreneuriat. J’aime relier la technique à un besoin réel, puis suivre le produit au-delà de sa première version.":
    "I study Computer Engineering at the University of Ottawa, with the Management and Entrepreneurship option. I enjoy connecting technology to real needs and taking a product beyond its first release.",
  "Overy m’a appris à développer et exploiter une plateforme avec une communauté et une équipe. Au CECCE, j’ai contribué à une base de code existante, aux pipelines de données et à l’optimisation d’une application Java. À AAC, j’ai rendu des pipelines fiables et testés sur des données protégées du gouvernement fédéral. Avec RZO Sports, je poursuis cette démarche comme cofondateur et développeur full-stack.":
    "Overy taught me to build and operate a platform with a community and a team. At CECCE, I contributed to an existing codebase, data pipelines and Java application optimization. At AAFC, I made data pipelines reliable and tested, on protected federal government data. At RZO Sports, I continue this work as a co-founder and full-stack developer.",
  "BACKEND / PRODUIT EN PRODUCTION": "BACKEND / PRODUCT IN PRODUCTION",
  "Fondateur & développeur principal": "Founder & Lead Developer",
  "D’un serveur Minecraft à une plateforme multijoueur monétisée.":
    "From a Minecraft server to a monetized multiplayer platform.",
  "J’ai fondé, développé et exploité Overy : un serveur Minecraft avec ses plugins, ses services backend, sa base de données et sa boutique. Je coordonnais l’équipe et utilisais les données d’activité pour faire évoluer le produit et ses offres.":
    "I founded, built and operated Overy: a Minecraft server with custom plugins, backend services, a database and a storefront. I coordinated the team and used activity data to guide the product and its offerings.",
  "Des milliers": "Thousands",
  "d’utilisateurs accueillis": "of users served",
  "5 chiffres": "Five figures",
  "de chiffre d’affaires cumulé": "in cumulative revenue",
  "Top 7 mondial": "Top 7 worldwide",
  "atteint dans son segment": "reached within its segment",
  "Plugins Java, services backend PHP et Node.js, conception et maintenance de la base MySQL.":
    "Java plugins, PHP and Node.js backend services, and MySQL database design and maintenance.",
  "Boutique Tebex et outils statistiques pour analyser les achats et orienter les offres.":
    "Tebex storefront and analytics tools to understand purchases and shape product offerings.",
  "Pilotage de la roadmap, revues de code et déploiements avec les développeurs et designers.":
    "Led the roadmap, code reviews and deployments with developers and designers.",
  "Construire pour des joueurs": "Building for players",
  "Overy a commencé comme un projet de serveur Minecraft. Avec la croissance de la communauté, il fallait attirer et fidéliser les joueurs, développer des fonctionnalités, gérer les achats et corriger les problèmes techniques. J’assurais la direction du produit autant que son développement, dans un environnement utilisé au quotidien.":
    "Overy began as a Minecraft server project. As the community grew, it required attracting and retaining players, developing features, managing purchases and fixing technical issues. I handled both product direction and development in a service people used every day.",
  "Relier les composants techniques": "Connecting the technical components",
  "J’ai développé des plugins Java et des services backend en PHP et Node.js. Je concevais et maintenais la base MySQL pour organiser les données des utilisateurs, des fonctionnalités et des achats. Chaque évolution demandait de préserver la cohérence de ces composants et de l’expérience de jeu.":
    "I developed Java plugins and backend services in PHP and Node.js. I designed and maintained the MySQL database to organize user, feature and purchase data. Each change required keeping these components and the gameplay experience consistent.",
  "Utiliser les données pour décider": "Using data to make decisions",
  "J’ai créé et utilisé des outils statistiques pour analyser les achats et l’activité des utilisateurs. Ces observations m’aidaient à repérer les produits et fonctionnalités qui suscitaient de l’intérêt, à adapter les offres de la boutique et à prioriser le développement. C’était ma première utilisation concrète de l’analyse de données dans un projet entrepreneurial.":
    "I built and used analytics tools to understand purchases and user activity. These observations helped me identify popular products and features, adjust store offerings and prioritize development. This was my first practical use of data analysis in an entrepreneurial project.",
  "Organiser la boutique et les offres":
    "Managing the storefront and its offerings",
  "J’ai mis en place et administré la boutique sur Tebex : organisation des produits, suivi des achats et évolution des offres à partir des résultats observés. Le chiffre d’affaires cumulé à cinq chiffres reliait directement mes décisions techniques et produit à une activité commerciale.":
    "I set up and managed the Tebex storefront: organizing products, tracking purchases and adjusting offerings based on observed results. Five-figure cumulative revenue connected my technical and product decisions directly to a commercial operation.",
  "Faire évoluer un service en production": "Evolving a service in production",
  "Je définissais les priorités, répartissais les tâches entre développeurs et designers et révisais le code avant les mises à jour. En production, je surveillais le fonctionnement du service et traitais les problèmes après déploiement, en tenant compte de la stabilité, des erreurs et de la cohérence des données.":
    "I set priorities, assigned tasks to developers and designers, and reviewed code before updates. In production, I monitored the service and addressed issues after deployment, paying attention to stability, errors and data consistency.",
  "Des résultats et une responsabilité concrète":
    "Results and real responsibility",
  "Overy a accueilli des milliers d’utilisateurs et atteint le top 7 mondial dans son segment. J’y ai appris à suivre tout le cycle de vie d’un produit : développer, tester, déployer, maintenir et décider à partir des données. Cette expérience a renforcé mon intérêt pour le backend, l’ingénierie des données et le travail d’équipe.":
    "Overy served thousands of users and reached the top 7 worldwide in its segment. It taught me to work across a product’s entire lifecycle: building, testing, deploying, maintaining and making decisions based on data. This experience strengthened my interest in backend development, data engineering and teamwork.",
  "Voir la boutique": "Visit the store",
  "Fiche publique du serveur": "Public server listing",
  "Capture mobile de la boutique Overy sur Tebex : présentation des OveryCoins et offre de 500 pièces.":
    "Mobile screenshot of the Overy store on Tebex: OveryCoins introduction and a 500-coin package.",
  "Une boutique reliée à l’expérience de jeu.":
    "A storefront connected to the game experience.",
  "Les joueurs achètent des OveryCoins sur la boutique Tebex, puis les utilisent en jeu pour obtenir des grades, des clés et des éléments de personnalisation. La boutique annonce une livraison automatique sur le serveur à partir du pseudo renseigné.":
    "Players buy OveryCoins through the Tebex store, then use them in-game for ranks, keys and customization. The store describes automatic delivery to the server using the player name entered at purchase.",
  "Boutique Tebex · capture mobile du 17 septembre 2026":
    "Tebex store · mobile screenshot taken September 17, 2026",
  "Agrandir la capture de la boutique Overy":
    "Enlarge the Overy store screenshot",
  "LE PRODUIT EN IMAGES": "A LOOK AT THE PRODUCT",
  "Cliquer sur la capture pour l’agrandir":
    "Click the screenshot to enlarge it",
  "DATA / AUTOMATISATION / IA LOCALE": "DATA / AUTOMATION / LOCAL AI",
  "Projet personnel · développement full-stack":
    "Personal project · full-stack development",
  "Transformer des sources dispersées en installations qualifiées.":
    "Turning scattered sources into qualified facilities.",
  "Une plateforme de prospection qui identifie, enrichit et qualifie des installations sportives à partir de Google Places, d’OpenStreetMap et de sources web publiques.":
    "A prospecting platform that identifies, enriches and qualifies sports facilities using Google Places, OpenStreetMap and public web sources.",
  "Des centaines": "Hundreds",
  "d’installations identifiées et qualifiées":
    "of facilities identified and qualified",
  "classification par IA locale": "local AI classification",
  "Validation humaine": "Human review",
  "depuis l’interface React": "through the React interface",
  "Collecte et enrichissement depuis les API géographiques et les sources web publiques.":
    "Collected and enriched data from geographic APIs and public web sources.",
  "Pipeline de déduplication, score de confiance et classification avec Ollama.":
    "Built a pipeline for deduplication, confidence scoring and classification with Ollama.",
  "Validation des résultats, export CSV et génération de courriels de prise de contact personnalisés.":
    "Enabled result validation, CSV export and personalized outreach email generation.",
  "Identifier des installations pertinentes sans refaire manuellement les mêmes recherches. J’ai construit une plateforme qui rassemble les informations de plusieurs sources pour faciliter la qualification et préparer la prise de contact.":
    "Identify relevant facilities without repeating the same manual searches. I built a platform that brings together information from multiple sources to support qualification and prepare outreach.",
  "De la collecte à la qualification": "From collection to qualification",
  "Le pipeline combine Google Places, OpenStreetMap et des sources web publiques. La déduplication rapproche les résultats, un score de confiance aide à les qualifier et une classification locale avec Ollama filtre les installations pertinentes.":
    "The pipeline combines Google Places, OpenStreetMap and public web sources. Deduplication reconciles results, confidence scoring supports qualification, and local classification with Ollama filters relevant facilities.",
  "Un résultat exploitable": "Actionable results",
  "Une interface React permet de valider les résultats, de les exporter en CSV et de générer des courriels personnalisés. Node.js et Express composent la stack backend. Le projet relie collecte de données, automatisation et contrôle humain dans un même outil.":
    "A React interface lets users validate results, export them as CSV and generate personalized emails. Node.js and Express make up the backend stack. The project brings data collection, automation and human review into one tool.",
  "9 mois au sein d’une équipe technique": "9 months within a technical team",
  "CONTRIBUTION CONCRÈTE / OPTANIA": "A CONCRETE CONTRIBUTION / OPTANIA",
  "Consulter les résultats, sans tout recalculer.":
    "Read the results without rerunning everything.",
  "Pour Optania, une application interne de contrôle des données, j’ai développé un cache Java et optimisé des traitements SQL. Les derniers résultats pouvaient être consultés sans relancer systématiquement les calculs, avec la date de dernière actualisation et une option de recalcul à la demande.":
    "For Optania, an internal data-checking application, I developed a Java cache and optimized SQL processing. Users could view the latest results without rerunning every calculation, see when they were last refreshed and request a new calculation when needed.",
  "Approfondir mon stage au CECCE": "A closer look at my CECCE internship",
  "Pipelines, optimisation & résolution de problèmes":
    "Pipelines, optimization & problem solving",
  "01 / DU BESOIN À LA DONNÉE VALIDÉE":
    "01 / FROM REQUIREMENTS TO VALIDATED DATA",
  "Des composants intégrés à un pipeline d’équipe.":
    "Components within a shared data pipeline.",
  "Ma contribution portait sur l’extraction, la préparation, la validation et le dépannage des données. Mes fonctions s’intégraient à l’architecture globale réalisée par l’équipe.":
    "My contribution focused on extracting, preparing, validating and troubleshooting data. The functions I developed were components of the broader architecture built by the team.",
  "Comprendre le besoin": "Understand the requirement",
  "Identifier les données nécessaires, leur structure et le résultat attendu avec l’équipe.":
    "Identify the required data, its structure and the expected result with the team.",
  "Préparer la requête SQL": "Prepare the SQL query",
  "Développer ou adapter la requête qui extrait les données pertinentes des systèmes internes.":
    "Develop or adapt a query to extract the relevant data from internal systems.",
  "Intégrer la fonction Python": "Integrate the Python function",
  "Suivre le modèle commun de l’équipe pour faciliter la maintenance et la révision du composant.":
    "Follow the team’s shared pattern to make the component easier to maintain and review.",
  "Exécuter dans Microsoft Fabric": "Run in Microsoft Fabric",
  "Récupérer et préparer les données avant leur chargement dans l’environnement analytique.":
    "Retrieve and prepare data before loading it into the analytics environment.",
  "Valider et investiguer": "Validate and investigate",
  "Comparer les résultats aux attentes et rechercher les écarts dans le Python, le SQL ou les données sources.":
    "Compare results against expectations and trace discrepancies through Python, SQL or the source data.",
  "Faire réviser et intégrer": "Review and integrate",
  "Versionner dans Azure DevOps, intégrer les commentaires et participer au chargement dans un Lakehouse ou un entrepôt de données.":
    "Version code in Azure DevOps, incorporate feedback and contribute to loading data into a Lakehouse or data warehouse.",
  "02 / OPTIMISATION D’OPTANIA": "02 / OPTIMIZING OPTANIA",
  "Réutiliser les résultats. Garder le contrôle sur leur fraîcheur.":
    "Reuse results. Stay in control of their freshness.",
  "Le problème observé": "The observed problem",
  "Certains contrôles relançaient de nombreux traitements SQL, qui pouvaient prendre environ 10 à 15 minutes, même lorsque des résultats récents avaient déjà été calculés.":
    "Some checks reran numerous SQL operations that could take approximately 10 to 15 minutes, even when recent results had already been calculated.",
  "Mon intervention": "My contribution",
  "Optimiser une partie de la logique SQL et développer un cache Java des derniers résultats, avec une indication de la dernière actualisation et un recalcul déclenché volontairement par l’utilisateur.":
    "Optimize part of the SQL logic and develop a Java cache of the latest results, displaying the last refresh time and letting the user explicitly trigger a recalculation.",
  "Le résultat": "The outcome",
  "Une consultation plus réactive des résultats disponibles et moins de traitements redondants. L’utilisateur conservait la possibilité de demander des données actualisées lorsque nécessaire.":
    "More responsive access to available results and fewer redundant operations. Users retained the ability to request refreshed data whenever needed.",
  "03 / INVESTIGUER AVANT DE CONCLURE": "03 / INVESTIGATE BEFORE CONCLUDING",
  "Quand l’anomalie vient des données sources.":
    "When the issue comes from the source data.",
  "Face à des résultats inattendus, j’ai reproduit l’anomalie, revérifié la logique Python, examiné la requête SQL et comparé les résultats intermédiaires. En présentant mes recherches à un ingénieur, nous avons identifié un écart provenant des données sources.":
    "When results did not match expectations, I reproduced the issue, rechecked the Python logic, examined the SQL query and compared intermediate results. After I shared my investigation with an engineer, we identified a discrepancy originating in the source data.",
  "J’en ai retenu l’importance de documenter mes essais, de distinguer un défaut de code d’un problème de qualité des données et de solliciter un collègue quand le problème dépasse mon composant.":
    "This taught me to document my attempts, distinguish code defects from data-quality issues and involve a colleague when the problem extends beyond my component.",
  "Une méthode de travail que je garde aujourd’hui":
    "A way of working I still use today",
  "Comprendre le besoin, respecter les conventions d’une base de code existante, expliquer mes choix, intégrer les retours de revue et refaire les validations avant l’intégration. Ce stage m’a appris à conjuguer autonomie et collaboration avec des développeurs et des ingénieurs.":
    "Understand the requirement, follow an existing codebase’s conventions, explain my decisions, incorporate review feedback and validate again before integration. This internship taught me to balance independence with collaboration alongside developers and engineers.",
  Expérience: "Experience",
  "02 / EXPÉRIENCE PROFESSIONNELLE": "02 / PROFESSIONAL EXPERIENCE",
  "03 / MA FAÇON DE TRAVAILLER": "03 / HOW I WORK",
  "04 / LA SUITE S’ÉCRIT ENSEMBLE": "04 / LET’S BUILD WHAT’S NEXT",
  "Au sein d’une équipe.": "Working with a team.",
  "Sur des besoins réels.": "Solving real needs.",
  "Développement logiciel, données": "Software development, data",
  "et amélioration d’outils internes.": "and better internal tools.",
  "Mai 2025": "May 2025",
  "Janvier 2026": "January 2026",
  "Le CECCE": "About CECCE",
  "STAGE / DÉVELOPPEMENT LOGICIEL & DONNÉES":
    "INTERNSHIP / SOFTWARE DEVELOPMENT & DATA",
  "Stagiaire en développement logiciel": "Software Developer Intern",
  "Contribuer à des données fiables et à des applications internes plus réactives, dans un environnement de développement collaboratif.":
    "Contributing to reliable data and more responsive internal applications in a collaborative development environment.",
  "Pipelines de données": "Data pipelines",
  "Contribution à des pipelines Python et SQL dans Microsoft Fabric pour extraire, préparer et centraliser les données de systèmes internes.":
    "Contributed to Python and SQL pipelines in Microsoft Fabric to extract, prepare and centralize data from internal systems.",
  "Qualité et validation": "Quality and validation",
  "Contrôle des données, comparaison aux résultats attendus et investigation des anomalies avant leur chargement dans un Lakehouse ou un entrepôt de données.":
    "Checked data quality, compared results against expected outputs and investigated anomalies before loading data into a Lakehouse or data warehouse.",
  "Développement en équipe": "Collaborative development",
  "Développement de fonctions Python et adaptation de requêtes SQL selon les pratiques de l’équipe, avec gestion des versions, revue et validation dans Azure DevOps.":
    "Developed Python functions and adapted SQL queries following team practices, with version control, code review and validation in Azure DevOps.",
  "Performance applicative": "Application performance",
  "Optimisation de traitements SQL et développement d’un mécanisme de cache Java avec actualisation des résultats pour améliorer la réactivité d’une application interne.":
    "Optimized SQL processing and developed a Java caching mechanism with result refresh logic to improve an internal application’s responsiveness.",
  "Technologies utilisées pendant le stage":
    "Technologies used during the internship",
  "Aller au contenu": "Skip to content",
  "Azzam El Kettani, accueil": "Azzam El Kettani, home",
  "Navigation principale": "Main navigation",
  "Langue du site": "Website language",
  "Fermer le menu": "Close menu",
  "Ouvrir le menu": "Open menu",
  "Les projets": "Selected work",
  "À propos": "About",
  Discutons: "Let’s talk",
  "DÉVELOPPEUR FULL-STACK": "FULL-STACK DEVELOPER",
  "Ouvert aux opportunités": "Open to opportunities",
  "Du code.": "Code.",
  "Du sens.": "Purpose.",
  "De l’impact.": "Impact.",
  "Moi, c’est": "I’m",
  "Développeur full-stack et cofondateur de RZO Sports. Je construis des expériences web soignées et des produits qui rapprochent les gens.":
    "Full-stack developer and RZO Sports co-founder. I build thoughtful web experiences and products that bring people together.",
  "Explorer mes projets": "Explore my work",
  "01 / PROJETS SÉLECTIONNÉS": "01 / SELECTED WORK",
  "Trois projets.": "Three projects.",
  "Trois intentions.": "Three purposes.",
  "Un produit au service du sport.": "A product built around sport.",
  "Deux présences web singulières.": "Two distinct web experiences.",
  "La même attention à l’expérience.": "The same care for the experience.",
  "PROJET PHARE": "FEATURED PROJECT",
  "01 / WEB · MOBILE · API": "01 / WEB · MOBILE · API",
  "Le sport nous rassemble.": "Sport brings us together.",
  "La technologie": "Technology",
  "crée le lien.": "makes the connection.",
  "Les joueurs réservent un terrain, remplissent leur partie et partagent les frais. Les complexes sportifs d’Ottawa–Gatineau gèrent agenda, équipe et paiements, sans abonnement. Un site, une API et une app mobile.":
    "Players book a court or field, fill their game and split the cost. Sports venues across Ottawa–Gatineau run their schedule, staff and payments with no subscription. One website, one API and a mobile app.",
  "Découvrir RZO": "Discover RZO",
  "L’histoire du projet": "The story behind it",
  "Un terrain de football, au cœur de l’expérience sportive RZO":
    "A soccer field at the heart of the RZO sports experience",
  "LE MÊME TERRAIN.": "ONE SHARED FIELD.",
  "DE NOUVELLES RENCONTRES.": "NEW CONNECTIONS.",
  "COFONDATEUR & DÉVELOPPEUR FULL-STACK": "CO-FOUNDER & FULL-STACK DEVELOPER",
  "Plus qu’un projet": "More than a",
  "de programmation.": "coding project.",
  "Un problème réel.": "A real problem.",
  "Deux cofondateurs.": "Two co-founders.",
  "Une entreprise incorporée.": "An incorporated company.",
  "Notre ambition : révolutionner la façon de vivre le sport et de créer du lien à Ottawa–Gatineau.":
    "Our ambition: transform how people play sports and build community in Ottawa–Gatineau.",
  "J’ai cofondé RZO Sports avec mon ami Mehdi Semmar à partir d’un constat simple : les joueurs et les centres sportifs avaient besoin d’un même espace pour se retrouver, réserver et organiser le jeu.":
    "I co-founded RZO Sports with my friend Mehdi Semmar around a simple observation: players and sports venues needed one place to connect, book and organize games.",
  "Nous avons rencontré des gestionnaires, au téléphone et sur place. Certains fonctionnaient encore par courriel, d’autres avec des outils peu adaptés. Ces échanges ont guidé la création d’un premier produit, testé auprès de vrais utilisateurs.":
    "We spoke with venue managers over the phone and in person. Some still relied on email; others were working with tools that did not meet their needs. Those conversations shaped our first product, tested with real users.",
  "Le premier prototype est devenu un vrai produit : une réservation pensée d’abord pour le joueur, un logiciel de gestion complet pour les complexes et un modèle simple. Les complexes ne paient aucun abonnement ; des frais de service de 1 % s’ajoutent au prix payé par les joueurs.":
    "The first prototype has grown into a real product: booking designed around the player, complete management software for venues and a simple model. Venues pay no subscription; a 1% service fee is added to the price players pay.",
  "Je m’investis dans ce projet sur la durée, de la réflexion produit au développement full-stack. Aujourd’hui, RZO Sports Inc. est une entreprise incorporée, et nous développons notre réseau de centres partenaires, une rencontre à la fois.":
    "I’m committed to this project for the long term, from product thinking to full-stack development. RZO Sports Inc. is now an incorporated company, and we are growing our network of venue partners, one conversation at a time.",
  "0 $": "$0",
  "applications : site web, API et app mobile":
    "applications: website, API and mobile app",
  "d’abonnement pour les complexes, 1 % de frais de service":
    "subscription for venues, 1% service fee",
  "permissions pour déléguer au personnel d’un complexe":
    "permissions to delegate work to venue staff",
  "plateforme, courriels et documents légaux bilingues":
    "bilingual platform, emails and legal documents",
  "De l’idée au modèle d’affaires": "From idea to business model",
  "Accélérateur de l’Université d’Ottawa : étude de marché, plan d’affaires et identité de marque.":
    "University of Ottawa accelerator: market research, business planning and brand identity.",
  "Au concours de pitch": "At the pitch competition",
  "Deuxième place sur 40 équipes, devant un jury de quatre investisseurs.":
    "Second place out of 40 teams, pitching to a panel of four investors.",
  "Le produit face à son public": "Putting the product out there",
  "Présentation de RZO et échanges avec d’autres personnes qui construisent leurs entreprises.":
    "A live RZO demo and conversations with fellow founders and builders.",
  "DU CONCEPT AU PRODUIT": "FROM CONCEPT TO PRODUCT",
  "La nouvelle interface de RZO Sports, en ligne.":
    "The new RZO Sports interface, live.",
  "Agrandir la capture": "Enlarge screenshot",
  "Page d’accueil de RZO Sports : réserver un terrain, rejoindre ou créer une partie, puis choisir son sport.":
    "RZO Sports homepage: book a field, join or create a game, then pick a sport.",
  "01 / ACCUEIL JOUEURS · RZOSPORTS.COM":
    "01 / PLAYER HOMEPAGE · RZOSPORTS.COM",
  "Page RZO pour les complexes : tableau de bord et notifications de nouvelle demande, réservation garantie et partie complète.":
    "RZO for venues page: dashboard with new request, guaranteed booking and full game notifications.",
  "02 / L’OFFRE POUR LES COMPLEXES": "02 / THE OFFER FOR VENUES",
  "Agenda hebdomadaire des réservations d’un complexe de démonstration, avec les réservations par terrain.":
    "Weekly booking calendar of a demo venue, with bookings per field.",
  "03 / AGENDA D’UN COMPLEXE (DONNÉES DE DÉMO)":
    "03 / VENUE CALENDAR (DEMO DATA)",
  "APP MOBILE · iOS & ANDROID": "MOBILE APP · iOS & ANDROID",
  "Écran de l’app mobile RZO Sports": "RZO Sports mobile app screen",
  "L’app mobile, en route vers les stores.":
    "The mobile app, on its way to the stores.",
  "Une app iOS et Android pour les joueurs, construite avec React Native, Expo et TypeScript sur la même API que le site. On l’explore sans compte, on réserve et on paie avec Stripe, on se connecte avec Google, et on retrouve la carte des complexes, les avis et les parties à rejoindre. Elle est annoncée sur le site, sortie prévue sur l’App Store et Google Play.":
    "An iOS and Android app for players, built with React Native, Expo and TypeScript on the same API as the website. Browse without an account, book and pay with Stripe, sign in with Google, and find the venue map, reviews and games to join. Announced on the website, with an App Store and Google Play release planned.",
  "Jeton JWT conservé dans le trousseau du téléphone, plutôt que le cookie HttpOnly du web":
    "JWT kept in the phone’s secure keychain instead of the web’s HttpOnly cookie",
  "Formulaire de paiement Stripe natif, qui enregistre la carte pour la préautorisation":
    "Native Stripe payment sheet that saves the card for the pre-authorization",
  "QR code d’entrée pour les joueurs et scanner pour l’accueil des complexes, en cours d’intégration":
    "Entry QR codes for players and a front-desk scanner for venues, being integrated",
  "Explorer : sports et complexes d’Ottawa–Gatineau":
    "Explore: sports and venues in Ottawa–Gatineau",
  "Parties à venir et prix par joueur": "Upcoming games and price per player",
  "Créneaux libres d’un terrain": "A field’s open slots",
  "L’aventure racontée par Mehdi, mon cofondateur":
    "The story in my co-founder Mehdi’s words",
  "Sous le capot de RZO": "Under the hood of RZO",
  "Architecture, choix techniques & qualité":
    "Architecture, engineering decisions & quality",
  "Architecture RZO": "RZO architecture",
  "Site web & app mobile": "Website & mobile app",
  "API & règles métier": "API & business logic",
  "Données persistantes": "Persistent data",
  "Paiements & images": "Payments & images",
  "Décrit à partir du code des trois dépôts, privés, de RZO Sports. Visite technique possible en entretien.":
    "Documented from the code of RZO Sports’ three private repositories. Happy to walk through it in an interview.",
  "Voir l’offre pour les complexes": "See the offer for venues",
  "SITES VITRINES / DÉVELOPPEMENT STATIQUE":
    "BUSINESS WEBSITES / STATIC DEVELOPMENT",
  "Des univers qui": "Distinct identities.",
  "font la différence.": "Thoughtfully built.",
  "Identité visuelle, contenu et parcours.":
    "Visual identity, content and user journeys.",
  "Des sites légers, avec des interactions ciblées":
    "Lightweight sites with purposeful interactions",
  "et des services de réservation externes.": "and external booking services.",
  "02 / MA FAÇON DE TRAVAILLER": "02 / HOW I WORK",
  "Penser au-delà": "Thinking beyond",
  "de l’écran.": "the screen.",
  "J’aime comprendre ce qu’une personne cherche à accomplir, puis construire le chemin le plus clair pour y arriver.":
    "I like understanding what someone is trying to achieve, then building the clearest path to get there.",
  "Un site de restaurant, l’identité d’un salon ou une plateforme sportive : chaque projet demande ses propres choix. J’accorde autant d’attention à la lisibilité d’une interface qu’à la structure du code qui la fait fonctionner.":
    "A restaurant website, a salon’s identity or a sports platform: every project calls for its own decisions. I care as much about making an interface easy to understand as I do about the code behind it.",
  "Je souhaite rejoindre une équipe où je peux contribuer à des produits utiles, apprendre au contact d’autres développeurs et prendre des responsabilités concrètes.":
    "I’m looking to join a team where I can contribute to useful products, learn from other developers and take on meaningful responsibilities.",
  "Faisons connaissance sur LinkedIn": "Let’s connect on LinkedIn",
  "Soigner l’interface": "Craft the interface",
  "React, JavaScript, HTML et CSS. Des parcours responsives, une hiérarchie claire et une attention au clavier.":
    "React, JavaScript, HTML and CSS. Responsive journeys, clear hierarchy and attention to keyboard navigation.",
  "Structurer le produit": "Structure the product",
  "Java, Spring Boot, API REST et MySQL. Relier l’expérience utilisateur à une logique métier cohérente.":
    "Java, Spring Boot, REST APIs and MySQL. Connecting the user experience to consistent business logic.",
  "Partir du besoin": "Start with the need",
  "Comprendre le contexte, choisir les bons outils et améliorer le produit à partir de situations concrètes.":
    "Understand the context, choose the right tools and improve the product around real situations.",
  "03 / LA SUITE S’ÉCRIT ENSEMBLE": "03 / LET’S BUILD WHAT’S NEXT",
  "À l’écoute d’opportunités": "Open to opportunities",
  "Du concret.": "Real things.",
  Ensemble: "Together",
  "Vous cherchez un développeur impliqué,": "Looking for a committed developer",
  "avec le goût du produit et du travail soigné ?":
    "who cares about the product and the details?",
  "Parlons de votre équipe.": "Let’s talk about your team.",
  "Me contacter": "Get in touch",
  "Voir mon CV": "View my resume",
  CV: "Resume",
  "Conçu avec intention. Développé avec soin.":
    "Designed with purpose. Developed with care.",
  "Retour en haut": "Back to top",
  "Voir le site": "Visit website",
  "nouvel onglet": "new tab",
  "Code source": "Source code",
  "Dans les coulisses du projet": "Behind the project",
  "Réserver en quelques clics": "Book in a few clicks",
  "Recherche par sport et par proximité, seulement les créneaux vraiment libres, paiement par carte, Apple Pay, Google Pay ou Link, et alertes hebdomadaires de disponibilités.":
    "Search by sport and distance, only truly open slots, pay by card, Apple Pay, Google Pay or Link, and weekly availability alerts.",
  "Remplir sa partie": "Fill your game",
  "Parties publiques ou privées, demandes de participation et partage des frais : chacun voit et paie sa part, avec un prix par joueur affiché avant de rejoindre.":
    "Public or private games, join requests and cost splitting: everyone sees and pays their own share, with a per-player price shown before joining.",
  "Payer seulement ce qui est joué": "Pay only for what is played",
  "Les cartes sont préautorisées six jours avant la partie et débitées après. Annulation ou départ tardif suivent la politique du complexe, connue dès la réservation.":
    "Cards are pre-authorized six days before the game and charged afterwards. Cancellations and late leaves follow the venue’s policy, shown at booking.",
  "Gérer son complexe": "Run your venue",
  "Agenda hebdomadaire, réservations au comptoir, clients réguliers sur plages récurrentes, approbation manuelle ou automatique des demandes.":
    "Weekly calendar, front-desk bookings, regulars on recurring slots, and manual or automatic approval of requests.",
  "Fixer ses règles": "Set your own rules",
  "Plages horaires, pas de temps, durées permises, délais, temps de nettoyage et fermetures. Rôles sur mesure et plusieurs complexes par compte.":
    "Opening hours, time steps, allowed durations, lead times, cleanup time and closures. Custom roles and several venues per account.",
  "Piloter et encaisser": "Track and get paid",
  "Taux d’occupation, revenu par heure, heures de pointe et projections. Versements Stripe Connect, taxes de vente par complexe et courriels automatiques.":
    "Occupancy rate, revenue per hour, peak hours and projections. Stripe Connect payouts, per-venue sales tax and automated emails.",
  "Deux clients, une même API": "Two clients, one API",
  "Le site React sépare les espaces joueur, complexe et administration, avec des appels réseau isolés dans des modules API. L’app React Native réutilise les mêmes routes : le serveur accepte un cookie HttpOnly sur le web et un jeton Bearer sur mobile.":
    "The React website separates the player, venue and admin workspaces, with network calls isolated in API modules. The React Native app reuses the same routes: the server accepts an HttpOnly cookie on the web and a Bearer token on mobile.",
  "Un moteur de réservation": "A booking engine",
  "Les disponibilités combinent horaires récurrents, fermetures, délais et temps de nettoyage. Les règles hebdomadaires restent sur l’heure locale du complexe, même lors des changements d’heure, et les demandes concurrentes sur un même créneau sont annulées automatiquement.":
    "Availability combines recurring hours, closures, lead times and cleanup time. Weekly rules stay on the venue’s local clock, even across daylight saving changes, and competing requests for the same slot are cancelled automatically.",
  "Des paiements par préautorisation": "Payments by pre-authorization",
  "Plutôt que débiter puis rembourser, le serveur pose une empreinte sur chaque carte, puis la capture ou la libère. Verrous sur la part de chaque joueur, protection contre le double débit, nouvelles tentatives lors d’une panne de Stripe et reçus par courriel.":
    "Instead of charging and refunding, the server places a hold on each card, then captures or releases it. Locks on each player’s share, protection against double charges, retries during Stripe outages and email receipts.",
  "Des accès et des permissions": "Access and permissions",
  "Spring Security, JWT et connexion Google OAuth2. Les services vérifient la propriété des ressources, et chaque rôle d’un complexe choisit parmi 20 permissions : la réception peut réserver sans voir les revenus.":
    "Spring Security, JWT and Google OAuth2 sign-in. Services check resource ownership, and each venue role picks from 20 permissions: the front desk can book without seeing revenue.",
  "Une entreprise qui respecte ses obligations":
    "A company that meets its obligations",
  "Consentements horodatés et versionnés, entente de partenariat exigée avant de gérer un complexe, suppression de compte anonymisée et déclaration des taxes de vente, en tenant compte de la LPRPDE et de la Loi 25 du Québec.":
    "Timestamped, versioned consent records, a partner agreement required before managing a venue, anonymized account deletion and sales tax declarations, with PIPEDA and Québec’s Law 25 in mind.",
  Consentements: "Consent records",
  "Loi 25": "Law 25",
  LPRPDE: "PIPEDA",
  "Tester et exploiter": "Test and operate",
  "Environ 300 tests JUnit, et des tests de mutation PIT sur les règles de prix et d’authentification. Docker Compose, Nginx et Let’s Encrypt en production, images sur Cloudflare R2, courriels bilingues avec Thymeleaf et tâches planifiées.":
    "About 300 JUnit tests, plus PIT mutation testing on pricing and authentication rules. Docker Compose, Nginx and Let’s Encrypt in production, images on Cloudflare R2, bilingual Thymeleaf emails and scheduled jobs.",
  "Restaurant · Ottawa": "Restaurant · Ottawa",
  "Une identité qui ouvre l’appétit.": "An identity that builds an appetite.",
  "Un site vitrine expressif qui fait découvrir le menu, donne envie de passer au restaurant et guide vers la commande en ligne.":
    "An expressive restaurant website that showcases the menu, invites people in and guides visitors toward online ordering.",
  "Aperçu du site Tacozzo : identité jaune, menu et photographies des plats.":
    "Tacozzo website preview: yellow brand identity, menu and food photography.",
  "Le besoin": "The need",
  "Rendre l’offre du restaurant immédiatement lisible sur mobile et faciliter le passage de la découverte à la commande.":
    "Make the restaurant’s offering immediately clear on mobile and smooth the path from discovery to ordering.",
  "La réalisation": "The build",
  "Direction visuelle jaune et noire, menu filtrable alimenté par un fichier JSON, galerie au clavier et navigation mobile. Les plats phares restent lisibles sans JavaScript.":
    "Yellow and black art direction, a filterable menu powered by JSON, a keyboard-accessible gallery and mobile navigation. Featured dishes remain readable without JavaScript.",
  "Le parcours": "The journey",
  "Commande sur Uber Eats, itinéraire Google Maps et contact téléphonique. Le paiement est assuré par la plateforme de commande externe.":
    "Uber Eats ordering, Google Maps directions and phone contact. Checkout is handled by the external ordering platform.",
  "Le soin du détail": "The details",
  "Polices locales, images WebP, chargement différé des médias secondaires et aperçu de partage Open Graph. Build statique adapté à GitHub Pages et Cloudflare.":
    "Local fonts, WebP images, lazy-loaded secondary media and an Open Graph sharing preview. A static build for GitHub Pages and Cloudflare.",
  "Salon & barbier · Gatineau": "Salon & barbershop · Gatineau",
  "Le sens du détail, à l’écran aussi.": "Attention to detail, on screen too.",
  "Une expérience éditoriale pour découvrir le salon, ses réalisations et son équipe, puis réserver auprès du bon barbier.":
    "An editorial experience to explore the salon, its work and its team, then book with the right barber.",
  "Aperçu du site Lyz Barbier : accueil élégant et présentation des univers du salon.":
    "Lyz Barbier website preview: an elegant welcome and the salon’s two spaces.",
  "Traduire l’identité du salon en une présence numérique soignée et rendre le choix du barbier plus naturel.":
    "Bring the salon’s identity to a polished digital presence and make choosing a barber feel natural.",
  "Accueil Homme / Femme, espace Homme dédié, prestations, galerie filtrable, équipe et courts films du salon. L’espace Femme est clairement annoncé comme à venir.":
    "A Men / Women landing page, dedicated men’s section, services, filterable gallery, team profiles and short salon films. The women’s section is clearly marked as coming soon.",
  "Les liens de réservation ouvrent les profils Squire correspondants. Le choix final de la prestation et la confirmation se font sur Squire.":
    "Booking links open the matching Squire profiles. Final service selection and confirmation take place on Squire.",
  "Vidéos locales chargées au clic, pause hors écran, polices locales, navigation au clavier et carte de partage avec le logo du salon.":
    "Local videos loaded on click and paused off screen, local fonts, keyboard navigation and a sharing card featuring the salon’s logo.",

  // Client websites — October 2026 update
  "Et deux sites livrés à des clients.":
    "Plus two websites delivered to clients.",
  "AUTRES RÉALISATIONS / SITES CLIENTS": "MORE WORK / CLIENT WEBSITES",
  "Un site vitrine expressif, livré et vendu au restaurant, qui fait découvrir le menu, donne envie de passer au restaurant et guide vers la commande en ligne.":
    "An expressive showcase site, delivered and sold to the restaurant, that presents the menu, makes people want to visit and guides them to online ordering.",
  "Le client": "The client",
  "Projet commandé et acheté par le restaurant : cadrage, conception, développement et mise en ligne sur Cloudflare.":
    "Commissioned and bought by the restaurant: scoping, design, development and launch on Cloudflare.",
  "Une expérience éditoriale, vendue au salon, pour découvrir ses réalisations et son équipe, puis réserver auprès du bon barbier. Les réservations ont doublé dans les trois mois suivant la mise en ligne.":
    "An editorial experience, sold to the salon, for discovering its work and team, then booking with the right barber. Bookings doubled within three months of launch.",
  "Site commandé et acheté par le salon. Dans les trois mois suivant la mise en ligne, ses réservations ont été multipliées par deux.":
    "Commissioned and bought by the salon. Within three months of launch, its bookings doubled.",

  // CECCE internship — October 2026 update
  "Ingénierie des données, API": "Data engineering, APIs",
  "STAGE / INGÉNIERIE DES DONNÉES & BACKEND":
    "INTERNSHIP / DATA ENGINEERING & BACKEND",
  "Transformer les données scolaires de plusieurs systèmes en tables fiables et en API utilisées par les applications du conseil scolaire.":
    "Turning school data from several systems into reliable tables and APIs used by the school board’s applications.",
  "Pipelines Spark": "Spark pipelines",
  "Pipelines Spark SQL et PySpark dans Microsoft Fabric qui croisent les dossiers élèves d’Aspen et les prévisions de StaffAllocator, puis matérialisent les résultats en tables Delta.":
    "Spark SQL and PySpark pipelines in Microsoft Fabric that combine Aspen student records with StaffAllocator forecasts, then materialize the results as Delta tables.",
  "Règles métier et effectifs": "Business rules and enrollment",
  "Calcul des effectifs par école, année et niveau (initial, préinscrits, arrivés) : dernière inscription avec ROW_NUMBER, bornes d’année avec LEAD, unpivot et comptages sans doublons.":
    "Enrollment counts by school, year and grade (initial, pre-registered, arrived): latest enrollment with ROW_NUMBER, school-year boundaries with LEAD, unpivots and duplicate-free counts.",
  "Exposition en API": "API exposure",
  "Fonctions Microsoft Fabric User Data Functions en Python qui exposent les tables de l’entrepôt en JSON, avec requêtes paramétrées, sérialisation des types et identifiants MD5 stables.":
    "Python Microsoft Fabric User Data Functions that expose warehouse tables as JSON, with parameterized queries, type serialization and stable MD5 identifiers.",
  "Cache Java et optimisation SQL dans Optania : des recalculs de 10 à 15 minutes deviennent une consultation quasi instantanée, et l’outil remplace les rapports d’état envoyés à la main par courriel.":
    "Java cache and SQL optimization in Optania: 10–15 minute recalculations became near-instant lookups, and the tool replaced status reports sent by hand over email.",
  "Partir du contrat d’API": "Start from the API contract",
  "Identifier les champs attendus par l’application consommatrice, comme InfoDot, et les règles métier à respecter.":
    "Identify the fields expected by the consuming application, such as InfoDot, and the business rules to follow.",
  "Explorer les sources": "Explore the sources",
  "Analyser les tables d’Aspen (élèves, inscriptions, écoles, horaires) et les prévisions de StaffAllocator dans leurs Lakehouses.":
    "Analyze Aspen tables (students, enrollments, schools, schedules) and StaffAllocator forecasts in their Lakehouses.",
  "Transformer en Spark SQL": "Transform with Spark SQL",
  "Nettoyer, normaliser, joindre et agréger avec des CTE, des fonctions analytiques et des unpivot.":
    "Clean, normalize, join and aggregate with CTEs, window functions and unpivots.",
  "Matérialiser en tables Delta": "Materialize as Delta tables",
  "Persister le résultat dans l’entrepôt pour le rendre accessible depuis le SQL Endpoint.":
    "Persist the result in the warehouse so it is available through the SQL Endpoint.",
  "Exposer par une fonction": "Expose through a function",
  "Développer la Fabric User Data Function en Python qui interroge la table et renvoie une réponse JSON paramétrée.":
    "Build the Python Fabric User Data Function that queries the table and returns a parameterized JSON response.",
  "Valider et documenter": "Validate and document",
  "Vérifier les résultats et le contrat, faire réviser dans Azure DevOps et documenter l’endpoint dans Confluence.":
    "Check the results and the contract, get the change reviewed in Azure DevOps and document the endpoint in Confluence.",
  "Optania est l’outil de contrôle des données de l’équipe. J’ai développé un cache Java et optimisé des traitements SQL : les derniers résultats se consultent sans relancer des calculs de 10 à 15 minutes, avec la date de dernière actualisation et un recalcul à la demande. L’outil a remplacé les rapports d’état des bases de données rédigés et envoyés à la main par courriel.":
    "Optania is the team’s data-checking tool. I built a Java cache and optimized SQL processing: the latest results can be viewed without rerunning 10–15 minute calculations, with the last refresh time and on-demand recalculation. The tool replaced database status reports that were written and sent by hand over email.",
  "Pipelines, API, optimisation & résolution de problèmes":
    "Pipelines, APIs, optimization & problem-solving",
  "01 / DES SOURCES À L’API": "01 / FROM SOURCES TO API",
  "Une chaîne complète, d’Aspen jusqu’à l’application.":
    "A complete chain, from Aspen to the application.",
  "Les données d’Aspen et de StaffAllocator arrivaient dans plusieurs Lakehouses Microsoft Fabric. Mon travail couvrait la transformation en Spark SQL, la matérialisation en tables Delta et l’exposition par des fonctions consommées par des applications comme InfoDot.":
    "Aspen and StaffAllocator data landed in several Microsoft Fabric Lakehouses. My work covered Spark SQL transformation, materialization as Delta tables and exposure through functions consumed by applications such as InfoDot.",
  "02 / COMPTER CHAQUE ÉLÈVE UNE FOIS": "02 / COUNTING EACH STUDENT ONCE",
  "Des effectifs fiables malgré des données qui se recoupent.":
    "Reliable enrollment counts despite overlapping data.",
  "Un même élève pouvait avoir plusieurs inscriptions dans Aspen, et les jointures entre élèves, écoles et horaires risquaient de le compter plusieurs fois. Les prévisions de StaffAllocator arrivaient en colonnes, une par niveau.":
    "A single student could have several enrollments in Aspen, and joins across students, schools and schedules risked counting them more than once. StaffAllocator forecasts arrived as columns, one per grade.",
  "Garder la dernière inscription de chaque élève avec ROW_NUMBER, rattacher les inscriptions à la bonne année scolaire avec LEAD, passer les prévisions en lignes par unpivot et compter avec COUNT DISTINCT, y compris pour les classes distinctes.":
    "Keep each student’s latest enrollment with ROW_NUMBER, assign enrollments to the right school year with LEAD, turn forecasts into rows with an unpivot and count with COUNT DISTINCT, including for distinct classes.",
  "Des indicateurs initial, préinscrits et arrivés par école, année et niveau, alignés sur le contrat de l’API et identifiés par des clés MD5 stables.":
    "Initial, pre-registered and arrived indicators by school, year and grade, aligned with the API contract and identified by stable MD5 keys.",
  "03 / OPTIMISATION D’OPTANIA": "03 / OPTIMIZING OPTANIA",
  "Certains contrôles relançaient de nombreux traitements SQL, qui pouvaient prendre environ 10 à 15 minutes, même lorsque des résultats récents avaient déjà été calculés. L’état des bases de données était donc encore rédigé et envoyé à la main par courriel.":
    "Some checks reran many SQL processes that could take around 10 to 15 minutes, even when recent results had already been calculated. Database status was therefore still written up and sent by hand over email.",
  "Une consultation quasi instantanée des résultats disponibles, et un outil assez utile pour remplacer les rapports envoyés à la main. L’utilisateur peut toujours demander des données actualisées.":
    "Near-instant access to available results, and a tool useful enough to replace the reports sent by hand. Users can still request refreshed data.",
  "04 / INVESTIGUER AVANT DE CONCLURE": "04 / INVESTIGATE BEFORE CONCLUDING",
  "Comprendre où se trouve vraiment le problème.":
    "Finding where the problem really is.",
  "J’ai aussi diagnostiqué des échecs de matérialisation Spark, une vue temporaire utilisée comme objet persistant, des noms de tables mal qualifiés et une fonction qui exigeait un paramètre absent du contrat de l’API. Chaque cas m’a appris à isoler une étape à la fois.":
    "I also diagnosed Spark materialization failures, a temporary view used as a persistent object, incorrectly qualified table names and a function requiring a parameter missing from the API contract. Each case taught me to isolate one step at a time.",

  // Overy — October 2026 update
  "BACKEND / SYSTÈMES DISTRIBUÉS / PRODUIT EN PRODUCTION":
    "BACKEND / DISTRIBUTED SYSTEMS / PRODUCT IN PRODUCTION",
  "D’un serveur Minecraft à un réseau multijoueur classé jusqu’au 7e rang mondial.":
    "From a Minecraft server to a multiplayer network that peaked at #7 worldwide.",
  "meilleur rang mondial sur MinecraftPocket-Servers": "best worldwide rank on MinecraftPocket-Servers",
  "joueurs simultanés au maximum": "concurrent players at peak",
  "Classement MinecraftPocket-Servers": "MinecraftPocket-Servers ranking",
  "D’un serveur Minecraft à un réseau multijoueur classé 7e mondial.":
    "From a Minecraft server to a multiplayer network ranked #7 worldwide.",
  "J’ai fondé, développé et exploité Overy : un réseau de serveurs Minecraft Bedrock interconnectés, avec son core maison, ses centaines de plugins, ses services backend, sa base de données, sa boutique et ses outils internes. J’ai dirigé une équipe de plus de 50 personnes et utilisé les données d’activité pour faire évoluer le produit.":
    "I founded, built and operated Overy: a network of interconnected Minecraft Bedrock servers with an in-house core, hundreds of plugins, backend services, a database, a storefront and internal tools. I led a team of more than 50 people and used activity data to guide the product.",
  "10 000+": "10,000+",
  "joueurs, jusqu’à 200 connectés en même temps":
    "players, up to 200 online at once",
  "32 000 $+": "CA$32,000+",
  "de chiffre d’affaires": "in revenue",
  "1 sur 2": "1 in 2",
  "des acheteurs reviennent acheter": "buyers came back to buy again",
  "29,08 €": "€29.08",
  "de panier moyen": "average payment",
  "7e mondial": "#7 worldwide",
  "et 2e en France": "and #2 in France",
  "Réseau multi-serveurs derrière un proxy : données, monnaie et grades partagés en MySQL, messagerie entre serveurs et matchmaking des mini-jeux.":
    "Multi-server network behind a proxy: player data, currency and ranks shared in MySQL, cross-server messaging and minigame matchmaking.",
  "Core de serveur maison, centaines de plugins Java et PHP, anti-cheat, requêtes asynchrones et cache pour éviter le lag.":
    "In-house server core, hundreds of Java and PHP plugins, anti-cheat, async queries and caching to prevent lag.",
  "Boutique Tebex à livraison automatique, panel web pour le staff, bot Discord et outils statistiques pour orienter les offres.":
    "Tebex store with automatic delivery, a web panel for staff, a Discord bot and analytics tools to guide offerings.",
  "Overy a commencé comme un serveur Minecraft quand j’avais 12 ou 13 ans. Avec la croissance de la communauté, il fallait attirer et fidéliser les joueurs, développer des fonctionnalités, gérer les achats et corriger les problèmes techniques. J’assurais la direction du produit autant que son développement, dans un environnement utilisé au quotidien par des milliers de joueurs.":
    "Overy started as a Minecraft server when I was 12 or 13. As the community grew, we had to attract and retain players, build features, manage purchases and fix technical issues. I led the product as much as its development, in an environment used daily by thousands of players.",
  "Un réseau de serveurs interconnectés": "A network of interconnected servers",
  "Overy n’était pas un serveur unique : plusieurs serveurs (lobby, mini-jeux, modes de jeu) fonctionnaient derrière un proxy. Les données des joueurs, leur monnaie et leurs grades étaient partagés en MySQL entre tous les serveurs, une messagerie reliait les serveurs entre eux, et un système de matchmaking répartissait les joueurs dans les parties de mini-jeux.":
    "Overy was not a single server: several servers (lobby, minigames, game modes) ran behind a proxy. Player data, currency and ranks were shared in MySQL across every server, a messaging layer connected the servers, and a matchmaking system placed players into minigame matches.",
  "Un core maison et des centaines de plugins":
    "An in-house core and hundreds of plugins",
  "Les fonctionnalités reposaient sur un core de serveur maison et sur des centaines de plugins Java et PHP développés par l’équipe. Je concevais et maintenais la base MySQL qui organisait les données des joueurs, des fonctionnalités et des achats, en préservant la cohérence entre tous ces composants.":
    "Features ran on an in-house server core and hundreds of Java and PHP plugins built by the team. I designed and maintained the MySQL database for player, feature and purchase data, keeping all these components consistent.",
  "Tenir la charge en production": "Holding up under load",
  "Pour garder une expérience fluide jusqu’à 200 joueurs connectés en même temps, les accès à la base de données passaient par des requêtes asynchrones et du cache plutôt que de bloquer le jeu. Nous avons développé un anti-cheat maison et mis en place une protection qui a tenu face à de vraies attaques DDoS.":
    "To keep the experience smooth with up to 200 players online at once, database access went through async queries and caching instead of blocking the game. We built an in-house anti-cheat and set up protection that held up against real DDoS attacks.",
  "Des outils autour du jeu": "Tools around the game",
  "La boutique Tebex livrait automatiquement les achats en jeu. Un panel web permettait au staff de gérer les joueurs, les sanctions et les statistiques, et un bot Discord reliait la communauté au serveur. J’ai créé et utilisé des outils statistiques pour analyser les achats et l’activité, adapter les offres et prioriser le développement.":
    "The Tebex store delivered purchases in game automatically. A web panel let staff manage players, sanctions and statistics, and a Discord bot connected the community to the server. I built and used analytics tools to study purchases and activity, adjust offerings and prioritize development.",
  "Diriger une équipe de plus de 50 personnes":
    "Leading a team of more than 50 people",
  "Au fil du projet, j’ai recruté et dirigé plus de 50 personnes réparties entre le développement, la modélisation 3D et les textures. Je définissais les priorités, répartissais les tâches, révisais le code avant les mises à jour et traitais les problèmes en production.":
    "Over the project, I recruited and led more than 50 people across development, 3D modeling and textures. I set priorities, assigned work, reviewed code before updates and handled production issues.",
  "Overy a rassemblé plus de 10 000 joueurs, atteint la 7e place mondiale et la 2e en France, et généré plus de 32 000 $ CA (20 000 €) de chiffre d’affaires. J’y ai appris tout le cycle de vie d’un produit : développer, tester, déployer, maintenir et décider à partir des données.":
    "Overy brought together more than 10,000 players, reached #7 worldwide and #2 in France, and generated more than CA$32,000 (€20,000) in revenue. It taught me a product’s full lifecycle: build, test, deploy, maintain and decide from data.",

  // Round Style and client domains — October 2026 update
  "Et trois sites livrés à des clients.":
    "Plus three websites delivered to clients.",
  "et un parcours clair vers la réservation ou l’achat.":
    "and a clear path to booking or buying.",
  "Marque de vêtements · Ottawa": "Clothing brand · Ottawa",
  "Une pièce. Une histoire.": "One piece. One story.",
  "Une vitrine éditoriale, vendue à la marque, pour présenter sa première collection et le récit de son fondateur, puis transformer l’intérêt en demande d’achat.":
    "An editorial showcase, sold to the brand, presenting its first collection and its founder’s story, then turning interest into purchase requests.",
  "Aperçu du site Round Style : nom de la marque en grand sur fond noir et logo circulaire Round Style 1960.":
    "Preview of the Round Style site: the brand name in large type on black and the circular Round Style 1960 logo.",
  "Donner à une jeune marque inspirée par ses racines africaines une présence à la hauteur de ses pièces, et permettre de les acheter sans boutique en ligne.":
    "Give a young brand inspired by its African roots an online presence worthy of its pieces, and let people buy them without an online store.",
  "Ouverture typographique sur fond noir, collection numérotée en grands formats, fiche détaillée pour chaque pièce et espace éditorial dédié au récit du fondateur.":
    "A typographic opening on black, a numbered large-format collection, a detailed page for each piece and an editorial space for the founder’s story.",
  "Chaque fiche propose une demande d’achat par courriel, préremplie avec le nom de la pièce. Pas de panier ni de paiement : la marque échange directement avec ses clients.":
    "Each piece page offers an email purchase request prefilled with the piece’s name. No cart or checkout: the brand talks directly with its customers.",
  "Site commandé et acheté par la marque, mis en ligne sur son propre domaine avec Cloudflare.":
    "Commissioned and bought by the brand, launched on its own domain with Cloudflare.",

  // RZO decisions and Overy architecture — October 2026 update
  "Du produit": "From product",
  "à la production.": "to production.",
  "Toutes les briques de RZO": "Every building block of RZO",
  "Clients, réservations, paiements, accès, conformité & tests":
    "Clients, bookings, payments, access, compliance & tests",
  "SOUS LE CAPOT / ARCHITECTURE": "UNDER THE HOOD / ARCHITECTURE",
  "Deux applications, une API qui décide.": "Two apps, one API that decides.",
  "Architecture RZO : le site React et l’app mobile appellent l’API Spring Boot, hébergée sur AWS EC2 derrière Nginx. L’API lit et écrit dans MySQL et échange avec Stripe, qui lui renvoie des webhooks.":
    "RZO architecture: the React site and the mobile app call the Spring Boot API, hosted on AWS EC2 behind Nginx. The API reads and writes MySQL and talks to Stripe, which sends webhooks back.",
  CLIENTS: "CLIENTS",
  "Site web": "Website",
  "App mobile": "Mobile app",
  HTTPS: "HTTPS",
  "point d’entrée, reverse proxy": "entry point, reverse proxy",
  "API Spring Boot": "Spring Boot API",
  "droits, disponibilités, prix, confirmation, paiements":
    "permissions, availability, pricing, confirmation, payments",
  SQL: "SQL",
  "appels · webhooks": "calls · webhooks",
  "DONNÉES & PAIEMENTS": "DATA & PAYMENTS",
  "utilisateurs, terrains, réservations": "users, courts, bookings",
  "préautorisations, versements aux complexes":
    "pre-authorizations, payouts to venues",
  "Seule l’API parle à MySQL et à Stripe. Stripe la prévient de l’issue d’un paiement par webhook, dont la signature est vérifiée.":
    "Only the API talks to MySQL and Stripe. Stripe reports each payment outcome through a webhook whose signature is verified.",
  "TROIS DÉCISIONS TECHNIQUES": "THREE TECHNICAL DECISIONS",
  "Deux joueurs, un même créneau": "Two players, one time slot",
  "Alice et Karim veulent le même terrain de 18 h à 19 h. Sans protection, les deux vérifient « libre » avant que l’autre n’enregistre : deux réservations confirmées.":
    "Alice and Karim want the same court from 6 to 7 p.m. Without protection, both see “free” before the other saves: two confirmed bookings.",
  "prend le verrou du terrain": "takes the court lock",
  "attend son tour": "waits for his turn",
  "vérifie, confirme, libère": "checks, confirms, releases",
  "voit le conflit : refusé": "sees the conflict: rejected",
  "Vérification et confirmation se font dans une même transaction, avec un verrou pessimiste sur la ligne du terrain : elle existe même quand aucune réservation n’existe encore. Des tests lancent des demandes simultanées et vérifient qu’une seule est confirmée.":
    "Checking and confirming happen in one transaction, with a pessimistic lock on the court’s row: it exists even when no booking does yet. Tests fire simultaneous requests and check that only one is confirmed.",
  "Compromis : deux confirmations sur un même terrain passent l’une après l’autre, même pour des créneaux différents.":
    "Trade-off: two confirmations on the same court run one after the other, even for different time slots.",
  "Tests de concurrence": "Concurrency tests",
  "Réessayer sans débiter deux fois": "Retry without charging twice",
  "Le serveur demande une opération à Stripe, la connexion coupe avant la réponse. A-t-elle réussi ? Pour pouvoir réessayer sans risque, chaque opération porte une clé stable, déduite de la réservation.":
    "The server asks Stripe for an operation and the connection drops before the answer. Did it succeed? To retry safely, each operation carries a stable key derived from the booking.",
  "préautoriser la carte": "pre-authorize the card",
  "débiter après la partie": "charge after the game",
  "libérer l’empreinte": "release the hold",
  "Une même clé renvoyée, et Stripe restitue le résultat déjà enregistré au lieu de recommencer. Une clé aléatoire à chaque tentative supprimerait cette protection.":
    "Send the same key again and Stripe returns the result it already recorded instead of starting over. A random key on each attempt would remove that protection.",
  "Clés d’idempotence": "Idempotency keys",
  "Mettre l’API en ligne": "Shipping the API",
  "L’image Docker est construite en deux étapes : Java 21 et Gradle compilent, puis seul le JRE et l’application partent en production. Le conteneur tourne avec un utilisateur non-root.":
    "The Docker image is built in two stages: Java 21 and Gradle compile, then only the JRE and the app ship to production. The container runs as a non-root user.",
  "Docker Compose décrit les services, le réseau et les redémarrages sur une instance AWS EC2. Nginx reçoit les requêtes publiques et les transmet à Spring Boot.":
    "Docker Compose defines the services, network and restart policies on an AWS EC2 instance. Nginx receives public requests and forwards them to Spring Boot.",
  "ARCHITECTURE · MINECRAFT BEDROCK · 2019–2023":
    "ARCHITECTURE · MINECRAFT BEDROCK · 2019–2023",
  "Architecture Overy : les joueurs passent par un proxy vers le lobby, Skyblock ou les mini-jeux. Ces serveurs partagent leur état dans MySQL via un cache et des écritures asynchrones, et sont reliés par une messagerie. Des services gèrent achats, sanctions, matchmaking et statistiques, avec la boutique Tebex, le panel du staff et le bot Discord.":
    "Overy architecture: players go through a proxy to the lobby, Skyblock or minigames. These servers share state in MySQL through a cache and async writes, and are linked by messaging. Services handle purchases, sanctions, matchmaking and statistics, alongside the Tebex store, the staff panel and the Discord bot.",
  ENTRÉE: "ENTRY",
  Joueurs: "Players",
  "jusqu’à 200 en même temps": "up to 200 at once",
  "transfère d’un serveur à l’autre": "moves players between servers",
  "SERVEURS DE JEU": "GAME SERVERS",
  "accueil et navigation": "welcome and navigation",
  "mode de jeu persistant": "persistent game mode",
  "Mini-jeux": "Minigames",
  "instances de partie": "match instances",
  "Messagerie entre serveurs : événements, grades, commandes, cache à actualiser":
    "Cross-server messaging: events, ranks, commands, cache refreshes",
  PERSISTANCE: "PERSISTENCE",
  "Cache + écritures asynchrones": "Cache + async writes",
  "regroupées, une à la fois par joueur": "batched, one at a time per player",
  "état partagé, source de vérité": "shared state, source of truth",
  SERVICES: "SERVICES",
  "Services Overy": "Overy services",
  "achats, sanctions, matchmaking, statistiques":
    "purchases, sanctions, matchmaking, statistics",
  "reliés au proxy et aux serveurs": "linked to the proxy and servers",
  "achats livrés en jeu": "purchases delivered in game",
  "Panel staff": "Staff panel",
  "joueurs et sanctions": "players and sanctions",
  "Bot Discord": "Discord bot",
  "communauté et commandes": "community and commands",
  "Le parcours d’une connexion": "A connection, step by step",
  "Le joueur se connecte au proxy, point d’entrée unique.":
    "The player connects to the proxy, the single entry point.",
  "Le matchmaking forme une partie et réserve une instance libre.":
    "Matchmaking forms a match and reserves a free instance.",
  "Le proxy l’y transfère, sans reconnexion.":
    "The proxy moves the player there, with no reconnect.",
  "Le serveur charge son état partagé : compte, monnaie, grades.":
    "The server loads their shared state: account, currency, ranks.",
  "Ses changements passent par le cache, puis sont écrits en arrière-plan.":
    "Their changes go through the cache, then get written in the background.",
  "La messagerie prévient les autres serveurs d’actualiser leurs données.":
    "Messaging tells the other servers to refresh their data.",
  "TROIS DÉFIS TECHNIQUES": "THREE TECHNICAL CHALLENGES",
  Cohérence: "Consistency",
  Fiabilité: "Reliability",
  "Garder un seul état juste": "Keeping one correct state",
  "Deux serveurs pouvaient modifier le même joueur pendant qu’une écriture SQL était en cours. Les écritures d’un même enregistrement passaient une à la fois, les changements simultanés étaient fusionnés (la dernière valeur gagne) et MySQL restait la source de vérité, jamais le cache.":
    "Two servers could change the same player while a SQL write was still running. Writes to the same record went through one at a time, simultaneous changes were merged (last value wins), and MySQL stayed the source of truth, never the cache.",
  "Ne jamais bloquer le jeu": "Never blocking the game",
  "La boucle de jeu ne doit pas attendre la base de données. J’ai construit une couche de persistance asynchrone : requêtes avec promesses, cache write-behind et regroupement de plusieurs mises à jour en une seule écriture pour réduire la charge SQL.":
    "The game loop must never wait on the database. I built an async persistence layer: promise-based queries, a write-behind cache and batching several updates into one write to cut SQL load.",
  "Tenir en production": "Holding up in production",
  "Un achat ne doit pas être livré deux fois, une reconnexion ne doit rien faire perdre. Transactions et gestion explicite des erreurs côté données, anti-cheat maison et protection qui a tenu face à de vraies attaques DDoS côté exploitation.":
    "A purchase must not be delivered twice, and reconnecting must not lose anything. Transactions and explicit error handling on the data side; an in-house anti-cheat and protection that held up against real DDoS attacks on the operations side.",
  "EXEMPLE DE FONCTIONNALITÉ COMPLEXE": "A COMPLEX FEATURE",
  "Des raids qui survivent aux redémarrages.": "Raids that survive restarts.",
  "Un système de raids multijoueur conçu comme une machine à états persistante, couvert par des tests automatisés.":
    "A multiplayer raid system designed as a persistent state machine, covered by automated tests.",
  "États durables : préparation, activation, fin, annulation":
    "Durable states: setup, active, finished, cancelled",
  "Reprise après un redémarrage, délais enregistrés":
    "Recovery after a restart, with stored timers",
  "Permissions vérifiées à chaque action":
    "Permissions checked on every action",
  "Protection contre les actions simultanées":
    "Protection against simultaneous actions",
  "Constructions temporaires journalisées, nettoyées après une panne":
    "Temporary builds logged and cleaned up after a crash",
  "Discord intégré sans rendre le jeu dépendant de Discord":
    "Discord integrated without making the game depend on it",
  "D’un serveur à une plateforme": "From a server to a platform",
  "Overy a commencé comme un serveur Minecraft quand j’avais 12 ou 13 ans. Avec la croissance de la communauté, il fallait attirer et fidéliser les joueurs, développer des fonctionnalités, gérer les achats et corriger les problèmes en production. J’assurais la direction du produit autant que son développement.":
    "Overy started as a Minecraft server when I was 12 or 13. As the community grew, we had to attract and retain players, build features, manage purchases and fix production issues. I led the product as much as its development.",
  "Un contenu propre à Overy": "Content unique to Overy",
  "Blocs, objets, entités, interfaces, modèles et animations sur mesure. Il fallait faire coopérer la logique serveur, les paquets réseau Bedrock et les resource packs des joueurs, avec des correspondances générées automatiquement.":
    "Custom blocks, items, entities, interfaces, models and animations. Server logic, Bedrock network packets and players’ resource packs had to work together, with mappings generated automatically.",
  "La boutique Tebex livrait les achats en jeu automatiquement. Un panel web permettait au staff de gérer joueurs, sanctions et statistiques, et un bot Discord reliait la communauté au serveur. Les statistiques d’achat et d’activité guidaient les offres et les priorités.":
    "The Tebex store delivered purchases in game automatically. A web panel let staff manage players, sanctions and statistics, and a Discord bot connected the community to the server. Purchase and activity data guided offerings and priorities.",
  "Diriger plus de 50 personnes": "Leading more than 50 people",
  "Au fil du projet, j’ai recruté et dirigé des développeurs, des modélisateurs 3D et des artistes de textures. Je définissais la roadmap, répartissais le travail, révisais le code, préparais les mises à jour et gérais les incidents en production.":
    "Over the project, I recruited and led developers, 3D modelers and texture artists. I set the roadmap, assigned work, reviewed code, prepared updates and handled production incidents.",

  // Overy website — October 2026
  "Site officiel":
    "Official website",
  "Le site officiel":
    "The official website",
  "Un site que j’ai créé en 2026, entièrement alimenté par le serveur : un plugin PHP exporte les données en JSON, un générateur statique en Python construit plus de 160 pages (classements, profils, Bourse en direct, wiki de 151 fiches), puis le site se reconstruit tout seul à chaque redémarrage.":
    "A site I built in 2026, fed entirely by the game server: a PHP plugin exports the data as JSON, a Python static-site generator builds 160+ pages (leaderboards, player profiles, a live market and a 151-page wiki), and the site rebuilds itself on every server restart.",
  "Documents non structurés":
    "Unstructured documents",
  "Valider chaque citation":
    "Validate each citation",
  "Vérificateur de traçabilité des lignes, couvert par 9 tests pytest, pour le pipeline de qualité des données en 8 étapes de l’équipe, et correction des bugs qui bloquaient ses exécutions sur données synthétiques.":
    "A record-lineage checker, covered by 9 pytest tests, for the team's 8-stage data-quality pipeline, plus fixes for the bugs that blocked its runs on synthetic data.",
  "La suite, d’ici la fin du stage":
    "Next, before the end of the internship",
  "Si une jointure ou une fusion déplace une ligne vers un autre projet, le pipeline continue sans prévenir, et le résultat final est faux. Les données synthétiques de l’équipe ne pouvaient plus être régénérées : des lignes de scénario recevaient le même identifiant que leur ligne d’origine.":
    "If a join or a merge moves a row to another project, the pipeline keeps running without warning, and the final result is wrong. The team's synthetic data could no longer be regenerated either: scenario rows were getting the same ID as their base row.",
  "Aider l’équipe à migrer les données de rapports d’un programme agricole fédéral d’Oracle et IBM Cognos vers Microsoft Fabric, avec des pipelines Python fiables, testés et conformes aux règles de sécurité.":
    "Helping the team migrate a federal agriculture program's reporting data from Oracle and IBM Cognos to Microsoft Fabric, with reliable, tested Python pipelines that follow security rules.",
  "Novembre 2026":
    "November 2026",
  "Séparer des listes écrites à la main : citations collées, numérotation, lignes avec seulement une URL, mentions d’éditeurs et DOI.":
    "Split hand-written lists: run-together citations, numbering, URL-only lines, publisher mentions and DOIs.",
  "02 / TRACER CHAQUE LIGNE":
    "02 / TRACE EVERY ROW",
  "AAC":
    "AAFC",
  "Les provinces et territoires envoyaient leurs histoires de réussite en Word, PDF, PowerPoint ou texte, sans structure commune, avec des noms de personnes et d’entreprises à retirer.":
    "Provinces and territories sent their success stories as Word, PDF, PowerPoint or text files, with no common structure, and with names of people and businesses that had to be removed.",
  "Pousser le module dans le dépôt de l’équipe, sans données ni clé, et exporter les résultats pour les analystes.":
    "Push the module to the team's repository, with no data or key, and export the results for the analysts.",
  "Prouver qu’aucune étape n’abîme les données.":
    "Proving that no stage damages the data.",
  "Décembre 2026":
    "December 2026",
  "STAGE / INGÉNIERIE DES DONNÉES":
    "INTERNSHIP / DATA ENGINEERING",
  "Chaque ligne garde son identité, de la source à la sortie.":
    "Every row keeps its identity, from source to output.",
  "Livrer dans le dépôt":
    "Ship to the repository",
  "Un contrôle réutilisable sur les vraies données, dont le rapport ne contient que des identifiants et des comptes, et des données synthétiques qui tournent de nouveau de bout en bout. Les deux branches ont été proposées en revue.":
    "A check the team can reuse on real data, with a report that holds only IDs and counts, and synthetic data that runs end to end again. Both branches went up for review.",
  "Brancher le pipeline sur le nouveau module d’accès aux données de l’équipe, écrire l’extracteur qui lit les données dans Fabric, puis réécrire deux étapes en PySpark et comparer leurs résultats et leurs temps avec la version pandas.":
    "Move the pipeline to the team's new data access module, write the extractor that reads data from Fabric, then rewrite two stages in PySpark and compare their results and runtimes with the pandas version.",
  "CONTRIBUTION CONCRÈTE / INTÉGRITÉ DES DONNÉES":
    "CONCRETE CONTRIBUTION / DATA INTEGRITY",
  "Correspondance de 156 champs des anciens rapports IBM Cognos avec 711 colonnes Microsoft Fabric, dont 82 % trouvés automatiquement par un script de correspondance approximative.":
    "Mapped 156 fields from legacy IBM Cognos reports to 711 Microsoft Fabric columns, 82% of them found automatically by a fuzzy-matching script.",
  "Intégrité du pipeline principal":
    "Integrity of the team's main pipeline",
  "Pipeline qui transforme 71 fichiers Word, PDF et PowerPoint en une table de 66 histoires uniques, anonymisée avec spaCy, puis analyse de l’Année 3 et recommandations pour un format de rapport standard.":
    "A pipeline that turns 71 Word, PDF and PowerPoint files into a table of 66 unique stories, anonymized with spaCy, followed by the Year 3 analysis and recommendations for a standard reporting format.",
  "Comparer la citation à la fiche OpenAlex et lui donner un statut : validée, complétée automatiquement ou erreur à corriger.":
    "Compare the citation with its OpenAlex record and give it a status: validated, auto-completed, or an error to fix.",
  "Enrichir avec OpenAlex":
    "Enrich with OpenAlex",
  "Des listes écrites à la main, transformées en données vérifiées.":
    "Hand-written lists, turned into verified data.",
  "Les projets financés listaient leurs publications en texte libre, sans format commun. Il fallait les compter, les relier à une source fiable et repérer les erreurs.":
    "Funded projects listed their publications as free text, with no common format. They had to be counted, linked to a reliable source, and checked for errors.",
  "J’ai travaillé avec des données Protégé A et B, avec une cote de fiabilité obtenue par le ministère. Aucune table n’a quitté l’environnement sécurisé, et le dépôt ne contient ni données, ni cache, ni clé d’API.":
    "I worked with Protected A and B data, with a reliability status granted by the department. No table ever left the secure environment, and the repository holds no data, cache or API key.",
  "Un module de vérification qui compare les identifiants des fichiers bruts avec ceux des sorties de chaque étape, et une fonction qui compare deux exécutions. Neuf tests pytest couvrent les cas normaux et les vrais problèmes. J’ai aussi corrigé le générateur pour donner à chaque ligne de scénario un identifiant unique et stable.":
    "A check module that compares the IDs in the raw files with those in each stage's outputs, and a function that compares two runs. Nine pytest tests cover both the normal cases and the real problems. I also fixed the generator so that every scenario row gets a unique, stable ID.",
  "04 / TRAVAILLER AVEC DES DONNÉES PROTÉGÉES":
    "04 / WORKING WITH PROTECTED DATA",
  "01 / DES CITATIONS AUX DONNÉES":
    "01 / FROM CITATIONS TO DATA",
  "Pipeline Python qui découpe des listes de citations écrites à la main, les enrichit avec l’API REST d’OpenAlex et les valide : 248 publications pour 81 projets financés, 64 DOI retrouvés, environ 2 minutes au lieu d’une douzaine d’heures de recherche manuelle.":
    "A Python pipeline that splits hand-written citation lists, enriches them with the OpenAlex REST API and validates them: 248 publications for 81 funded projects, 64 DOIs recovered, about 2 minutes instead of roughly 12 hours of manual lookup.",
  "Découper les citations":
    "Split the citations",
  "Gouvernement fédéral, données Protégé B":
    "Federal government, Protected B data",
  "Stagiaire en ingénierie des données":
    "Data Engineering Intern",
  "Rechercher chaque publication par l’API REST, avec un cache local et une clé d’API gardée hors du code.":
    "Look up each publication through the REST API, with a local cache and an API key kept out of the code.",
  "71 fichiers hétérogènes, une seule table exploitable.":
    "71 mixed files, one usable table.",
  "Un pipeline relançable en une commande : lecture de tous les formats, extraction de la province, de la priorité et de l’année, détection des doublons, et caviardage des noms avec spaCy et une liste de corrections.":
    "A pipeline that reruns in one command: it reads every format, extracts the province, priority and year, detects duplicates, and redacts names with spaCy and a corrections list.",
  "Migration Cognos vers Fabric":
    "Cognos to Fabric migration",
  "Pipelines, tests, documents non structurés & sécurité":
    "Pipelines, tests, unstructured documents & security",
  "Approfondir mon stage à AAC":
    "More on my AAFC internship",
  "66 histoires uniques et anonymisées, l’analyse de l’Année 3 avec constats et graphiques, et des recommandations pour un format de rapport standard, présentées à ma gestionnaire.":
    "66 unique, anonymized stories, the Year 3 analysis with findings and charts, and recommendations for a standard reporting format, presented to my manager.",
  "Le pipeline de l’équipe nettoie et valide plusieurs années de données de projets en 8 étapes, avant sa migration vers Fabric. J’ai construit un vérificateur qui suit chaque ligne depuis les fichiers bruts jusqu’aux sorties prétraitées et taguées : il signale une ligne dupliquée, perdue, rattachée au mauvais projet ou apparue de nulle part, tout en acceptant les cas normaux comme les lignes découpées.":
    "The team's pipeline cleans and validates several years of project data in 8 stages, ahead of its move to Fabric. I built a checker that follows every row from the raw files to the preprocessed and tagged outputs: it flags rows that are duplicated, dropped, attached to the wrong project or that come from nowhere, while accepting normal cases such as split rows.",
  "Publications scientifiques":
    "Scientific publications",
  "Agriculture et Agroalimentaire Canada":
    "Agriculture and Agri-Food Canada",
  "La sécurité comme contrainte de conception.":
    "Security as a design constraint.",
  "Mes tests reposent sur des données synthétiques, pour que l’équipe puisse les relancer sans risque, et les rapports de mes outils ne contiennent que des identifiants et des comptes.":
    "My tests run on synthetic data, so the team can rerun them safely, and my tools' reports contain only IDs and counts.",
  "03 / DU TEXTE LIBRE À L’ANALYSE":
    "03 / FROM FREE TEXT TO ANALYSIS",
  "Pipeline de bout en bout":
    "End-to-end pipeline",
  "Plus de 10 corrections (générateur de données synthétiques, imports, cas de tableaux vides) pour faire tourner de bout en bout le pipeline de qualité des données en 8 étapes de l’équipe, fusionnées après revue.":
    "10+ fixes (synthetic data generator, imports, empty-table cases) to get the team's 8-stage data-quality pipeline running end to end, merged after review.",
  "Intégrité des lignes":
    "Row integrity",
  "Vérificateur qui suit chaque ligne des 6 fichiers sources à travers 3 étapes et détecte 4 types d’erreurs, couvert par 9 tests pytest et présenté en démo à la responsable du pipeline.":
    "A checker that follows every row from 6 source files through 3 stages and catches 4 kinds of errors, covered by 9 pytest tests and demoed to the pipeline owner.",
  "Accès aux données partagé":
    "Shared data access",
  "Passage du pipeline à une bibliothèque d’accès aux données commune : un adaptateur de 84 lignes remplace un module de 589 lignes, sans toucher aux 175 appels, avec 45 fichiers sur 45 identiques au bit près.":
    "Moved the pipeline onto a shared data access library: an 84-line adapter replaces a 589-line module without touching the 175 call sites, with 45 of 45 output files byte-identical.",
  "Pipeline qui transforme 71 fichiers Word, PDF et PowerPoint en une table de 66 histoires uniques, anonymisée avec spaCy, et remplace environ 40 heures de lecture manuelle ; puis analyse de l’Année 3 et recommandations.":
    "A pipeline that turns 71 Word, PDF and PowerPoint files into a table of 66 unique stories, anonymized with spaCy, replacing about 40 hours of manual reading; then the Year 3 analysis and recommendations.",
  "03 / CHANGER LA FONDATION SANS RIEN CASSER":
    "03 / CHANGING THE FOUNDATION WITHOUT BREAKING ANYTHING",
  "Remplacer la couche d’accès aux données, à résultat identique.":
    "Replacing the data access layer, with identical results.",
  "La lecture et l’écriture des fichiers, en local comme dans Fabric, étaient codées dans un module interne de 589 lignes. L’équipe venait de les sortir dans une bibliothèque commune, réutilisable par d’autres projets, et le pipeline devait l’adopter sans rien changer à ses résultats.":
    "Reading and writing files, locally and in Fabric, lived in a 589-line internal module. The team had just moved this into a shared library other projects could reuse, and the pipeline had to adopt it without changing any of its results.",
  "Un adaptateur de 84 lignes qui garde la même interface que l’ancien module, pour que les 175 appels du pipeline restent inchangés. J’ai aussi corrigé l’installation du dépôt partagé et documenté les dépendances.":
    "An 84-line adapter that keeps the old module's interface, so the pipeline's 175 call sites stay unchanged. I also fixed the shared repository's installation and documented the dependencies.",
  "Comparées à une exécution de référence, les 45 sorties et les 13 classeurs Excel sont identiques au bit près, et les 12 tests passent. Le changement a été proposé en revue avec une description complète.":
    "Compared with a reference run, all 45 outputs and 13 Excel workbooks are byte-identical, and all 12 tests pass. The change went up for review with a full description.",
  "04 / DU TEXTE LIBRE À L’ANALYSE":
    "04 / FROM FREE TEXT TO ANALYSIS",
  "05 / TRAVAILLER AVEC DES DONNÉES PROTÉGÉES":
    "05 / WORKING WITH PROTECTED DATA",
  "66 histoires uniques et anonymisées, environ 40 heures de lecture manuelle remplacées par une relance de quelques minutes, et l’analyse de l’Année 3 : 7 constats, des graphiques et 4 recommandations pour un format de rapport standard, présentés à ma gestionnaire.":
    "66 unique, anonymized stories, about 40 hours of manual reading replaced by a rerun of a few minutes, and the Year 3 analysis: 7 findings, charts and 4 recommendations for a standard reporting format, presented to my manager.",
  "Mes tests reposent sur des données synthétiques, pour que l’équipe puisse les relancer sans risque. Pour préparer l’extracteur Fabric, j’ai exploré les tables en lecture seule, par leur catalogue uniquement, sans jamais afficher de lignes.":
    "My tests run on synthetic data, so the team can rerun them safely. To prepare the Fabric extractor, I explored the tables read-only, through their catalog alone, without ever displaying rows.",
  "Terminer l’extracteur qui lit les rapports dans les couches bronze et silver de Fabric (les 67 mesures d’un des deux rapports sont déjà retrouvées), réécrire deux étapes en PySpark en comparant résultats et temps avec pandas, et laisser un document de passation complet.":
    "Finish the extractor that reads the reports from Fabric's bronze and silver layers (all 67 measures of one of the two reports are already mapped), rewrite two stages in PySpark while comparing results and runtimes with pandas, and leave a complete handoff document.",
  "ROBOTIQUE / STATION SOL / CAPSTONE":
    "ROBOTICS / GROUND STATION / CAPSTONE",
  "Suivre une mission de recherche, sans jamais piloter le drone.":
    "Following a search mission, without ever flying the drone.",
  "Un projet de fin d’études mené à cinq : ARDus, un drone autonome de recherche et sauvetage qui balaie une zone et repère les victimes avec une caméra thermique. J’ai conçu et développé sa station sol, Mission Control : une application web React et un serveur Node.js pour planifier la recherche, vérifier que le drone est prêt, suivre la mission en direct et revoir le vol.":
    "A five-person capstone project: ARDus, an autonomous search-and-rescue drone that sweeps an area and finds victims with a thermal camera. I designed and built its ground station, Mission Control: a React web app and a Node.js server to plan the search, check that the drone is ready, follow the mission live and review the flight.",
  "vérifications contre le vrai logiciel PX4 (SITL)":
    "checks against the real PX4 software (SITL)",
  "vérifications de bout en bout dans un navigateur":
    "end-to-end checks in a browser",
  "tests du serveur":
    "server tests",
  "écrans, du plan à la revue du vol":
    "screens, from planning to flight review",
  "sources de données, une seule interface":
    "data sources, one interface",
  "problèmes d’intégration relevés pour l’équipe":
    "integration issues raised for the team",
  "SÉCURITÉ":
    "SAFETY",
  "Une interface qui ne pilote pas":
    "An interface that doesn't fly",
  "Le logiciel de bord vole déjà en mode Offboard et le pilote garde la radiocommande. Pour éviter un second canal de commande, l’interface planifie, surveille et documente. Seuls Retour au point de départ et Atterrissage existent, en urgence, avec une confirmation en deux clics, et c’est le serveur qui applique ces règles.":
    "The onboard software already flies in Offboard mode and the pilot keeps the RC transmitter. To avoid a second command channel, the interface plans, monitors and documents. Only Return to Launch and Land exist, as emergency commands with a two-click confirmation, and the server enforces these rules.",
  "FIABILITÉ":
    "RELIABILITY",
  "Perdre la liaison sans perdre le drone":
    "Losing the link without losing the drone",
  "Si la télémétrie se coupe, le drone continue sa mission. L’interface affiche une bannière rouge avec un compteur, grise les données de plus de 2 secondes, garde la dernière position connue et se reconnecte seule.":
    "If telemetry drops, the drone keeps flying its mission. The interface shows a red banner with a counter, greys out data older than 2 seconds, keeps the last known position and reconnects on its own.",
  "INTÉGRATION":
    "INTEGRATION",
  "Avancer sans attendre le matériel":
    "Moving forward without waiting for hardware",
  "Un simulateur qui reprend les fichiers de configuration et les noms de messages de l’équipe a permis de développer l’interface en parallèle du drone. La liaison MAVLink a ensuite été validée contre le vrai logiciel PX4 en simulation, dans Docker.":
    "A simulator that reuses the team's configuration files and message names let me build the interface in parallel with the drone. The MAVLink link was then validated against the real PX4 software in simulation, in Docker.",
  "Planification : zone dessinée sur une carte satellite, balayage en allers-retours calculé à partir de l’empreinte de la caméra thermique, aperçu du trajet et refus de tout plan à plus de 500 m du point de départ.":
    "Planning: the area is drawn on a satellite map, a lawnmower pattern is computed from the thermal camera's footprint, the path is previewed, and any plan more than 500 m from home is refused.",
  "Pré-vol : liste de contrôle en direct (liaison, PX4, GPS, radiocommande, batteries, caméras) qui bloque le départ tant qu’un point est rouge.":
    "Pre-flight: a live checklist (link, PX4, GPS, RC, batteries, cameras) that blocks the start while any item is red.",
  "Suivi en direct : position, trajet, état de mission, batteries et cibles détectées, avec l’âge de chaque donnée affiché.":
    "Live tracking: position, path, mission state, batteries and detected targets, with the age of every value shown.",
  "Revue après le vol : zone réellement couverte, cibles trouvées, rapport imprimable et export CSV pour l’équipe de secours.":
    "Post-flight review: the area actually covered, targets found, a printable report and a CSV export for the rescue team.",
  "Serveur Node.js avec trois sources interchangeables : simulateur, MAVLink en lecture seule par la radio SiK, et ROS 2 par rosbridge.":
    "A Node.js server with three interchangeable sources: a simulator, read-only MAVLink over the SiK radio, and ROS 2 through rosbridge.",
  "Exigences, conception et validation rédigées dans le rapport final de l’équipe.":
    "Requirements, design and validation written up in the team's final report.",
  "ARDus est le projet de fin d’études de notre équipe de cinq : un drone autonome (Holybro X500, Pixhawk 6C sous PX4, Raspberry Pi 5 sous ROS 2) qui cherche des victimes avec une caméra thermique et une caméra visible.":
    "ARDus is our five-person team's capstone project: an autonomous drone (Holybro X500, Pixhawk 6C running PX4, Raspberry Pi 5 running ROS 2) that searches for victims with a thermal camera and a visible-light camera.",
  "Mon rôle : la station sol":
    "My role: the ground station",
  "J’ai défini les exigences et les maquettes de l’interface au rapport de mi-session, puis développé l’application : 4 écrans, la politique de commandes, l’enregistrement des vols et le rapport de mission. J’ai aussi construit le simulateur qui imite la pile logicielle du drone.":
    "I defined the interface's requirements and wireframes in the midterm report, then built the app: 4 screens, the command policy, flight recording and the mission report. I also built the simulator that mirrors the drone's software stack.",
  "Comment je l’ai vérifiée":
    "How I verified it",
  "19 tests du serveur, puis un navigateur automatisé qui fait une mission complète comme un opérateur (106 vérifications), et enfin 33 vérifications sur 33 contre PX4 en simulation, où l’affichage de l’interface est comparé en continu à l’état réel de l’autopilote. Les tests ont aussi permis de trouver et corriger 2 vrais bugs.":
    "19 server tests, then an automated browser that flies a full mission like an operator (106 checks), and finally 33 of 33 checks against PX4 in simulation, where the interface's display is compared continuously with the autopilot's real state. The tests also caught 2 real bugs, which I fixed.",
  "Ce que j’ai apporté à l’équipe":
    "What I brought to the team",
  "En intégrant l’interface, j’ai relevé 5 problèmes d’intégration entre sous-groupes (paramètres de sécurité de PX4, format des détections du FPGA, choix de la carte FPGA, démarrage d’une mission depuis l’interface, format des fichiers de vol) et proposé les interfaces à construire.":
    "While integrating the interface, I raised 5 integration issues between sub-teams (PX4 safety parameters, the FPGA detection format, the choice of FPGA board, starting a mission from the interface, the flight file format) and proposed the interfaces to build.",
  "La suite":
    "Next steps",
  "L’interface fonctionne en simulation et contre PX4 en simulation. Le branchement au Raspberry Pi et au vrai drone est prévu à la session d’hiver, avec un test au banc sans hélices puis un test en vol. Les détections montrées en démo sont encore simulées.":
    "The interface works in simulation and against PX4 in simulation. Connecting it to the Raspberry Pi and the real drone is planned for the winter term, with a props-off bench test and then a flight test. The detections shown in the demo are still simulated.",
};

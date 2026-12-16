import { ArrowUpRight, Plus } from "lucide-react";
import { useLanguage } from "../i18n";

// Dates and contributions come from Azzam's CV and his detailed internship notes
// (October 2026): Aspen / StaffAllocator sources, Spark SQL transformations,
// Delta tables, Fabric User Data Functions and the Optania cache.
const contributions = [
  [
    "Pipelines Spark",
    "Pipelines Spark SQL et PySpark dans Microsoft Fabric qui croisent les dossiers élèves d’Aspen et les prévisions de StaffAllocator, puis matérialisent les résultats en tables Delta.",
  ],
  [
    "Règles métier et effectifs",
    "Calcul des effectifs par école, année et niveau (initial, préinscrits, arrivés) : dernière inscription avec ROW_NUMBER, bornes d’année avec LEAD, unpivot et comptages sans doublons.",
  ],
  [
    "Exposition en API",
    "Fonctions Microsoft Fabric User Data Functions en Python qui exposent les tables de l’entrepôt en JSON, avec requêtes paramétrées, sérialisation des types et identifiants MD5 stables.",
  ],
  [
    "Performance applicative",
    "Cache Java et optimisation SQL dans Optania : des recalculs de 10 à 15 minutes deviennent une consultation quasi instantanée, et l’outil remplace les rapports d’état envoyés à la main par courriel.",
  ],
];

// AAFC (AAC) internship, Nov.–Dec. 2026, from Azzam's internship log and work
// notes. Protected B rules: only structure, counts and synthetic results here,
// never the content of the data.
const aacContributions = [
  [
    "Publications scientifiques",
    "Pipeline Python qui découpe des listes de citations écrites à la main, les enrichit avec l’API REST d’OpenAlex et les valide : 248 publications pour 81 projets financés, 64 DOI retrouvés, environ 2 minutes au lieu d’une douzaine d’heures de recherche manuelle.",
  ],
  [
    "Migration Cognos vers Fabric",
    "Correspondance de 156 champs des anciens rapports IBM Cognos avec 711 colonnes Microsoft Fabric, dont 82 % trouvés automatiquement par un script de correspondance approximative.",
  ],
  [
    "Pipeline de bout en bout",
    "Plus de 10 corrections (générateur de données synthétiques, imports, cas de tableaux vides) pour faire tourner de bout en bout le pipeline de qualité des données en 8 étapes de l’équipe, fusionnées après revue.",
  ],
  [
    "Intégrité des lignes",
    "Vérificateur qui suit chaque ligne des 6 fichiers sources à travers 3 étapes et détecte 4 types d’erreurs, couvert par 9 tests pytest et présenté en démo à la responsable du pipeline.",
  ],
  [
    "Accès aux données partagé",
    "Passage du pipeline à une bibliothèque d’accès aux données commune : un adaptateur de 84 lignes remplace un module de 589 lignes, sans toucher aux 175 appels, avec 45 fichiers sur 45 identiques au bit près.",
  ],
  [
    "Documents non structurés",
    "Pipeline qui transforme 71 fichiers Word, PDF et PowerPoint en une table de 66 histoires uniques, anonymisée avec spaCy, et remplace environ 40 heures de lecture manuelle ; puis analyse de l’Année 3 et recommandations.",
  ],
];

const sriSteps = [
  [
    "Découper les citations",
    "Séparer des listes écrites à la main : citations collées, numérotation, lignes avec seulement une URL, mentions d’éditeurs et DOI.",
  ],
  [
    "Enrichir avec OpenAlex",
    "Rechercher chaque publication par l’API REST, avec un cache local et une clé d’API gardée hors du code.",
  ],
  [
    "Valider chaque citation",
    "Comparer la citation à la fiche OpenAlex et lui donner un statut : validée, complétée automatiquement ou erreur à corriger.",
  ],
  [
    "Livrer dans le dépôt",
    "Pousser le module dans le dépôt de l’équipe, sans données ni clé, et exporter les résultats pour les analystes.",
  ],
];

const pipelineSteps = [
  [
    "Partir du contrat d’API",
    "Identifier les champs attendus par l’application consommatrice, comme InfoDot, et les règles métier à respecter.",
  ],
  [
    "Explorer les sources",
    "Analyser les tables d’Aspen (élèves, inscriptions, écoles, horaires) et les prévisions de StaffAllocator dans leurs Lakehouses.",
  ],
  [
    "Transformer en Spark SQL",
    "Nettoyer, normaliser, joindre et agréger avec des CTE, des fonctions analytiques et des unpivot.",
  ],
  [
    "Matérialiser en tables Delta",
    "Persister le résultat dans l’entrepôt pour le rendre accessible depuis le SQL Endpoint.",
  ],
  [
    "Exposer par une fonction",
    "Développer la Fabric User Data Function en Python qui interroge la table et renvoie une réponse JSON paramétrée.",
  ],
  [
    "Valider et documenter",
    "Vérifier les résultats et le contrat, faire réviser dans Azure DevOps et documenter l’endpoint dans Confluence.",
  ],
];

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section
      className="experience-section wrap"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <p className="eyebrow">{t("02 / EXPÉRIENCE PROFESSIONNELLE")}</p>
        <div className="heading-row">
          <h2 id="experience-title">
            {t("Au sein d’une équipe.")}
            <br />
            <span className="muted-heading">{t("Sur des besoins réels.")}</span>
          </h2>
          <p>
            {t("Ingénierie des données, API")}
            <br />
            {t("et amélioration d’outils internes.")}
          </p>
        </div>
      </div>
      <div className="experience-block">
        <article className="experience-card" aria-labelledby="aac-role">
          <div className="experience-employer">
            <div className="experience-monogram" aria-hidden="true">
              AAC
              <ArrowUpRight size={19} aria-hidden="true" />
            </div>
            <p className="experience-organization">
              {t("Agriculture et Agroalimentaire Canada")}
            </p>
            <p className="experience-location">Ottawa, Ontario</p>
            <p className="experience-period">
              <time dateTime="2026-11">{t("Novembre 2026")}</time>
              <span aria-hidden="true"> — </span>
              <time dateTime="2026-12">{t("Décembre 2026")}</time>
            </p>
            <p className="experience-location">
              {t("Gouvernement fédéral, données Protégé B")}
            </p>
            <a
              className="experience-employer-link"
              href="https://agriculture.canada.ca/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("AAC")}
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="experience-work">
            <p className="eyebrow">{t("STAGE / INGÉNIERIE DES DONNÉES")}</p>
            <h3 id="aac-role">{t("Stagiaire en ingénierie des données")}</h3>
            <p className="experience-intro">
              {t(
                "Aider l’équipe à migrer les données de rapports d’un programme agricole fédéral d’Oracle et IBM Cognos vers Microsoft Fabric, avec des pipelines Python fiables, testés et conformes aux règles de sécurité.",
              )}
            </p>
            <ul className="experience-contributions">
              {aacContributions.map(([title, description]) => (
                <li key={title}>
                  <h4>{t(title)}</h4>
                  <p>{t(description)}</p>
                </li>
              ))}
            </ul>
            <div
              className="tags"
              aria-label={t("Technologies utilisées pendant le stage")}
            >
              {[
                "Python",
                "pandas",
                "pytest",
                "spaCy",
                "API REST",
                "Microsoft Fabric",
                "T-SQL",
                "IBM Cognos",
                "Git",
                "Azure DevOps",
              ].map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </article>
        <div className="experience-highlight">
          <p className="eyebrow">
            {t("CONTRIBUTION CONCRÈTE / INTÉGRITÉ DES DONNÉES")}
          </p>
          <h3>{t("Chaque ligne garde son identité, de la source à la sortie.")}</h3>
          <p>
            {t(
              "Le pipeline de l’équipe nettoie et valide plusieurs années de données de projets en 8 étapes, avant sa migration vers Fabric. J’ai construit un vérificateur qui suit chaque ligne depuis les fichiers bruts jusqu’aux sorties prétraitées et taguées : il signale une ligne dupliquée, perdue, rattachée au mauvais projet ou apparue de nulle part, tout en acceptant les cas normaux comme les lignes découpées.",
            )}
          </p>
        </div>
        <details className="engineering experience-details">
          <summary>
            <span>
              {t("Approfondir mon stage à AAC")}
              <small>
                {t("Pipelines, tests, documents non structurés & sécurité")}
              </small>
            </span>
            <Plus size={22} />
          </summary>
          <div className="engineering-content">
            <section aria-labelledby="sri-title">
              <p className="eyebrow">{t("01 / DES CITATIONS AUX DONNÉES")}</p>
              <h3 id="sri-title">
                {t("Des listes écrites à la main, transformées en données vérifiées.")}
              </h3>
              <p className="experience-detail-intro">
                {t(
                  "Les projets financés listaient leurs publications en texte libre, sans format commun. Il fallait les compter, les relier à une source fiable et repérer les erreurs.",
                )}
              </p>
              <ol className="pipeline-steps">
                {sriSteps.map(([title, text], index) => (
                  <li key={title}>
                    <span className="pipeline-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <h4>{t(title)}</h4>
                      <p>{t(text)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="internship-case" aria-labelledby="rowid-title">
              <p className="eyebrow">{t("02 / TRACER CHAQUE LIGNE")}</p>
              <h3 id="rowid-title">
                {t("Prouver qu’aucune étape n’abîme les données.")}
              </h3>
              <div className="internship-case-grid">
                <div>
                  <h4>{t("Le problème observé")}</h4>
                  <p>
                    {t(
                      "Si une jointure ou une fusion déplace une ligne vers un autre projet, le pipeline continue sans prévenir, et le résultat final est faux. Les données synthétiques de l’équipe ne pouvaient plus être régénérées : des lignes de scénario recevaient le même identifiant que leur ligne d’origine.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Mon intervention")}</h4>
                  <p>
                    {t(
                      "Un module de vérification qui compare les identifiants des fichiers bruts avec ceux des sorties de chaque étape, et une fonction qui compare deux exécutions. Neuf tests pytest couvrent les cas normaux et les vrais problèmes. J’ai aussi corrigé le générateur pour donner à chaque ligne de scénario un identifiant unique et stable.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Le résultat")}</h4>
                  <p>
                    {t(
                      "Un contrôle réutilisable sur les vraies données, dont le rapport ne contient que des identifiants et des comptes, et des données synthétiques qui tournent de nouveau de bout en bout. Les deux branches ont été proposées en revue.",
                    )}
                  </p>
                </div>
              </div>
            </section>
            <section className="internship-case" aria-labelledby="dataaccess-title">
              <p className="eyebrow">{t("03 / CHANGER LA FONDATION SANS RIEN CASSER")}</p>
              <h3 id="dataaccess-title">
                {t("Remplacer la couche d’accès aux données, à résultat identique.")}
              </h3>
              <div className="internship-case-grid">
                <div>
                  <h4>{t("Le problème observé")}</h4>
                  <p>
                    {t(
                      "La lecture et l’écriture des fichiers, en local comme dans Fabric, étaient codées dans un module interne de 589 lignes. L’équipe venait de les sortir dans une bibliothèque commune, réutilisable par d’autres projets, et le pipeline devait l’adopter sans rien changer à ses résultats.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Mon intervention")}</h4>
                  <p>
                    {t(
                      "Un adaptateur de 84 lignes qui garde la même interface que l’ancien module, pour que les 175 appels du pipeline restent inchangés. J’ai aussi corrigé l’installation du dépôt partagé et documenté les dépendances.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Le résultat")}</h4>
                  <p>
                    {t(
                      "Comparées à une exécution de référence, les 45 sorties et les 13 classeurs Excel sont identiques au bit près, et les 12 tests passent. Le changement a été proposé en revue avec une description complète.",
                    )}
                  </p>
                </div>
              </div>
            </section>
            <section className="internship-case" aria-labelledby="stories-title">
              <p className="eyebrow">{t("04 / DU TEXTE LIBRE À L’ANALYSE")}</p>
              <h3 id="stories-title">
                {t("71 fichiers hétérogènes, une seule table exploitable.")}
              </h3>
              <div className="internship-case-grid">
                <div>
                  <h4>{t("Le problème observé")}</h4>
                  <p>
                    {t(
                      "Les provinces et territoires envoyaient leurs histoires de réussite en Word, PDF, PowerPoint ou texte, sans structure commune, avec des noms de personnes et d’entreprises à retirer.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Mon intervention")}</h4>
                  <p>
                    {t(
                      "Un pipeline relançable en une commande : lecture de tous les formats, extraction de la province, de la priorité et de l’année, détection des doublons, et caviardage des noms avec spaCy et une liste de corrections.",
                    )}
                  </p>
                </div>
                <div>
                  <h4>{t("Le résultat")}</h4>
                  <p>
                    {t(
                      "66 histoires uniques et anonymisées, environ 40 heures de lecture manuelle remplacées par une relance de quelques minutes, et l’analyse de l’Année 3 : 7 constats, des graphiques et 4 recommandations pour un format de rapport standard, présentés à ma gestionnaire.",
                    )}
                  </p>
                </div>
              </div>
            </section>
            <section
              className="internship-case"
              aria-labelledby="security-title"
            >
              <p className="eyebrow">{t("05 / TRAVAILLER AVEC DES DONNÉES PROTÉGÉES")}</p>
              <h3 id="security-title">
                {t("La sécurité comme contrainte de conception.")}
              </h3>
              <div className="investigation-story">
                <p>
                  {t(
                    "J’ai travaillé avec des données Protégé A et B, avec une cote de fiabilité obtenue par le ministère. Aucune table n’a quitté l’environnement sécurisé, et le dépôt ne contient ni données, ni cache, ni clé d’API.",
                  )}
                </p>
                <p>
                  {t(
                    "Mes tests reposent sur des données synthétiques, pour que l’équipe puisse les relancer sans risque. Pour préparer l’extracteur Fabric, j’ai exploré les tables en lecture seule, par leur catalogue uniquement, sans jamais afficher de lignes.",
                  )}
                </p>
              </div>
            </section>
            <div className="experience-takeaway">
              <h4>{t("La suite, d’ici la fin du stage")}</h4>
              <p>
                {t(
                  "Terminer l’extracteur qui lit les rapports dans les couches bronze et silver de Fabric (les 67 mesures d’un des deux rapports sont déjà retrouvées), réécrire deux étapes en PySpark en comparant résultats et temps avec pandas, et laisser un document de passation complet.",
                )}
              </p>
            </div>
          </div>
        </details>
      </div>
      <div className="experience-block">
      <article className="experience-card" aria-labelledby="cecce-role">
        <div className="experience-employer">
          <div className="experience-monogram" aria-hidden="true">
            CECCE
            <ArrowUpRight size={19} aria-hidden="true" />
          </div>
          <p className="experience-organization">
            Conseil des écoles catholiques du Centre-Est
          </p>
          <p className="experience-location">Ottawa, Ontario</p>
          <p className="experience-period">
            <time dateTime="2025-05">{t("Mai 2025")}</time>
            <span aria-hidden="true"> — </span>
            <time dateTime="2026-01">{t("Janvier 2026")}</time>
          </p>
          <p className="experience-location">
            {t("9 mois au sein d’une équipe technique")}
          </p>
          <a
            className="experience-employer-link"
            href="https://www.ecolecatholique.ca/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Le CECCE")}
            <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="experience-work">
          <p className="eyebrow">
            {t("STAGE / INGÉNIERIE DES DONNÉES & BACKEND")}
          </p>
          <h3 id="cecce-role">{t("Stagiaire en développement logiciel")}</h3>
          <p className="experience-intro">
            {t(
              "Transformer les données scolaires de plusieurs systèmes en tables fiables et en API utilisées par les applications du conseil scolaire.",
            )}
          </p>
          <ul className="experience-contributions">
            {contributions.map(([title, description]) => (
              <li key={title}>
                <h4>{t(title)}</h4>
                <p>{t(description)}</p>
              </li>
            ))}
          </ul>
          <div
            className="tags"
            aria-label={t("Technologies utilisées pendant le stage")}
          >
            {[
              "Spark SQL",
              "PySpark",
              "Python",
              "Microsoft Fabric",
              "Delta Lake",
              "SQL",
              "Java",
              "Azure DevOps",
              "Confluence",
            ].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </article>
      <div className="experience-highlight">
        <p className="eyebrow">{t("CONTRIBUTION CONCRÈTE / OPTANIA")}</p>
        <h3>{t("Consulter les résultats, sans tout recalculer.")}</h3>
        <p>
          {t(
            "Optania est l’outil de contrôle des données de l’équipe. J’ai développé un cache Java et optimisé des traitements SQL : les derniers résultats se consultent sans relancer des calculs de 10 à 15 minutes, avec la date de dernière actualisation et un recalcul à la demande. L’outil a remplacé les rapports d’état des bases de données rédigés et envoyés à la main par courriel.",
          )}
        </p>
      </div>
      <details className="engineering experience-details">
        <summary>
          <span>
            {t("Approfondir mon stage au CECCE")}
            <small>
              {t("Pipelines, API, optimisation & résolution de problèmes")}
            </small>
          </span>
          <Plus size={22} />
        </summary>
        <div className="engineering-content">
          <section aria-labelledby="pipeline-title">
            <p className="eyebrow">{t("01 / DES SOURCES À L’API")}</p>
            <h3 id="pipeline-title">
              {t("Une chaîne complète, d’Aspen jusqu’à l’application.")}
            </h3>
            <p className="experience-detail-intro">
              {t(
                "Les données d’Aspen et de StaffAllocator arrivaient dans plusieurs Lakehouses Microsoft Fabric. Mon travail couvrait la transformation en Spark SQL, la matérialisation en tables Delta et l’exposition par des fonctions consommées par des applications comme InfoDot.",
              )}
            </p>
            <ol className="pipeline-steps">
              {pipelineSteps.map(([title, text], index) => (
                <li key={title}>
                  <span className="pipeline-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h4>{t(title)}</h4>
                    <p>{t(text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="internship-case" aria-labelledby="counts-title">
            <p className="eyebrow">{t("02 / COMPTER CHAQUE ÉLÈVE UNE FOIS")}</p>
            <h3 id="counts-title">
              {t("Des effectifs fiables malgré des données qui se recoupent.")}
            </h3>
            <div className="internship-case-grid">
              <div>
                <h4>{t("Le problème observé")}</h4>
                <p>
                  {t(
                    "Un même élève pouvait avoir plusieurs inscriptions dans Aspen, et les jointures entre élèves, écoles et horaires risquaient de le compter plusieurs fois. Les prévisions de StaffAllocator arrivaient en colonnes, une par niveau.",
                  )}
                </p>
              </div>
              <div>
                <h4>{t("Mon intervention")}</h4>
                <p>
                  {t(
                    "Garder la dernière inscription de chaque élève avec ROW_NUMBER, rattacher les inscriptions à la bonne année scolaire avec LEAD, passer les prévisions en lignes par unpivot et compter avec COUNT DISTINCT, y compris pour les classes distinctes.",
                  )}
                </p>
              </div>
              <div>
                <h4>{t("Le résultat")}</h4>
                <p>
                  {t(
                    "Des indicateurs initial, préinscrits et arrivés par école, année et niveau, alignés sur le contrat de l’API et identifiés par des clés MD5 stables.",
                  )}
                </p>
              </div>
            </div>
          </section>
          <section className="internship-case" aria-labelledby="optania-title">
            <p className="eyebrow">{t("03 / OPTIMISATION D’OPTANIA")}</p>
            <h3 id="optania-title">
              {t(
                "Réutiliser les résultats. Garder le contrôle sur leur fraîcheur.",
              )}
            </h3>
            <div className="internship-case-grid">
              <div>
                <h4>{t("Le problème observé")}</h4>
                <p>
                  {t(
                    "Certains contrôles relançaient de nombreux traitements SQL, qui pouvaient prendre environ 10 à 15 minutes, même lorsque des résultats récents avaient déjà été calculés. L’état des bases de données était donc encore rédigé et envoyé à la main par courriel.",
                  )}
                </p>
              </div>
              <div>
                <h4>{t("Mon intervention")}</h4>
                <p>
                  {t(
                    "Optimiser une partie de la logique SQL et développer un cache Java des derniers résultats, avec une indication de la dernière actualisation et un recalcul déclenché volontairement par l’utilisateur.",
                  )}
                </p>
              </div>
              <div>
                <h4>{t("Le résultat")}</h4>
                <p>
                  {t(
                    "Une consultation quasi instantanée des résultats disponibles, et un outil assez utile pour remplacer les rapports envoyés à la main. L’utilisateur peut toujours demander des données actualisées.",
                  )}
                </p>
              </div>
            </div>
          </section>
          <section
            className="internship-case"
            aria-labelledby="investigation-title"
          >
            <p className="eyebrow">{t("04 / INVESTIGUER AVANT DE CONCLURE")}</p>
            <h3 id="investigation-title">
              {t("Comprendre où se trouve vraiment le problème.")}
            </h3>
            <div className="investigation-story">
              <p>
                {t(
                  "Face à des résultats inattendus, j’ai reproduit l’anomalie, revérifié la logique Python, examiné la requête SQL et comparé les résultats intermédiaires. En présentant mes recherches à un ingénieur, nous avons identifié un écart provenant des données sources.",
                )}
              </p>
              <p>
                {t(
                  "J’ai aussi diagnostiqué des échecs de matérialisation Spark, une vue temporaire utilisée comme objet persistant, des noms de tables mal qualifiés et une fonction qui exigeait un paramètre absent du contrat de l’API. Chaque cas m’a appris à isoler une étape à la fois.",
                )}
              </p>
            </div>
          </section>
          <div className="experience-takeaway">
            <h4>{t("Une méthode de travail que je garde aujourd’hui")}</h4>
            <p>
              {t(
                "Comprendre le besoin, respecter les conventions d’une base de code existante, expliquer mes choix, intégrer les retours de revue et refaire les validations avant l’intégration. Ce stage m’a appris à conjuguer autonomie et collaboration avec des développeurs et des ingénieurs.",
              )}
            </p>
          </div>
        </div>
      </details>
      </div>
    </section>
  );
}

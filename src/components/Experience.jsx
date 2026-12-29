import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n";

// Only structure, counts and synthetic results for AAFC (Protected B data):
// never the content of the data.
const jobs = [
  {
    id: "aac",
    monogram: "AAC",
    organization: "Agriculture et Agroalimentaire Canada",
    start: ["2026-11", "Novembre 2026"],
    end: ["2026-12", "Décembre 2026"],
    note: "Gouvernement fédéral, données Protégé B",
    href: "https://agriculture.canada.ca/",
    link: "AAC",
    eyebrow: "STAGE / INGÉNIERIE DES DONNÉES",
    role: "Stagiaire en ingénierie des données",
    intro:
      "Préparer la migration des données d’un programme agricole fédéral vers Microsoft Fabric, avec des pipelines Python fiables et testés.",
    contributions: [
      [
        "≈ 12 heures → 2 minutes",
        "Un pipeline qui extrait, enrichit et valide 248 publications scientifiques avec l’API OpenAlex. 64 DOI manquants retrouvés.",
      ],
      [
        "Migration vers Fabric",
        "156 champs Cognos reliés à 711 colonnes, dont 82 % automatiquement, puis un extracteur qui reconstruit 6 anciens rapports.",
      ],
      [
        "589 → 84 lignes",
        "L’accès aux données du pipeline principal remplacé par un adaptateur : 45 fichiers de sortie sur 45 restent identiques.",
      ],
      [
        "Qualité et PySpark",
        "Un contrôle qui suit chaque ligne de la source à la sortie, et deux étapes portées en PySpark avec les mêmes résultats que pandas sur des données synthétiques. Plus de 90 tests.",
      ],
    ],
    technologies: [
      "Python",
      "pandas",
      "PySpark",
      "pytest",
      "Microsoft Fabric",
      "Azure DevOps",
    ],
  },
  {
    id: "cecce",
    monogram: "CECCE",
    organization: "Conseil des écoles catholiques du Centre-Est",
    start: ["2025-05", "Mai 2025"],
    end: ["2026-01", "Janvier 2026"],
    note: "9 mois au sein d’une équipe technique",
    href: "https://www.ecolecatholique.ca/",
    link: "Le CECCE",
    eyebrow: "STAGE / INGÉNIERIE DES DONNÉES & BACKEND",
    role: "Stagiaire en développement logiciel",
    intro:
      "Transformer les données scolaires de plusieurs systèmes en tables fiables et en API utilisées par les applications du conseil scolaire.",
    contributions: [
      [
        "15 minutes → quasi instantané",
        "Un cache Java pour l’outil de contrôle des données de l’équipe, qui a remplacé les rapports envoyés à la main par courriel.",
      ],
      [
        "Pipelines Spark",
        "Des données d’élèves et de prévisions croisées en Spark SQL et PySpark, sans compter un élève deux fois.",
      ],
      [
        "API de données",
        "Des fonctions Python dans Microsoft Fabric qui renvoient les effectifs en JSON aux applications internes.",
      ],
    ],
    technologies: [
      "PySpark",
      "Spark SQL",
      "Python",
      "Java",
      "Microsoft Fabric",
      "Azure DevOps",
    ],
  },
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
      {jobs.map((job) => (
        <div className="experience-block" key={job.id}>
          <article
            className="experience-card"
            aria-labelledby={`${job.id}-role`}
          >
            <div className="experience-employer">
              <div className="experience-monogram" aria-hidden="true">
                {t(job.monogram)}
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
              <p className="experience-organization">{t(job.organization)}</p>
              <p className="experience-location">Ottawa, Ontario</p>
              <p className="experience-period">
                <time dateTime={job.start[0]}>{t(job.start[1])}</time>
                <span aria-hidden="true"> — </span>
                <time dateTime={job.end[0]}>{t(job.end[1])}</time>
              </p>
              <p className="experience-location">{t(job.note)}</p>
              <a
                className="experience-employer-link"
                href={job.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(job.link)}
                <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="experience-work">
              <p className="eyebrow">{t(job.eyebrow)}</p>
              <h3 id={`${job.id}-role`}>{t(job.role)}</h3>
              <p className="experience-intro">{t(job.intro)}</p>
              <ul className="experience-contributions">
                {job.contributions.map(([title, description]) => (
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
                {job.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      ))}
    </section>
  );
}

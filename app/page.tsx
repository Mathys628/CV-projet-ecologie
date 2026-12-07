const experiences = [
  {
    title: "Stage testeur — Worldline",
    date: "Avril 2026 – Juin 2026",
    description:
      "Création d’une application permettant de comparer des spécifications bancaires et de générer un rapport à l’aide de tests automatisés.",
    tags: ["Robot Framework", "Selenium", "Tests", "Anglais"],
  },
  {
    title: "Site web Cinéhub",
    date: "2024 – 2025",
    description:
      "Conception d’un site web dynamique avec Laravel, PHP et Git.",
    tags: ["Laravel", "PHP", "Git"],
  },
  {
    title: "Jeu Bomberman",
    date: "2024 – 2025",
    description:
      "Développement en Java des mécaniques du jeu : déplacements du joueur, placement de bombes et gestion de la victoire. Interface graphique réalisée avec JavaFX.",
    tags: ["Java", "JavaFX"],
  },
  {
    title: "SAÉ — Synthétiseur et blog musical",
    date: "2024 – 2025",
    description:
      "Développement d’un synthétiseur Java capable de lire des fichiers XML et de produire différents instruments. Réalisation également d’un blog musical avec Laravel pendant un marathon du web de 48 heures, en équipe.",
    tags: ["Java", "XML", "Laravel", "SQL", "Travail d’équipe"],
  },
];

const skills = [
  { name: "HTML / CSS", level: "Web" },
  { name: "TypeScript", level: "Web" },
  { name: "React / Angular", level: "Frameworks" },
  { name: "PHP / Laravel", level: "Web" },
  { name: "Java / JavaFX", level: "Programmation" },
  { name: "Python", level: "Programmation" },
  { name: "SQL", level: "Données" },
  { name: "Bash / Git", level: "Outils" },
  { name: "Robot Framework", level: "Tests" },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#accueil" aria-label="Retour à l’accueil">
          Mathys GASPARD
        </a>
        <nav aria-label="Navigation principale">
          <a href="#profil">Profil</a>
          <a href="#experiences">Expériences</a>
          <a href="#competences">Compétences</a>
          <a href="#formation">Formation</a>
          <a className="nav-contact" href="#contact">Me contacter</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> BUT Informatique — 3e année</p>
          <h1>Bonjour, moi c’est <span>Mathys Gaspard.</span></h1>
          <p className="hero-text">
            Étudiant en informatique à l’IUT de Lens, j’aime concevoir des
            applications utiles, apprendre de nouvelles technologies et
            transformer des idées en projets concrets.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#experiences">Découvrir mon parcours</a>
            <a className="button button-secondary" href="mailto:gaspardmathys5@gmail.com">M’écrire</a>
          </div>
          <div className="hero-meta">
            <span>Liévin, France</span>
            <span>Permis B</span>
          </div>
        </div>
        <div className="hero-card" aria-label="Présentation">
          <div className="monogram">MG</div>
          <div className="hero-card-line" />
          <p className="hero-card-label">Curieux · Rigoureux · Créatif</p>
          <p className="hero-card-note">Développement web, programmation et systèmes d’information.</p>
          <span className="card-orbit orbit-one" />
          <span className="card-orbit orbit-two" />
        </div>
      </section>

      <section className="intro-band">
        <div className="section-wrap intro-grid">
          <div>
            <h2 id="profil">L’informatique pour <span>créer et résoudre.</span></h2>
            <p>
              Au fil de ma formation, j’ai travaillé sur des applications web,
              des projets Java et des outils de test. J’apprécie autant la
              réflexion technique que la collaboration nécessaire pour mener
              un projet à bien.
            </p>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="experiences">
        <div className="section-heading">
          <div>
            <h2>Expériences & projets</h2>
          </div>
        </div>
        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item" key={item.title}>
              <div className="timeline-index">0{index + 1}</div>
              <div className="timeline-content">
                <div className="item-heading">
                  <h3>{item.title}</h3>
                  <span className="date">{item.date}</span>
                </div>
                <p>{item.description}</p>
                <div className="tags">
                  {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
          <article className="timeline-item">
            <div className="timeline-index">05</div>
            <div className="timeline-content">
              <div className="item-heading">
                <h3>Jeu Pong — projet personnel</h3>
                <span className="date">2023 – 2024</span>
              </div>
              <p>
                Création d’un jeu Pong en Python avec Pygame, jouable contre
                un bot ou à deux sur la même machine.
              </p>
              <div className="tags"><span className="tag">Python</span><span className="tag">Pygame</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="skills-section" id="competences">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <h2>Compétences techniques</h2>
            </div>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span className="skill-category">{skill.level}</span>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap content-section education-section" id="formation">
        <div className="section-heading">
          <div>
            <h2>Formation</h2>
          </div>
        </div>
        <div className="education-list">
          <article className="education-item">
            <div><h3>IUT de Lens</h3><p>Bachelor Universitaire de Technologie (BUT) Informatique — troisième année en cours.</p></div>
            <span className="date">2024 – Aujourd’hui</span>
          </article>
          <article className="education-item">
            <div><h3>Lycée Henri Darras — Liévin</h3><p>Baccalauréat général, spécialités Mathématiques et Numérique et Sciences Informatiques (NSI), mention Bien.</p></div>
            <span className="date">2021 – 2024</span>
          </article>
        </div>
      </section>

      <section className="section-wrap extra-grid">
        <div className="extra-card">
          <h2>Langues</h2>
          <ul className="plain-list">
            <li><span>Français</span><strong>Courant</strong></li>
            <li><span>Anglais</span><strong>B1+</strong></li>
            <li><span>Espagnol</span><strong>B1</strong></li>
          </ul>
        </div>
        <div className="extra-card interests-card">
          <h2>Ce que j'aime.</h2>
          <div className="interest-list">
            <span>Jeux vidéo</span><span>Animés</span><span>Musculation</span><span>Football</span>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="section-wrap footer-inner">
          <div>
            <h2>Contact</h2>
          </div>
          <div className="contact-links">
            <a href="mailto:gaspardmathys5@gmail.com">gaspardmathys5@gmail.com</a>
            <a href="tel:+33767287728">+33 7 67 28 77 28 </a>
            <span className="linkedin-text">LinkedIn : mathys-gaspard</span>
          </div>
        </div>
        <div className="section-wrap footer-bottom">
          <span>© 2026 Mathys Gaspard</span>
          <span>Site conçu avec Next.js · Léger et accessible</span>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </main>
  );
}

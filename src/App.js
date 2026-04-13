import React, { useState, useEffect } from "react";
import "./App.css";
import useScrollReveal from "./useScrollReveal";

/* ───────────── Particle Background ───────────── */
function Particles() {
  const [particles] = useState(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
    })),
  );

  return (
    <div className="particles">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ───────────── Navbar ───────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#accueil", label: "Accueil" },
    { href: "#apropos", label: "À Propos" },
    { href: "#competences", label: "Compétences" },
    { href: "#experience", label: "Expérience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <a href="#accueil" className="nav-logo">
          <span className="logo-icon">S</span>
          <span className="logo-text">Sabir Z.</span>
        </a>

        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* ───────────── Section wrapper with scroll animation ───────────── */
function Section({ id, className, children, delay = 0 }) {
  const [ref, isVisible] = useScrollReveal(0.1);

  return (
    <section
      id={id}
      ref={ref}
      className={`section ${className || ""} ${isVisible ? "reveal" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

/* ───────────── Animated counter ───────────── */
function AnimatedStat({ icon, value, label }) {
  const [ref, isVisible] = useScrollReveal(0.3);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = parseInt(value);
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className={`stat-card ${isVisible ? "reveal" : ""}`}>
      <i className={icon} />
      <span className="stat-number">{count}+</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ───────────── Skill Card ───────────── */
function SkillCard({ icon, title, desc, delay }) {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`skill-card ${isVisible ? "reveal" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="skill-icon-wrap">
        <i className={icon} />
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* ───────────── Timeline Item ───────────── */
function TimelineItem({ year, title, place, desc, delay, side }) {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      className={`timeline-item ${side} ${isVisible ? "reveal" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="timeline-dot" />
      <div className="timeline-content">
        <span className="timeline-year">{year}</span>
        <h3>{title}</h3>
        <h4>{place}</h4>
        <p>{desc}</p>
      </div>
    </div>
  );
}

/* ───────────── Main App ───────────── */
function App() {
  const [heroRef, heroVisible] = useScrollReveal(0.1);

  return (
    <div className="app">
      <Particles />
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <header
        id="accueil"
        ref={heroRef}
        className={`hero ${heroVisible ? "reveal" : ""}`}
      >
        <div className="hero-bg-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-chart-line" /> Économie & Management
          </div>
          <h1>
            <span className="greeting">Bonjour, je suis</span>
            <span className="name">Sabir Zamouche</span>
          </h1>
          <p className="hero-subtitle">
            Économiste Quantitatif & Professionnel en Gestion d'Entreprise
          </p>
          <p className="hero-desc">
            Diplômé en Économie Quantitative, passionné par l'analyse de
            données, la gestion portuaire et le commerce international.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              <i className="fas fa-paper-plane" /> Me Contacter
            </a>
            <a
              href="/cv-sabir-zamouche.pdf"
              download
              className="btn btn-outline"
            >
              <i className="fas fa-download" /> Télécharger CV
            </a>
          </div>

          <div className="hero-stats">
            <AnimatedStat
              icon="fas fa-graduation-cap"
              value="2"
              label="Diplômes"
            />
            <AnimatedStat
              icon="fas fa-briefcase"
              value="2"
              label="Expériences"
            />
            <AnimatedStat icon="fas fa-cogs" value="6" label="Compétences" />
          </div>
        </div>

        <div className="scroll-indicator">
          <span>Défiler</span>
          <div className="scroll-line" />
        </div>
      </header>

      {/* ═══════ ABOUT ═══════ */}
      <Section id="apropos" className="about-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-user-tie" /> Présentation
          </span>
          <h2>À Propos de Moi</h2>
          <div className="section-line" />
        </div>

        <div className="about-grid">
          <div className="about-image-col">
            <div className="about-image-frame">
              <div className="about-avatar">
                <i className="fas fa-user-tie" />
              </div>
              <div className="frame-accent" />
            </div>
          </div>

          <div className="about-text-col">
            <h3>Sabir Zamouche</h3>
            <p className="about-role">
              Économiste Quantitatif | Bejaia, Algérie
            </p>
            <p>
              Titulaire d'un <strong>Master en Économie Quantitative</strong> de
              l'Université Abderrahmane Mira de Bejaia, je combine une solide
              formation académique avec une expérience pratique dans le domaine
              portuaire et douanier.
            </p>
            <p>
              Ma formation en bureautique informatique et mes compétences en
              logiciels statistiques me permettent d'apporter une approche
              analytique et rigoureuse à chaque projet professionnel.
            </p>

            <div className="about-details">
              <div className="detail-item">
                <i className="fas fa-map-marker-alt" />
                <div>
                  <strong>Localisation</strong>
                  <span>Bejaia, Algérie</span>
                </div>
              </div>
              <div className="detail-item">
                <i className="fas fa-graduation-cap" />
                <div>
                  <strong>Diplôme</strong>
                  <span>Master Économie Quantitative</span>
                </div>
              </div>
              <div className="detail-item">
                <i className="fas fa-university" />
                <div>
                  <strong>Université</strong>
                  <span>Abderrahmane Mira, Bejaia</span>
                </div>
              </div>
              <div className="detail-item">
                <i className="fas fa-language" />
                <div>
                  <strong>Langues</strong>
                  <span>Français, Arabe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════ SKILLS ═══════ */}
      <Section id="competences" className="skills-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-star" /> Expertise
          </span>
          <h2>Mes Compétences</h2>
          <div className="section-line" />
        </div>

        <div className="skills-grid">
          <SkillCard
            icon="fas fa-file-excel"
            title="Microsoft Office"
            desc="Maîtrise avancée de Word, Excel, PowerPoint et Access pour la gestion et l'analyse."
            delay={0}
          />
          <SkillCard
            icon="fas fa-paint-brush"
            title="Canva"
            desc="Création de supports visuels professionnels : présentations, infographies et documents."
            delay={100}
          />
          <SkillCard
            icon="fas fa-chart-bar"
            title="R (Statistiques)"
            desc="Analyse statistique avancée, modélisation économétrique et visualisation de données."
            delay={200}
          />
          <SkillCard
            icon="fas fa-chart-area"
            title="EViews 10"
            desc="Modélisation économétrique, prévisions et analyse de séries temporelles."
            delay={300}
          />
          <SkillCard
            icon="fas fa-users"
            title="Soft Skills"
            desc="Communication, travail d'équipe, leadership, esprit analytique et résolution de problèmes."
            delay={400}
          />
          <SkillCard
            icon="fas fa-ship"
            title="Commerce International"
            desc="Connaissances en opérations douanières, logistique portuaire et réglementation."
            delay={500}
          />
        </div>
      </Section>

      {/* ═══════ EXPERIENCE / EDUCATION TIMELINE ═══════ */}
      <Section id="experience" className="timeline-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-road" /> Parcours
          </span>
          <h2>Formation & Expérience</h2>
          <div className="section-line" />
        </div>

        <div className="timeline">
          <div className="timeline-line" />
          <TimelineItem
            year="2023 – 2025"
            title="Master Économie Quantitative"
            place="Université Abderrahmane Mira, Bejaia"
            desc="Formation approfondie en économétrie, analyse quantitative et modélisation économique."
            delay={0}
            side="left"
          />
          <TimelineItem
            year="2025"
            title="Formation Déclarant en Douane"
            place="Formation Professionnelle"
            desc="Apprentissage des procédures douanières, réglementations et déclarations d'import/export."
            delay={150}
            side="right"
          />
          <TimelineItem
            year="Fév. – Mars 2023"
            title="Stage Pratique – Port de Bejaia"
            place="Entreprise Portuaire de Bejaia"
            desc="Expérience terrain dans les opérations portuaires, logistique et gestion des flux commerciaux."
            delay={300}
            side="left"
          />
          <TimelineItem
            year="2021 – 2023"
            title="Formation Bureautique Informatique"
            place="Centre de Formation"
            desc="Maîtrise des outils bureautiques, gestion documentaire et compétences numériques professionnelles."
            delay={450}
            side="right"
          />
        </div>
      </Section>

      {/* ═══════ CONTACT & CV ═══════ */}
      <Section id="contact" className="contact-section">
        <div className="section-header">
          <span className="section-tag">
            <i className="fas fa-envelope" /> Contact
          </span>
          <h2>Restons en Contact</h2>
          <div className="section-line" />
        </div>

        <div className="contact-grid">
          <div className="contact-info-col">
            <h3>Parlons de votre projet</h3>
            <p>
              N'hésitez pas à me contacter pour toute opportunité
              professionnelle, collaboration ou question. Je serai ravi
              d'échanger avec vous.
            </p>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-map-marker-alt" />
                </div>
                <div>
                  <strong>Adresse</strong>
                  <span>Bejaia, Algérie</span>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-envelope" />
                </div>
                <div>
                  <strong>Email</strong>
                  <span>sabirzamouche@gmail.com</span>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-card-icon">
                  <i className="fas fa-phone" />
                </div>
                <div>
                  <strong>Téléphone</strong>
                  <span>0558 04 11 43</span>
                </div>
              </div>
            </div>

            <div className="cv-download-box">
              <div className="cv-icon">
                <i className="fas fa-file-pdf" />
              </div>
              <div>
                <strong>Télécharger mon CV</strong>
                <p>Format PDF — Dernière mise à jour 2025</p>
              </div>
              <a
                href="/cv-sabir-zamouche.pdf"
                download
                className="btn btn-primary btn-sm"
              >
                <i className="fas fa-download" /> Télécharger
              </a>
            </div>
          </div>

          <div className="contact-form-col">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">
                  <i className="fas fa-user" /> Nom complet
                </label>
                <input type="text" id="name" placeholder="Votre nom" />
              </div>
              <div className="form-group">
                <label htmlFor="email">
                  <i className="fas fa-envelope" /> Email
                </label>
                <input type="email" id="email" placeholder="Votre email" />
              </div>
              <div className="form-group">
                <label htmlFor="subject">
                  <i className="fas fa-tag" /> Sujet
                </label>
                <input
                  type="text"
                  id="subject"
                  placeholder="Sujet du message"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">
                  <i className="fas fa-comment-dots" /> Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Votre message..."
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                <i className="fas fa-paper-plane" /> Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-icon">S</span>
            <span>Sabir Zamouche</span>
          </div>
          <p>&copy; 2026 Sabir Zamouche. Tous droits réservés.</p>
          <div className="footer-social">
            <a href="#!" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in" />
            </a>
            <a href="#!" aria-label="Email">
              <i className="fas fa-envelope" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


import React from 'react';

const courses = [
  {
    number: '01',
    title: 'Teorifrågor',
    description: 'Träna på svenska B-körkortsfrågor med förklaringar.',
    link: '#teori',
    icon: '📚'
  },
  {
    number: '02',
    title: 'Övningsprov',
    description: 'Testa dina kunskaper med realistiska övningsprov.',
    link: '#prov',
    icon: '📝'
  },
  {
    number: '03',
    title: 'Vägmärken',
    description: 'Lär dig trafikskyltar och viktiga trafikregler.',
    link: '#vagmarken',
    icon: '🚦'
  }
];

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <a href="#hem" className="logo">
          🚗 Taxi <span>B-körkort</span>
        </a>
        <nav>
          <a href="#hem">Hem</a>
          <a href="#teori">Teori</a>
          <a href="#prov">Övningsprov</a>
          <a href="#priser">Priser</a>
          <a href="#login" className="nav-button">Logga in</a>
        </nav>
      </header>

      <main>
        <section id="hem" className="hero">
          <div className="hero-content">
            <span className="eyebrow">DIN DIGITALA KÖRKORTSKURS</span>
            <h1>Din väg till ett godkänt teoriprov börjar här!</h1>
            <p>
              Träna när och var du vill. Lär dig trafikregler,
              förstå trafiksituationer och förbered dig inför
              ditt B-körkort.
            </p>
            <div className="hero-actions">
              <a href="#teori" className="button primary">
                Börja träna →
              </a>
              <a href="#prov" className="button secondary">
                Se övningsprov
              </a>
            </div>
            <div className="hero-note">
              ✓ Lär dig i din egen takt
              <br />
              ✓ Tydliga förklaringar
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-icon">🚘</div>
            <div className="visual-card">
              <strong>Redo för nästa steg?</strong>
              <p>Din körkortsresa börjar idag.</p>
            </div>
          </div>
        </section>

        <section className="section" id="teori">
          <div className="section-heading">
            <span className="eyebrow">LÄR DIG MER</span>
            <h2>Allt du behöver för din teoriutbildning</h2>
            <p>Öva, repetera och utveckla dina trafikkunskaper.</p>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.number}>
                <span className="course-icon">{course.icon}</span>
                <span className="course-number">{course.number}</span>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <a href={course.link}>Läs mer →</a>
              </article>
            ))}
          </div>
        </section>

        <section id="prov" className="section feature">
          <span className="eyebrow">ÖVA INFÖR PROVET</span>
          <h2>Testa dina kunskaper</h2>
          <p>
            Förbered dig med övningsprov och lär dig av
            dina svar.
          </p>
          <a href="#login" className="button primary">
            Kom igång →
          </a>
        </section>

        <section id="vagmarken" className="section">
          <div className="section-heading">
            <h2>Lär dig vägmärken</h2>
            <p>Förstå skyltar, vägmarkeringar och trafikregler.</p>
          </div>
        </section>

        <section id="priser" className="section feature">
          <span className="eyebrow">MEDLEMSKAP</span>
          <h2>Välj din utbildning</h2>
          <p>Information om kursinnehåll och priser kommer här.</p>
        </section>

        <section id="login" className="section login-section">
          <h2>Redo att börja?</h2>
          <p>Logga in eller skapa ett konto för att komma igång.</p>
          <a href="#hem" className="button primary">
            Medlemsinloggning
          </a>
        </section>
      </main>

      <footer className="footer">
        <strong>Taxi B-körkort Onlinekurs</strong>
        <p>Din digitala väg till bättre trafikkunskaper.</p>
        <p>© 2026 Taxi B-körkort. Alla rättigheter förbehållna.</p>
      </footer>
    </div>
  );
}

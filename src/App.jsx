import React from 'react';

export default function App() {
  return (
    <div>
      <header className="header">
        <h2>Taxi B-körkort</h2>
        <nav>
          <a href="#hem">Hem</a>
          <a href="#teori">Teorifrågor</a>
          <a href="#prov">Övningsprov</a>
          <a href="#priser">Priser</a>
          <a href="#login">Logga in</a>
        </nav>
      </header>

      <main id="hem" className="hero">
        <h1>Ta ditt B-körkort med självförtroende!</h1>
        <p>
          Träna med svenska teorifrågor, tydliga förklaringar
          och realistiska trafiksituationer.
        </p>
        <a className="button" href="#teori">
          Börja träna
        </a>
      </main>

      <section id="teori" className="section">
        <h2>Teorifrågor</h2>
        <p>Träna på svenska körkortsfrågor och lär dig trafikregler.</p>
      </section>

      <section id="prov" className="section">
        <h2>Övningsprov</h2>
        <p>Testa dina kunskaper inför teoriprovet.</p>
      </section>

      <section id="priser" className="section">
        <h2>Våra priser</h2>
        <p>Information om medlemskap kommer här.</p>
      </section>

      <section id="login" className="section">
        <h2>Medlemsinloggning</h2>
        <p>Logga in för att komma åt dina övningar.</p>
      </section>

      <footer>
        © 2026 Taxi B-körkort Onlinekurs
      </footer>
    </div>
  );
}

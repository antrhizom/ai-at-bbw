'use client'
import './globals.css'
import { useState, useEffect } from 'react'

// ─── DATA ────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: 'grundlagen', label: 'Grundlagen' },
  { id: 'vernetzung', label: 'Vernetzung' },
  { id: 'icap', label: 'ICAP' },
  { id: 'oecd', label: 'OECD AI Literacy' },
  { id: 'lehrpersonen', label: 'Lehrpersonen' },
  { id: 'lernende', label: 'Lernende' },
]

const IKT_KONZEPT_BEREICHE = [
  { code: 'RE', icon: '💚', name: 'Ressourceneffizienz', desc: 'Digitale Werkzeuge effizient und ressourcenschonend einsetzen' },
  { code: 'KN', icon: '🌐', name: 'Kommunikation & Vernetzung', desc: 'Digitale Kommunikation und Netzwerke zielgerichtet nutzen' },
  { code: 'KA', icon: '🤝', name: 'Kollaboration', desc: 'Zusammenarbeit mit digitalen Tools gestalten' },
  { code: 'HE', icon: '💡', name: 'Heterogenität', desc: 'Vielfalt der Lernenden durch digitale Medien berücksichtigen' },
  { code: 'MV', icon: '🔄', name: 'Medienvielfalt', desc: 'Verschiedene Medienformate zielgerichtet einsetzen' },
  { code: 'MG', icon: '🛠️', name: 'Mediengestaltung', desc: 'Digitale Inhalte erstellen und gestalten' },
  { code: 'KR', icon: '🔍', name: 'Kritische Reflexion', desc: 'Digitale Inhalte und KI-Outputs kritisch hinterfragen' },
  { code: 'DS', icon: '🔒', name: 'Datensicherheit', desc: 'Daten schützen und verantwortungsvoll umgehen' },
  { code: 'KM', icon: '⚙️', name: 'Komplexitätsmanagement', desc: 'Komplexe digitale Prozesse strukturieren und managen' },
]

const PAED_KONZEPTE = [
  { code: 'PL', icon: '🎓', name: 'Projektbasiertes Lernen', desc: 'Handlungsorientierte Projekte als Lernrahmen' },
  { code: 'PLL', icon: '👥', name: 'LP-Lernende-Beziehung', desc: 'Tragfähige Beziehungen durch Rollenklärung und Feedback' },
  { code: 'PU', icon: '📚', name: 'Praxisorientierter Unterricht', desc: 'Lerninhalt mit Bezug zur Berufspraxis vermitteln' },
  { code: 'PDM', icon: '🛠️', name: 'Digitale Methodenvielfalt', desc: 'Vielfältige digitale Methoden im Unterricht einsetzen' },
  { code: 'PLK', icon: '🏫', name: 'LP-Kollegium', desc: 'Professionelle Zusammenarbeit im Kollegium' },
]

const ICAP_DATA = [
  {
    level: 'Interactive',
    title: 'Interaktiv',
    color: 'interactive',
    desc: 'Lernende diskutieren, debattieren und co-konstruieren Wissen gemeinsam mit KI und Peers.',
    example: 'Gruppenarbeit: KI-generierte Analysen kritisch diskutieren, eigene Positionen mit KI-Gegenargumenten prüfen',
    kiExample: 'Lernende nutzen KI als Sparringspartner in einer Debatte und reflektieren die Ergebnisse im Team.'
  },
  {
    level: 'Constructive',
    title: 'Konstruktiv',
    color: 'constructive',
    desc: 'Lernende generieren neue Ideen, die über das Gelernte hinausgehen, und nutzen KI kreativ.',
    example: 'Eigene Texte mit KI-Feedback iterativ verbessern, neue Lösungsansätze mit KI-Unterstützung entwickeln',
    kiExample: 'Lernende erstellen ein Konzept, lassen es von KI analysieren und überarbeiten es eigenständig.'
  },
  {
    level: 'Active',
    title: 'Aktiv',
    color: 'active',
    desc: 'Lernende manipulieren und bearbeiten Lernmaterialien aktiv, z.B. durch gezielte Prompts.',
    example: 'Gezielte Prompts formulieren, KI-Outputs strukturieren und zusammenfassen, Notizen ergänzen',
    kiExample: 'Lernende nutzen KI zur Recherche und strukturieren die Ergebnisse für eine Präsentation.'
  },
  {
    level: 'Passive',
    title: 'Passiv',
    color: 'passive',
    desc: 'Lernende nehmen Informationen auf, ohne sie aktiv zu verarbeiten.',
    example: 'KI-generierten Text lesen, Erklärvideos ansehen, Zusammenfassungen rezipieren',
    kiExample: 'Lernende lesen eine KI-generierte Zusammenfassung ohne weitere Bearbeitung.'
  },
]

const OECD_DATA = [
  {
    dim: 'Wissen & Verstehen',
    tag: 'Know',
    color: 'know',
    items: [
      'Grundprinzipien von KI verstehen (maschinelles Lernen, neuronale Netze)',
      'Unterschied zwischen generativer KI und anderen KI-Formen kennen',
      'Wissen, wie KI-Modelle trainiert werden und Limitationen verstehen',
      'Gesellschaftliche Auswirkungen von KI einordnen können'
    ]
  },
  {
    dim: 'Anwenden & Erstellen',
    tag: 'Use',
    color: 'use',
    items: [
      'KI-Tools situationsgerecht auswählen und einsetzen',
      'Effektive Prompts formulieren (Prompt Engineering)',
      'KI in Arbeitsprozesse und Lernprozesse integrieren',
      'Mit KI kollaborativ und iterativ arbeiten'
    ]
  },
  {
    dim: 'Bewerten & Evaluieren',
    tag: 'Evaluate',
    color: 'evaluate',
    items: [
      'KI-Ergebnisse kritisch prüfen und einordnen',
      'Bias und Fehler in KI-Outputs erkennen',
      'Qualität und Verlässlichkeit von KI-Outputs beurteilen',
      'KI-Outputs nicht als wissenschaftliche Belege nutzen'
    ]
  },
  {
    dim: 'Ethik & Verantwortung',
    tag: 'Ethics',
    color: 'ethics',
    items: [
      'Datenschutz und Privatsphäre bei KI-Nutzung beachten',
      'Verantwortung für eigene Ergebnisse trotz KI-Einsatz übernehmen',
      'KI-Einsatz transparent kennzeichnen',
      'Auswirkungen auf Arbeitswelt und Gesellschaft reflektieren'
    ]
  },
]

const LP_SCHULUNG_LEVELS = [
  {
    level: 'Einstieg',
    subtitle: 'IKT-Selbsteinschätzung: Stufe 1–2',
    color: '#4299e1',
    where: 'Onboarding / Schulinterne Weiterbildung (SchiWe)',
    when: 'Eintritt & erstes Semester',
    items: [
      'Einführung KI-Grundlagen: Was ist KI? Wie funktionieren LLMs?',
      'Erste Schritte mit schulinternen KI-Tools (z.B. Copilot, SchulKI)',
      'KI-Leitfaden BBW kennenlernen (Dos & Don\'ts)',
      'Datenschutz und Nutzungsrichtlinien BBW verstehen',
      'Einfache Prompts für Unterrichtsvorbereitung üben',
    ],
    ikt: ['Grundkenntnisse IKT (1.1–1.3)', 'Datenverwaltung & Sicherheit (4.1)'],
    paed: ['PDM – Digitale Methodenvielfalt', 'PU – Praxisorientierter Unterricht'],
  },
  {
    level: 'Aufbau',
    subtitle: 'IKT-Selbsteinschätzung: Stufe 2–3',
    color: '#48bb78',
    where: 'Fachgruppenarbeit / Weiterbildungstage',
    when: 'Laufend, ab 2. Semester',
    items: [
      'KI-gestützte Unterrichtsplanung: Lernmaterialien mit KI erstellen',
      'Ed-Tech-Tools der BBW mit KI-Funktionen nutzen (Teams, OpenOlat)',
      'Formatives Feedback mit KI-Unterstützung gestalten',
      'KI im Unterricht einsetzen: Lernende begleiten',
      'Medienvielfalt: Audio, Video, interaktive KI-Inhalte erstellen',
    ],
    ikt: ['Anwendung im Unterricht (2.1–2.3)', 'Medien- & Infokompetenz (3.1–3.2)'],
    paed: ['PL – Projektbasiertes Lernen', 'PLL – LP-Lernende-Beziehung'],
  },
  {
    level: 'Vertiefung',
    subtitle: 'IKT-Selbsteinschätzung: Stufe 3–4',
    color: '#ed8936',
    where: 'Fachgruppen / kollegiale Hospitation / Coaching',
    when: 'Ab 2. Jahr, individuell',
    items: [
      'Komplexe KI-Szenarien im Unterricht gestalten (ICAP Interactive)',
      'KI-basierte Leistungserfassung und E-Assessment einsetzen',
      'Fachspezifische KI-Anwendungen vertiefen',
      'Kollegiale Beratung: KI-Erfahrungen teilen und reflektieren',
      'Urheberrecht, Ethik und Bias bei KI-Nutzung vertiefen',
    ],
    ikt: ['Kommunikation & Kollaboration (5.1–5.3)', 'Kritische Reflexion (KR)'],
    paed: ['PLK – LP-Kollegium', 'PL – Projektbasiertes Lernen'],
  },
  {
    level: 'Expert:in',
    subtitle: 'IKT-Selbsteinschätzung: Stufe 4',
    color: '#9f7aea',
    where: 'Schulentwicklung / ICT-Beratung / Multiplikator:in',
    when: 'Laufend',
    items: [
      'KI-Strategien für Fachgruppen entwickeln und moderieren',
      'Als Multiplikator:in KI-Wissen ins Kollegium tragen',
      'Innovative KI-Projekte initiieren und evaluieren',
      'An der Weiterentwicklung des IKT-Konzepts mitwirken',
      'Best Practices dokumentieren und schulweit teilen',
    ],
    ikt: ['Alle Bereiche auf Expert-Niveau', 'Komplexitätsmanagement (KM)'],
    paed: ['Alle päd. Konzepte vernetzen', 'Schulentwicklung gestalten'],
  },
]

const LERNENDE_PLAN = {
  onboarding: {
    title: 'Onboarding: BYOD-Einrichtung & Grundkompetenzen',
    desc: 'Zu Beginn der Lehre werden die Lernenden als BYOD-Klasse eingerichtet. Dabei werden digitale Grundkompetenzen repetiert und erste KI-Kompetenzen aufgebaut.',
    items: [
      { was: 'BYOD-Einrichtung', detail: 'Gerät mit Schulnetzwerk verbinden, M365-Konto einrichten, Teams & OpenOlat einrichten', ki: 'Erste Begegnung mit Copilot in M365', wann: 'Woche 1–2' },
      { was: 'Grundkompetenzen IKT', detail: 'Dateiverwaltung, Cloud-Nutzung, Office-Basics repetieren', ki: 'KI als Helfer: Texte überarbeiten, Rechtschreibkorrektur', wann: 'Woche 2–4' },
      { was: 'KI-Einführung', detail: 'Was ist KI? Demonstration, erste Prompts, KI-Leitfaden Lernende', ki: 'Dos & Don\'ts erlernen, Kennzeichnungspflicht üben', wann: 'Woche 3–5' },
      { was: 'Digitale Zusammenarbeit', detail: 'Teams-Nutzung, Netiquette, kollaborative Dokumente', ki: 'KI für Zusammenfassungen & einfache Recherche nutzen', wann: 'Woche 4–6' },
    ]
  },
  slp_eba: {
    title: 'SLP EBA (2-jährige Lehre)',
    desc: 'Im Schullehrplan der 2-jährigen Grundbildung wird KI entlang der Themen und Lernbereiche integriert.',
    semesters: [
      { sem: '1. Semester', thema: 'Einstieg & Identität', ki: 'KI kennenlernen, einfache Prompts, KI-Texte erkennen', icap: 'Passive → Active' },
      { sem: '2. Semester', thema: 'Kommunikation & Umwelt', ki: 'KI für Recherche nutzen, Quellen kritisch prüfen', icap: 'Active' },
      { sem: '3. Semester', thema: 'Arbeitswelt & Recht', ki: 'KI-Einfluss auf Arbeitswelt reflektieren, KI-Tools im Beruf', icap: 'Active → Constructive' },
      { sem: '4. Semester', thema: 'Vertiefungsarbeit & Abschluss', ki: 'KI als Unterstützung bei VA, korrekte Kennzeichnung, Eigenleistung', icap: 'Constructive → Interactive' },
    ]
  },
  slp_efz3: {
    title: 'SLP EFZ (3-jährige Lehre)',
    desc: 'Im Schullehrplan der 3-jährigen Grundbildung werden KI-Kompetenzen über 6 Semester progressiv aufgebaut.',
    semesters: [
      { sem: '1. Semester', thema: 'Grundlagen & Identität', ki: 'KI-Einführung, erste Anwendungen, Dos & Don\'ts', icap: 'Passive → Active' },
      { sem: '2. Semester', thema: 'Kommunikation & Gesellschaft', ki: 'KI für strukturierte Texte, Feedback-Schleifen mit KI', icap: 'Active' },
      { sem: '3. Semester', thema: 'Wirtschaft & Recht', ki: 'KI-Tools für Datenanalyse, wirtschaftliche Auswirkungen', icap: 'Active → Constructive' },
      { sem: '4. Semester', thema: 'Politik & Ethik', ki: 'KI-Ethik, Bias, Datenschutz vertiefen', icap: 'Constructive' },
      { sem: '5. Semester', thema: 'Vertiefung & Projekte', ki: 'KI in Projektarbeiten integriert, eigene Workflows', icap: 'Constructive → Interactive' },
      { sem: '6. Semester', thema: 'Vertiefungsarbeit & Abschluss', ki: 'KI-kompetent in VA einsetzen, reflektieren, Eigenleistung sichern', icap: 'Interactive' },
    ]
  },
  slp_efz4: {
    title: 'SLP EFZ (4-jährige Lehre)',
    desc: 'Im Schullehrplan der 4-jährigen Grundbildung werden KI-Kompetenzen über 8 Semester vertieft aufgebaut.',
    semesters: [
      { sem: '1. Semester', thema: 'Grundlagen & Einstieg', ki: 'BYOD, KI-Basics, erste Prompts', icap: 'Passive → Active' },
      { sem: '2. Semester', thema: 'Kommunikation', ki: 'KI für Textproduktion und Feedback', icap: 'Active' },
      { sem: '3. Semester', thema: 'Gesellschaft & Umwelt', ki: 'KI für Recherche und kritisches Denken', icap: 'Active' },
      { sem: '4. Semester', thema: 'Wirtschaft & Arbeitswelt', ki: 'KI im Berufsalltag, Chancen und Risiken', icap: 'Active → Constructive' },
      { sem: '5. Semester', thema: 'Recht & Politik', ki: 'KI-Regulierung, Datenschutz, ethische Fragen', icap: 'Constructive' },
      { sem: '6. Semester', thema: 'Vertiefung Kultur & Identität', ki: 'KI und kulturelle Perspektiven, kreative KI-Nutzung', icap: 'Constructive' },
      { sem: '7. Semester', thema: 'Projektarbeit', ki: 'Komplexe KI-Integration in Projekten', icap: 'Constructive → Interactive' },
      { sem: '8. Semester', thema: 'Vertiefungsarbeit & Abschluss', ki: 'Souveräne KI-Nutzung in VA, Reflexion, Eigenleistung', icap: 'Interactive' },
    ]
  }
}

// ─── COMPONENTS ──────────────────────────────────────────────────

function Accordion({ title, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="accordion">
      <button className={`accordion-header ${open ? 'active' : ''}`} onClick={() => setOpen(!open)}>
        <span>{icon && <span style={{ marginRight: 10 }}>{icon}</span>}{title}</span>
        <span className="accordion-arrow">▼</span>
      </button>
      <div className={`accordion-body ${open ? 'active' : ''}`}>
        <div className="accordion-inner">{children}</div>
      </div>
    </div>
  )
}

function Tabs({ tabs, children }) {
  const [active, setActive] = useState(0)
  return (
    <div>
      <div className="tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`tab ${i === active ? 'active' : ''}`} onClick={() => setActive(i)}>
            {t}
          </button>
        ))}
      </div>
      {children.map((child, i) => (
        <div key={i} className={`tab-content ${i === active ? 'active' : ''}`}>{child}</div>
      ))}
    </div>
  )
}

function IcapBadge({ level }) {
  const colors = { 'Passive': '#3182ce', 'Active': '#38a169', 'Constructive': '#dd6b20', 'Interactive': '#e53e3e', 'Passive → Active': '#38a169', 'Active → Constructive': '#dd6b20', 'Constructive → Interactive': '#e53e3e' }
  return <span className="badge" style={{ background: `${colors[level] || '#718096'}22`, color: colors[level] || '#718096' }}>{level}</span>
}

function SemesterTable({ semesters }) {
  return (
    <table className="plan-table">
      <thead>
        <tr>
          <th>Semester</th>
          <th>Thema SLP</th>
          <th>KI-Integration</th>
          <th>ICAP-Stufe</th>
        </tr>
      </thead>
      <tbody>
        {semesters.map((s, i) => (
          <tr key={i}>
            <td><strong>{s.sem}</strong></td>
            <td>{s.thema}</td>
            <td>{s.ki}</td>
            <td><IcapBadge level={s.icap} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// ─── MAIN PAGE ───────────────────────────────────────────────────

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ─── NAVIGATION ─── */}
      <nav className="nav" style={scrolled ? { boxShadow: '0 4px 24px rgba(0,0,0,0.15)' } : {}}>
        <div className="nav-inner">
          <div className="nav-logo">🤖 AI <span>@</span> BBW</div>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map(n => (
              <li key={n.id}><a href={`#${n.id}`} onClick={() => setMenuOpen(false)}>{n.label}</a></li>
            ))}
          </ul>
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-badge">Berufsbildungsschule Winterthur</div>
          <h1>KI-Kompetenz <span className="accent">vernetzt</span> aufbauen</h1>
          <p>
            Wie die BBW Künstliche Intelligenz systematisch in die Grundbildung integriert –
            für Lehrpersonen und Lernende, verankert in pädagogisch-didaktischen Leitlinien,
            dem IKT-Konzept und internationalen Frameworks.
          </p>
          <div className="hero-cards">
            <div className="hero-card">
              <div className="num">5</div>
              <div className="label">IKT-Kompetenzbereiche</div>
            </div>
            <div className="hero-card">
              <div className="num">4</div>
              <div className="label">ICAP-Stufen</div>
            </div>
            <div className="hero-card">
              <div className="num">4</div>
              <div className="label">OECD-Dimensionen</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 1. GRUNDLAGEN ─── */}
      <section className="section-full bg-light" id="grundlagen">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Grundlagen</div>
            <h2>Das Fundament der KI-Strategie</h2>
            <p>
              Die KI-Aneignung an der BBW basiert auf drei Säulen: dem pädagogisch-didaktischen Konzept,
              dem IKT-Konzept und dem KI-Leitfaden. Diese sind vernetzt und bedingen einander.
            </p>
          </div>

          {/* Drei Säulen */}
          <div className="grid-3" style={{ marginBottom: 40 }}>
            <div className="card">
              <div className="card-icon" style={{ background: '#ebf8ff', color: '#2b6cb0' }}>📘</div>
              <h3>Päd.-didaktisches Konzept</h3>
              <p>
                Fünf Perspektiven leiten das Handeln: Unterricht, Lernen, LP-Lernende-Beziehung,
                LP-Kollegium und Didaktik/Methoden. KI wird als digitales Lehrmittel gezielt und
                reflektiert eingesetzt, um Handlungsfähigkeit und Selbstwirksamkeit zu fördern.
              </p>
              <div style={{ marginTop: 12 }}>
                {PAED_KONZEPTE.map(k => (
                  <span key={k.code} className="badge badge-purple" style={{ margin: '2px 4px 2px 0' }}>
                    {k.icon} {k.code}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-icon" style={{ background: '#ebf8ff', color: '#2b6cb0' }}>💻</div>
              <h3>IKT-Konzept BBW</h3>
              <p>
                9 Handlungsfelder strukturieren die digitalen Kompetenzen der Lehrpersonen.
                Die IKT-Selbsteinschätzung misst den Stand und leitet gezielte Förderung ein.
                KI ist integraler Bestandteil mehrerer Kompetenzbereiche.
              </p>
              <div style={{ marginTop: 12 }}>
                {IKT_KONZEPT_BEREICHE.slice(0, 5).map(k => (
                  <span key={k.code} className="badge badge-blue" style={{ margin: '2px 4px 2px 0' }}>
                    {k.icon} {k.code}
                  </span>
                ))}
                <span className="badge badge-blue" style={{ margin: '2px 4px 2px 0' }}>+4 weitere</span>
              </div>
            </div>

            <div className="card">
              <div className="card-icon" style={{ background: '#fffaf0', color: '#c05621' }}>🤖</div>
              <h3>KI-Leitfaden BBW</h3>
              <p>
                Klare Richtlinien für Lehrende und Lernende: Was ist erlaubt? Was nicht?
                Wie wird KI-Einsatz kenntlich gemacht? Der Leitfaden schafft Orientierung
                und verbindliche Regeln für den verantwortungsvollen KI-Einsatz.
              </p>
              <div style={{ marginTop: 12 }}>
                <span className="badge badge-green" style={{ marginRight: 6 }}>✅ Dos</span>
                <span className="badge badge-red" style={{ marginRight: 6 }}>❌ Don&apos;ts</span>
                <span className="badge badge-orange">📋 Kennzeichnung</span>
              </div>
            </div>
          </div>

          {/* Pädagogisch-didaktische Perspektiven */}
          <Accordion title="Pädagogisch-didaktische Perspektiven im Detail" icon="📘" defaultOpen={false}>
            <div className="grid-2" style={{ gap: 16 }}>
              {[
                { title: 'Perspektive Unterricht', text: 'Der Unterricht fördert die persönliche Entwicklung und Arbeitsmarktattraktivität. KI wird handlungsorientiert, aktuell und niveaugerecht eingesetzt, um Verantwortung in der Gesellschaft zu ermöglichen.' },
                { title: 'Perspektive Lernen', text: 'Lernprozesse bauen auf Vorwissen auf. KI unterstützt aktive, selbstgesteuerte und kooperative Auseinandersetzung. Angstfreies Lernen mit KI fördert Kompetenzerfahrungen.' },
                { title: 'Perspektive LP & Lernende', text: 'Rollenklärung im KI-Zeitalter: Wer macht was? Regelmässige Reflexion über den KI-Einsatz. Achtung, Respekt und Wertschätzung bleiben zentral.' },
                { title: 'Perspektive LP & Kollegium', text: 'Zusammenarbeit unter Lehrpersonen als Basis. Kooperation bei KI-Integration ist Erfolgsfaktor. Weiterbildung wird unterstützt und soll intrinsisch motiviert sein.' },
                { title: 'Perspektive Didaktik & Methoden', text: 'Methodenfreiheit und -vielfalt als Grundsatz. Digitale Lehrmittel und KI als Bestandteil einer digitalisierten Gesellschaft. Reflexion über Wirkungen digitaler Medien.' },
              ].map((p, i) => (
                <div key={i} className="highlight-box" style={{ marginTop: 0 }}>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </Accordion>

          {/* IKT-Kompetenzbereiche */}
          <Accordion title="IKT-Kompetenzbereiche der BBW (9 Handlungsfelder)" icon="💻">
            <div className="grid-3" style={{ gap: 12 }}>
              {IKT_KONZEPT_BEREICHE.map(k => (
                <div key={k.code} style={{ padding: 16, background: '#f7fafc', borderRadius: 8, borderLeft: '3px solid #2b6cb0' }}>
                  <div style={{ fontSize: '1.3em', marginBottom: 6 }}>{k.icon} <strong>{k.code}</strong></div>
                  <div style={{ fontWeight: 600, fontSize: '0.95em', color: '#1a365d', marginBottom: 4 }}>{k.name}</div>
                  <div style={{ fontSize: '0.82em', color: '#718096' }}>{k.desc}</div>
                </div>
              ))}
            </div>
          </Accordion>
        </div>
      </section>

      {/* ─── 2. VERNETZUNG ─── */}
      <section className="section-full bg-blue" id="vernetzung">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Vernetzung</div>
            <h2>Wie alles zusammenhängt</h2>
            <p>
              Die KI-Kompetenzentwicklung an der BBW ist kein isoliertes Projekt, sondern vernetzt mit
              bestehenden Strukturen, dem Ablauf einer Lehre und dem Onboarding.
            </p>
          </div>

          {/* Vernetzungsdiagramm */}
          <div style={{ background: 'white', borderRadius: 16, padding: 40, boxShadow: '0 4px 24px rgba(0,0,0,0.08)', marginBottom: 32 }}>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{ display: 'inline-block', background: '#1a365d', color: 'white', padding: '16px 32px', borderRadius: 12, fontWeight: 800, fontSize: '1.2em' }}>
                🤖 KI-Kompetenz an der BBW
              </div>
            </div>
            <div className="grid-4" style={{ gap: 16 }}>
              {[
                { icon: '📘', title: 'Päd.-did. Konzept', sub: '5 Perspektiven', color: '#6b46c1' },
                { icon: '💻', title: 'IKT-Konzept', sub: '9 Handlungsfelder', color: '#2b6cb0' },
                { icon: '📊', title: 'IKT-Selbsteinschätzung', sub: '4 Kompetenzstufen', color: '#38a169' },
                { icon: '📋', title: 'KI-Leitfaden', sub: 'Dos & Don\'ts', color: '#dd6b20' },
                { icon: '🎓', title: 'ICAP-Framework', sub: '4 Engagement-Stufen', color: '#e53e3e' },
                { icon: '🌍', title: 'OECD AI Literacy', sub: '4 Dimensionen', color: '#4299e1' },
                { icon: '📑', title: 'Schullehrpläne', sub: 'EBA, EFZ 3J, EFZ 4J', color: '#718096' },
                { icon: '🔧', title: 'BYOD & Onboarding', sub: 'Grundkompetenzen', color: '#ed8936' },
              ].map((n, i) => (
                <div key={i} style={{ textAlign: 'center', padding: 16, background: '#f7fafc', borderRadius: 10, borderTop: `3px solid ${n.color}` }}>
                  <div style={{ fontSize: '1.5em', marginBottom: 6 }}>{n.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9em', color: '#1a365d' }}>{n.title}</div>
                  <div style={{ fontSize: '0.75em', color: '#718096' }}>{n.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ablauf einer Lehre */}
          <h3 style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.3em', marginBottom: 24, color: '#1a365d' }}>
            KI im Ablauf einer Lehre
          </h3>
          <div className="process-flow" style={{ justifyContent: 'center' }}>
            {[
              { num: 1, title: 'Eintritt', sub: 'BYOD-Setup, Grundkompetenzen, KI-Intro' },
              { num: 2, title: 'Aufbau', sub: 'KI im SLP, Active/Constructive, Prompting' },
              { num: 3, title: 'Vertiefung', sub: 'Fachspezifisch, Projekte, Ethik' },
              { num: 4, title: 'Abschluss', sub: 'VA mit KI, Interactive, Reflexion' },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start' }}>
                <div className="process-step">
                  <div className="step-circle">{s.num}</div>
                  <h4>{s.title}</h4>
                  <p>{s.sub}</p>
                </div>
                {i < 3 && <div className="process-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. ICAP ─── */}
      <section className="section-full bg-light" id="icap">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Lerntheorie</div>
            <h2>ICAP-Framework & KI</h2>
            <p>
              Das ICAP-Modell (Chi & Wylie, 2014) beschreibt vier Stufen des Lernengagements.
              Die BBW orientiert die KI-Förderung daran: Von passivem Rezipieren hin zu
              interaktiver Co-Konstruktion mit KI.
            </p>
          </div>

          <div className="icap-grid">
            {ICAP_DATA.map((item, i) => (
              <div key={i} className={`icap-card ${item.color}`}>
                <div className="level">{item.level}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="example">
                  <strong>KI-Beispiel:</strong><br />{item.kiExample}
                </div>
              </div>
            ))}
          </div>

          <div className="highlight-box" style={{ marginTop: 32 }}>
            <h4>Ziel der BBW: Progression von Passive → Interactive</h4>
            <p>
              Über die Dauer der Lehre sollen Lernende von passiver KI-Rezeption (z.B. KI-Texte lesen)
              hin zu interaktiver Co-Konstruktion geführt werden (z.B. KI-gestützte Debatten,
              iterative Projektarbeit). Die Lehrperson gestaltet die Lernarrangements entsprechend.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 4. OECD AI LITERACY ─── */}
      <section className="section-full bg-warm" id="oecd">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Internationaler Rahmen</div>
            <h2>OECD AI Literacy Framework</h2>
            <p>
              Der OECD-Kompetenzrahmen für AI Literacy (2025) definiert vier Dimensionen,
              die an der BBW als Orientierung für die KI-Förderung dienen.
            </p>
          </div>

          <div className="oecd-grid">
            {OECD_DATA.map((dim, i) => (
              <div key={i} className={`oecd-card ${dim.color}`}>
                <div className="tag">{dim.tag}</div>
                <h3>{dim.dim}</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
                  {dim.items.map((item, j) => (
                    <li key={j} style={{ padding: '4px 0', fontSize: '0.85em', color: '#4a5568' }}>
                      <span style={{ marginRight: 8, color: '#38a169' }}>✓</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="highlight-box" style={{ marginTop: 32, background: 'rgba(255,255,255,0.8)' }}>
            <h4>Verknüpfung mit BBW-Strukturen</h4>
            <ul>
              <li><strong>Wissen & Verstehen</strong> → IKT-Grundkenntnisse (Bereich 1) + Onboarding</li>
              <li><strong>Anwenden & Erstellen</strong> → Anwendung im Unterricht (Bereich 2) + SLP-Themen</li>
              <li><strong>Bewerten & Evaluieren</strong> → Medien- & Infokompetenz (Bereich 3) + Kritische Reflexion</li>
              <li><strong>Ethik & Verantwortung</strong> → Datenverwaltung & Sicherheit (Bereich 4) + KI-Leitfaden</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── 5. LEHRPERSONEN ─── */}
      <section className="section-full bg-light" id="lehrpersonen">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Schulungsplan</div>
            <h2>KI-Schulung Lehrpersonen</h2>
            <p>
              Die KI-Förderung der Lehrpersonen richtet sich nach der IKT-Selbsteinschätzung
              (4 Kompetenzstufen) und ist an die bestehenden Weiterbildungsstrukturen der BBW gekoppelt.
            </p>
          </div>

          {/* Level-Übersicht */}
          <div style={{ marginBottom: 40 }}>
            <div className="grid-4" style={{ marginBottom: 24 }}>
              {LP_SCHULUNG_LEVELS.map((l, i) => (
                <div key={i} style={{ textAlign: 'center', padding: 16, background: 'white', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderTop: `4px solid ${l.color}` }}>
                  <div style={{ fontWeight: 800, fontSize: '1.1em', color: l.color }}>{l.level}</div>
                  <div style={{ fontSize: '0.75em', color: '#718096', marginTop: 4 }}>{l.subtitle}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail pro Level */}
          {LP_SCHULUNG_LEVELS.map((l, i) => (
            <Accordion key={i} title={`${l.level}: ${l.subtitle}`} icon={['🌱', '🌿', '🌳', '🏆'][i]} defaultOpen={i === 0}>
              <div className="grid-2" style={{ gap: 20 }}>
                <div>
                  <h4 style={{ fontWeight: 700, color: '#1a365d', marginBottom: 12 }}>Schulungsinhalte</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {l.items.map((item, j) => (
                      <li key={j} style={{ padding: '6px 0', fontSize: '0.9em', borderBottom: '1px solid #edf2f7' }}>
                        <span style={{ color: l.color, marginRight: 8 }}>●</span>{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{ fontWeight: 700, color: '#1a365d', marginBottom: 8 }}>📍 Wo?</h4>
                    <p style={{ fontSize: '0.9em', color: '#4a5568' }}>{l.where}</p>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{ fontWeight: 700, color: '#1a365d', marginBottom: 8 }}>🕐 Wann?</h4>
                    <p style={{ fontSize: '0.9em', color: '#4a5568' }}>{l.when}</p>
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{ fontWeight: 700, color: '#1a365d', marginBottom: 8 }}>💻 IKT-Bezug</h4>
                    {l.ikt.map((tag, j) => (
                      <span key={j} className="badge badge-blue" style={{ margin: '2px 4px 2px 0', display: 'inline-block' }}>{tag}</span>
                    ))}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, color: '#1a365d', marginBottom: 8 }}>📘 Päd.-did. Bezug</h4>
                    {l.paed.map((tag, j) => (
                      <span key={j} className="badge badge-purple" style={{ margin: '2px 4px 2px 0', display: 'inline-block' }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Accordion>
          ))}

          <div className="highlight-box" style={{ marginTop: 24 }}>
            <h4>IKT-Selbsteinschätzung als Steuerungsinstrument</h4>
            <p>
              Die IKT-Selbsteinschätzung der BBW erfasst 29 Kompetenzen in 5 Bereichen mit je 4 Stufen.
              Das Ergebnis bestimmt, auf welcher Ebene die Lehrperson KI-Schulungen besucht.
              So wird individuelle, bedarfsgerechte Förderung möglich.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 6. LERNENDE ─── */}
      <section className="section-full bg-blue" id="lernende">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-tag">Schulungsplan</div>
            <h2>KI-Kompetenz Lernende</h2>
            <p>
              Die KI-Förderung der Lernenden folgt dem Ablauf der Lehre: Vom BYOD-Onboarding
              über die SLP-Integration bis zur Vertiefungsarbeit. ICAP-Stufen steigen progressiv an.
            </p>
          </div>

          <Tabs tabs={['🔧 Onboarding & BYOD', '📗 SLP EBA (2J)', '📘 SLP EFZ (3J)', '📙 SLP EFZ (4J)']}>
            {/* Onboarding */}
            <div>
              <div className="highlight-box" style={{ marginTop: 0, marginBottom: 24 }}>
                <h4>{LERNENDE_PLAN.onboarding.title}</h4>
                <p>{LERNENDE_PLAN.onboarding.desc}</p>
              </div>
              <table className="plan-table">
                <thead>
                  <tr>
                    <th>Phase</th>
                    <th>Inhalt</th>
                    <th>KI-Bezug</th>
                    <th>Zeitraum</th>
                  </tr>
                </thead>
                <tbody>
                  {LERNENDE_PLAN.onboarding.items.map((item, i) => (
                    <tr key={i}>
                      <td><strong>{item.was}</strong></td>
                      <td>{item.detail}</td>
                      <td>{item.ki}</td>
                      <td><span className="badge badge-blue">{item.wann}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SLP EBA */}
            <div>
              <div className="highlight-box" style={{ marginTop: 0, marginBottom: 24 }}>
                <h4>{LERNENDE_PLAN.slp_eba.title}</h4>
                <p>{LERNENDE_PLAN.slp_eba.desc}</p>
              </div>
              <SemesterTable semesters={LERNENDE_PLAN.slp_eba.semesters} />
            </div>

            {/* SLP EFZ 3J */}
            <div>
              <div className="highlight-box" style={{ marginTop: 0, marginBottom: 24 }}>
                <h4>{LERNENDE_PLAN.slp_efz3.title}</h4>
                <p>{LERNENDE_PLAN.slp_efz3.desc}</p>
              </div>
              <SemesterTable semesters={LERNENDE_PLAN.slp_efz3.semesters} />
            </div>

            {/* SLP EFZ 4J */}
            <div>
              <div className="highlight-box" style={{ marginTop: 0, marginBottom: 24 }}>
                <h4>{LERNENDE_PLAN.slp_efz4.title}</h4>
                <p>{LERNENDE_PLAN.slp_efz4.desc}</p>
              </div>
              <SemesterTable semesters={LERNENDE_PLAN.slp_efz4.semesters} />
            </div>
          </Tabs>

          {/* KI-Leitfaden Lernende */}
          <div style={{ marginTop: 40 }}>
            <h3 style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.3em', marginBottom: 24, color: '#1a365d' }}>
              KI-Leitfaden für Lernende: Dos & Don&apos;ts
            </h3>
            <div className="grid-2">
              <div className="card" style={{ borderTop: '4px solid #38a169' }}>
                <h3 style={{ color: '#276749' }}>✅ Dos</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
                  {[
                    'KI als erste Inspirationsquelle und für Entwürfe nutzen',
                    'KI für Planungs- und Strukturierungsaufgaben verwenden',
                    'KI für gezieltes Feedback einsetzen',
                    'KI zur Korrektur von Rechtschreibung und Sprache',
                    'KI zur Überarbeitung von Texten einsetzen',
                    'KI-Einsatz immer kennzeichnen',
                  ].map((d, i) => (
                    <li key={i} style={{ padding: '6px 0', fontSize: '0.9em', borderBottom: '1px solid #f0fff4' }}>
                      <span style={{ color: '#38a169', marginRight: 8 }}>✓</span>{d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card" style={{ borderTop: '4px solid #e53e3e' }}>
                <h3 style={{ color: '#c53030' }}>❌ Don&apos;ts</h3>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
                  {[
                    'KI als einzige Quelle für Informationen heranziehen',
                    'KI-Ergebnisse vollständig und ungeprüft übernehmen',
                    'KI-Ergebnisse einem wissenschaftlichen Beleg gleichsetzen',
                    'Ganze Aufgaben/Arbeiten von KI anfertigen lassen',
                    'Sensible/persönliche Daten in KI-Tools eingeben',
                    'KI-Nutzung verschweigen (= Täuschungsversuch)',
                  ].map((d, i) => (
                    <li key={i} style={{ padding: '6px 0', fontSize: '0.9em', borderBottom: '1px solid #fff5f5' }}>
                      <span style={{ color: '#e53e3e', marginRight: 8 }}>✗</span>{d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Kennzeichnung */}
          <div style={{ marginTop: 32, background: 'white', borderRadius: 12, padding: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: '4px solid #ed8936' }}>
            <h4 style={{ color: '#1a365d', marginBottom: 8 }}>📋 KI-Kennzeichnung (verbindlich)</h4>
            <div style={{ background: '#f7fafc', padding: 16, borderRadius: 8, fontFamily: 'monospace', fontSize: '0.9em', color: '#2d3748' }}>
              Erstellt mithilfe von <strong>[KI-Tool]</strong>. Prompt 1: <em>[Prompt nennen]</em>; Prompt 2: <em>[Prompt nennen]</em>
            </div>
            <p style={{ marginTop: 12, fontSize: '0.85em', color: '#718096' }}>
              Optional: Gesamte Gesprächsverläufe als Screenshot oder per URL bereitstellen.
            </p>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="footer">
        <p>
          <strong>AI @ BBW</strong> – Interaktiver Leitfaden zur KI-Kompetenzentwicklung<br />
          Berufsbildungsschule Winterthur · {new Date().getFullYear()}<br />
          <span style={{ fontSize: '0.85em', opacity: 0.7 }}>
            Basierend auf: Päd.-did. Konzept BBW · IKT-Konzept BBW · ICAP (Chi & Wylie, 2014) · OECD AI Literacy Framework (2025)
          </span>
        </p>
      </footer>
    </>
  )
}

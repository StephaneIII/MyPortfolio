import { Link } from 'react-router-dom';
import Footer from '../../Components/Footer';
import TopBar from '../../Components/TopBar';
import reportUrl from '../../PDF/HovedOpgaven_SKarlsen-10_01_2026.pdf';

import landingPage from '../../PDF/SchengenrideIMG/LandingPage.png';
import searchRoutes from '../../PDF/SchengenrideIMG/SearchAvailableRoutes.png';
import bookingCarpooling from '../../PDF/SchengenrideIMG/BookingCarpooling.png';
import myBookings from '../../PDF/SchengenrideIMG/MyBookings.png';
import createRoutePart1 from '../../PDF/SchengenrideIMG/CreateNewRoutePart1.png';
import createItinerary from '../../PDF/SchengenrideIMG/CreateIteneraryNewRoute(Part2).png';
import chat from '../../PDF/SchengenrideIMG/Chat.png';

const databaseScriptUrl = `${import.meta.env.BASE_URL}downloads/SchengenRide.sql`;

const screenshots = [
  { src: landingPage, title: 'Forside', description: 'Landingsiden, hvor brugeren introduceres til appen og dens hovedfunktioner.' },
  { src: searchRoutes, title: 'Søg efter ledige ruter', description: 'Søgekriterier, så brugeren kan finde den samkørsel, der passer bedst.' },
  { src: bookingCarpooling, title: 'Book en tur', description: 'Alle oplysninger om samkørslen vises, og brugeren kan booke turen.' },
  { src: myBookings, title: 'Mine bookinger', description: 'En oversigt over brugerens bookingforespørgsler og deres nuværende status.' },
  { src: createRoutePart1, title: 'Opret en ny rute (del 1)', description: 'Brugeren kan oprette en ny rute ved at indtaste de efterspurgte oplysninger.' },
  { src: createItinerary, title: 'Opret rejseplan (del 2)', description: 'Brugeren kan udfylde ruten med stoppesteder, og funktionen "Automatic Time Filling" udfylder automatisk ankomsttiderne.' },
  { src: chat, title: 'Chat', description: 'Når en bruger tilmelder sig en samkørsel, oprettes der automatisk en chat mellem chaufføren og passageren.' },
];

const features = [
  {
    title: 'Brugerautentificering',
    description: 'Registrering og login understøtter en platform for både chauffører og passagerer.',
  },
  {
    title: 'Ruteadministration',
    description: 'Chauffører kan oprette, administrere og aflyse rejser, inklusive rute- og pladsoplysninger.',
  },
  {
    title: 'Søgning og booking',
    description: 'Passagerer kan finde ture, filtrere resultater og sende bookinganmodninger.',
  },
  {
    title: 'Bookingbeslutninger',
    description: 'Chauffører kan acceptere eller afvise anmodninger, og passagerer kan følge deres bookinger.',
  },
  {
    title: 'Beskeder',
    description: 'Samtaler gør det muligt for chauffører og passagerer at koordinere rejsens detaljer.',
  },
  {
    title: 'Relationelle data',
    description: 'En struktureret database forbinder brugere, køretøjer, ruter, bookinger og samtaler.',
  },
];

const developmentSteps = [
  'Kravanalyse og projektplanlægning',
  'Systemarkitektur og design af relationel database',
  'Iterativ implementering i agile inspirerede sprints',
  'Funktionel test og evaluering af prototypen',
];

function SchengenRideProject() {
  return (
    <div>
      <TopBar />
      <main className="project-page">
        <div className="container">
          <Link className="project-page__back" to="/">          ← Tilbage til portfolio</Link>

          <header className="project-hero">
                      <p className="project-hero__eyebrow">Afsluttende semesterprojekt · efterår 2025</p>
            <h1>SchengenRide</h1>
                      <p className="project-hero__subtitle">Samkørselsplatform på tværs af grænser</p>
            <p className="project-hero__intro">
                        Et webbaseret samkørselskoncept, der skal gøre rejser i Schengen-området
                        mere tilgængelige, fleksible og økonomiske. Projektet leverer en
                        funktionel prototype, der viser, hvordan chauffører og passagerer kan
                        koordinere rejser på tværs af landegrænser.
            </p>
            <div className="project-hero__actions">
              <a
                className="btn btn-primary btn-lg"
                href="https://github.com/StephaneIII/SchengenRide"
                target="_blank"
                rel="noreferrer"
              >
                Se GitHub-repository
              </a>
              <a className="btn btn-outline-primary btn-lg" href={reportUrl} target="_blank" rel="noreferrer">
                Læs hele rapporten
              </a>
              <a className="btn btn-outline-primary btn-lg" href={databaseScriptUrl} download>
                Download databasescript
              </a>
            </div>
          </header>

          <section className="project-section project-facts" aria-label="Projektdetaljer">
            <div>
              <span>Uddannelsesinstitution</span>
              <strong>Zealand – Sjællands Erhvervsakademi, Roskilde</strong>
            </div>
            <div>
              <span>Projekttype</span>
              <strong>Afsluttende semesterprojekt · Datamatiker / Softwareudvikling</strong>
            </div>
            <div>
              <span>Arkitektur</span>
              <strong>Klient–server med et REST API</strong>
            </div>
          </section>

          <section className="project-section">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">Hvad den kan</p>
              <h2>Kernefunktioner</h2>
            </div>
            <div className="row g-4">
              {features.map((feature) => (
                <div className="col-md-6 col-lg-4" key={feature.title}>
                  <article className="project-feature">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </section>

          <section className="project-section">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">Skærmbilleder</p>
              <h2>Sådan ser projektet ud</h2>
            </div>
            <div className="row g-4">
              {screenshots.map((shot) => (
                <div className="col-md-6" key={shot.title}>
                  <figure className="project-shot">
                    <img className="img-fluid rounded border" src={shot.src} alt={shot.title} loading="lazy" />
                    <figcaption>
                      <strong>{shot.title}</strong>
                      <span className="d-block text-muted small">{shot.description}</span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </section>

          <section className="project-section project-section--split">
            <div>
              <div className="project-section__heading">
                <p className="project-section__eyebrow">Sådan blev den bygget</p>
                <h2>Udviklingsproces</h2>
              </div>
              <p>
                Arbejdet fulgte en agil tilgang inspireret af Scrum, hvor udviklingen
                var organiseret i iterative sprints. Processen dækkede hele forløbet fra
                krav til implementering og evaluering med fokus på vedligeholdelse,
                dataintegritet, brugervenlighed og en klar adskillelse mellem frontend,
                backend og database.
              </p>
              <ol className="project-steps">
                {developmentSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <aside className="project-stack">
              <h2>Teknologi</h2>
              <dl>
                <div><dt>Frontend</dt><dd>HTML, CSS, Bootstrap 5</dd></div>
                <div><dt>Backend</dt><dd>.NET og API-udvikling</dd></div>
                <div><dt>Database</dt><dd>Relationelt SQL-skema</dd></div>
                <div><dt>Værktøjer</dt><dd>Visual Studio Code og Git</dd></div>
              </dl>
              <p className="project-stack__note">
                Databasescriptet bruger Microsoft SQL Server-syntaks (T-SQL).
              </p>
            </aside>
          </section>

          <section className="project-section project-outcome">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">Resultat og læring</p>
              <h2>En funktionel platformsprototype</h2>
            </div>
            <p>
              Resultatet demonstrerer de centrale arbejdsgange i en digital
              samkørselstjeneste. Arbejdet gav praktisk erfaring med full-stack-udvikling,
              integration af REST API, design af relationelle databaser, autentificering
              og projektplanlægning.
            </p>
            <p>
              Fremtidige forbedringer omfatter stærkere sikkerhed, betalingsintegration,
              automatiseret test og performancetest under større belastning.
            </p>
          </section>

          <section className="project-section project-resources">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">Projektressourcer</p>
              <h2>Udforsk arbejdet</h2>
            </div>
            <div className="project-resources__links">
              <a href="https://github.com/StephaneIII/SchengenRide" target="_blank" rel="noreferrer">
                Kildekode på GitHub
              </a>
              <a href={reportUrl} target="_blank" rel="noreferrer">
                Fuld projektrapport (PDF)
              </a>
              <a href={databaseScriptUrl} download>
                Script til oprettelse af database (SQL Server)
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default SchengenRideProject;
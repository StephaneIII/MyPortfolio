import { useLanguage } from '../language';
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

function SchengenRideProject() {
  const { t } = useLanguage();
  const screenshots = [
    { src: landingPage, title: t("Forside"), description: t("Landingsiden, hvor brugeren introduceres til appen og dens hovedfunktioner.") },
    { src: searchRoutes, title: t("Søg efter ledige ruter"), description: t("Søgekriterier, så brugeren kan finde den samkørsel, der passer bedst.") },
    { src: bookingCarpooling, title: t("Book en tur"), description: t("Alle oplysninger om samkørslen vises, og brugeren kan booke turen.") },
    { src: myBookings, title: t("Mine bookinger"), description: t("En oversigt over brugerens bookingforespørgsler og deres nuværende status.") },
    { src: createRoutePart1, title: t("Opret en ny rute (del 1)"), description: t("Brugeren kan oprette en ny rute ved at indtaste de efterspurgte oplysninger.") },
    { src: createItinerary, title: t("Opret rejseplan (del 2)"), description: t("Brugeren kan udfylde ruten med stoppesteder, og funktionen \"Automatic Time Filling\" udfylder automatisk ankomsttiderne.") },
    { src: chat, title: 'Chat', description: t("Når en bruger tilmelder sig en samkørsel, oprettes der automatisk en chat mellem chaufføren og passageren.") },
  ];

  const features = [
    {
      title: t("Brugerautentificering"),
      description: t("Registrering og login understøtter en platform for både chauffører og passagerer."),
    },
    {
      title: t("Ruteadministration"),
      description: t("Chauffører kan oprette, administrere og aflyse rejser, inklusive rute- og pladsoplysninger."),
    },
    {
      title: t("Søgning og booking"),
      description: t("Passagerer kan finde ture, filtrere resultater og sende bookinganmodninger."),
    },
    {
      title: t("Bookingbeslutninger"),
      description: t("Chauffører kan acceptere eller afvise anmodninger, og passagerer kan følge deres bookinger."),
    },
    {
      title: t("Beskeder"),
      description: t("Samtaler gør det muligt for chauffører og passagerer at koordinere rejsens detaljer."),
    },
    {
      title: t("Relationelle data"),
      description: t("En struktureret database forbinder brugere, køretøjer, ruter, bookinger og samtaler."),
    },
  ];

  const developmentSteps = [
    t("Kravanalyse og projektplanlægning"),
    t("Systemarkitektur og design af relationel database"),
    t("Iterativ implementering i agile inspirerede sprints"),
    t("Funktionel test og evaluering af prototypen"),
  ];

  return (
    <div>
      <TopBar />
      <main className="project-page">
        <div className="container">
          <Link className="project-page__back" to="/">          {t("← Tilbage til portfolio")}</Link>

          <header className="project-hero">
                      <p className="project-hero__eyebrow">{t("Afsluttende semesterprojekt · efterår 2025")}</p>
            <h1>SchengenRide</h1>
                      <p className="project-hero__subtitle">{t("Samkørselsplatform på tværs af grænser")}</p>
            <p className="project-hero__intro">
                        {t("Et webbaseret samkørselskoncept, der skal gøre rejser i Schengen-området mere tilgængelige, fleksible og økonomiske. Projektet leverer en funktionel prototype, der viser, hvordan chauffører og passagerer kan koordinere rejser på tværs af landegrænser.")}
            </p>
            <div className="project-hero__actions">
              <a
                className="btn btn-primary btn-lg"
                href="https://github.com/StephaneIII/SchengenRide"
                target="_blank"
                rel="noreferrer"
              >
                {t("Se GitHub-repository")}
              </a>
              <a className="btn btn-outline-primary btn-lg" href={reportUrl} target="_blank" rel="noreferrer">
                {t("Læs hele rapporten")}
              </a>
              <a className="btn btn-outline-primary btn-lg" href={databaseScriptUrl} download>
                {t("Download databasescript")}
              </a>
            </div>
          </header>

          <section className="project-section project-facts" aria-label={t("Projektdetaljer")}>
            <div>
              <span>{t("Uddannelsesinstitution")}</span>
              <strong>{t("Zealand – Sjællands Erhvervsakademi, Roskilde")}</strong>
            </div>
            <div>
              <span>{t("Projekttype")}</span>
              <strong>{t("Afsluttende semesterprojekt · Datamatiker / Softwareudvikling")}</strong>
            </div>
            <div>
              <span>{t("Arkitektur")}</span>
              <strong>{t("Klient–server med et REST API")}</strong>
            </div>
          </section>

          <section className="project-section">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">{t("Hvad den kan")}</p>
              <h2>{t("Kernefunktioner")}</h2>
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
              <p className="project-section__eyebrow">{t("Skærmbilleder")}</p>
              <h2>{t("Sådan ser projektet ud")}</h2>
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
                <p className="project-section__eyebrow">{t("Sådan blev den bygget")}</p>
                <h2>{t("Udviklingsproces")}</h2>
              </div>
              <p>
                {t("Arbejdet fulgte en agil tilgang inspireret af Scrum, hvor udviklingen var organiseret i iterative sprints. Processen dækkede hele forløbet fra krav til implementering og evaluering med fokus på vedligeholdelse, dataintegritet, brugervenlighed og en klar adskillelse mellem frontend, backend og database.")}
              </p>
              <ol className="project-steps">
                {developmentSteps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <aside className="project-stack">
              <h2>{t("Teknologi")}</h2>
              <dl>
                <div><dt>Frontend</dt><dd>HTML, CSS, Bootstrap 5</dd></div>
                <div><dt>Backend</dt><dd>{t(".NET og API-udvikling")}</dd></div>
                <div><dt>Database</dt><dd>{t("Relationelt SQL-skema")}</dd></div>
                <div><dt>{t("Værktøjer")}</dt><dd>{t("Visual Studio Code og Git")}</dd></div>
              </dl>
              <p className="project-stack__note">
                {t("Databasescriptet bruger Microsoft SQL Server-syntaks (T-SQL).")}
              </p>
            </aside>
          </section>

          <section className="project-section project-outcome">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">{t("Resultat og læring")}</p>
              <h2>{t("En funktionel platformsprototype")}</h2>
            </div>
            <p>
              {t("Resultatet demonstrerer de centrale arbejdsgange i en digital samkørselstjeneste. Arbejdet gav praktisk erfaring med full-stack-udvikling, integration af REST API, design af relationelle databaser, autentificering og projektplanlægning.")}
            </p>
            <p>
              {t("Fremtidige forbedringer omfatter stærkere sikkerhed, betalingsintegration, automatiseret test og performancetest under større belastning.")}
            </p>
          </section>

          <section className="project-section project-resources">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">{t("Projektressourcer")}</p>
              <h2>{t("Udforsk arbejdet")}</h2>
            </div>
            <div className="project-resources__links">
              <a href="https://github.com/StephaneIII/SchengenRide" target="_blank" rel="noreferrer">
                {t("Kildekode på GitHub")}
              </a>
              <a href={reportUrl} target="_blank" rel="noreferrer">
                {t("Fuld projektrapport (PDF)")}
              </a>
              <a href={databaseScriptUrl} download>
                {t("Script til oprettelse af database (SQL Server)")}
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
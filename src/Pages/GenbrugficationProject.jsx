import { Link } from 'react-router-dom';
import Footer from '../../Components/Footer';
import TopBar from '../../Components/TopBar';
import databaseReportUrl from '../../PDF/GenbrugficationRapportDatabase.pdf';
import frontBackReportUrl from '../../PDF/GenbrugficationRapportFrontEndBackEnd.pdf';
import uxReportUrl from '../../PDF/GenbrugficationRapportUX.pdf';
import landingPage from '../../PDF/GenbrugficationIMG/LandingPage.png';
import genbrugliste from '../../PDF/GenbrugficationIMG/Genbrugliste.png';
import footprint from '../../PDF/GenbrugficationIMG/EnvironmentalFootprintScore.png';
import stationInfo from '../../PDF/GenbrugficationIMG/RecyclingStationInfo&Map.png';
import mapToCentre from '../../PDF/GenbrugficationIMG/MapToRecyclingCentre.png';
import carpooling from '../../PDF/GenbrugficationIMG/CarpoolingToRecyclingStation.png';
import createTrash from '../../PDF/GenbrugficationIMG/createnewtrash(adminonly).png';
import thanksMessage from '../../PDF/GenbrugficationIMG/thanksMessage.png';

const githubUrl = 'https://github.com/StephaneIII/Genbrugfication';

const reports = [
  { title: 'Databaserapport (PDF)', href: databaseReportUrl },
  { title: 'Rapport om frontend og backend (PDF)', href: frontBackReportUrl },
  { title: 'UX-rapport (PDF)', href: uxReportUrl },
];

const features = [
  { title: 'Formål', description: 'Gør affaldssortering og genbrug nemmere og mere motiverende for unge voksne, der vil leve mere bæredygtigt.' },
  { title: 'Vejledning i affaldssortering', description: 'Brugerne finder hurtigt ud af, hvilken kategori og beholder affaldet hører til, via overskuelige kategorier og de mest søgte affaldstyper.' },
  { title: 'Point og motivation', description: 'Gamification med point, statistik og historik giver feedback og motiverer brugerne til at fastholde gode vaner.' },
  { title: 'Samkørsel til genbrugsstationer', description: 'Brugere kan finde eller oprette samkørselsruter og dele transport af større affald, så CO₂-udledningen mindskes.' },
  { title: 'Design og brugervenlighed', description: 'Grøn farvepalette, Poppins og Montserrat, Mobile First og en tydelig navigation understøtter tilgængelighed og overblik.' },
  { title: 'Design Thinking', description: 'Research, personas, brugerrejser, prototyper og brugertests har løbende forbedret designet.' },
];

const outcome = 'Genbrugfication kombinerer praktisk affaldsvejledning, motiverende funktioner og fælles transport i én webapp. Målet er, at brugerne sorterer korrekt, genbruger mere og udvikler bæredygtige vaner i hverdagen.';

const screenshots = [
  { src: landingPage, title: 'Forside', description: 'Landingsiden, hvor brugeren introduceres til appen og dens hovedfunktioner.' },
  { src: genbrugliste, title: 'Genbrugsliste', description: 'Liste over det affald, brugeren er ved at genbruge.' },
  { src: footprint, title: 'Score for miljømæssigt fodaftryk', description: 'En historik over brugerens miljømæssige fodaftryk i form af point og CO2-udledning.' },
  { src: stationInfo, title: 'Genbrugsstation: info og kort', description: 'Detaljer om en genbrugsstation vist sammen med dens placering på et kort.' },
  { src: mapToCentre, title: 'Kort til genbrugsstation', description: 'En kortvisning, der guider brugeren til den valgte genbrugsstation.' },
  { src: carpooling, title: 'Samkørsel til genbrugsstation', description: 'Brugere aftaler at dele en tur til en genbrugsstation.' },
  { src: createTrash, title: 'Opret ny affaldstype (kun admin)', description: 'En formular, kun for administratorer, til at tilføje nyt affald til genbrugsvejledningen.' },
  { src: thanksMessage, title: 'Tak-besked', description: 'Antal point, brugeren har optjent for at genbruge affald, vises til brugeren.' },
];

function GenbrugficationProject() {
  return (
    <div>
      <TopBar />
      <main className="project-page">
        <div className="container">
          <Link className="project-page__back" to="/">          ← Tilbage til portfolio</Link>

          <header className="project-hero">
                      <p className="project-hero__eyebrow">Afsluttende semesterprojekt i juni 2026</p>
            <h1>Genbrugfication</h1>
                      <p className="project-hero__subtitle">Webapplikation med genbrugsguide</p>
            <p className="project-hero__intro">
                        En webapplikation, der gør genbrug lettere ved at hjælpe brugerne med at
                        sortere affald korrekt, finde nærliggende genbrugsstationer, dele ture
                        dertil og følge den miljømæssige effekt af deres indsats.
            </p>
            <div className="project-hero__actions">
              <a className="btn btn-primary btn-lg" href={githubUrl} target="_blank" rel="noreferrer">
                          Se GitHub-repository
              </a>
              {reports.map((report) => (
                <a
                  key={report.title}
                  className="btn btn-outline-primary btn-lg"
                  href={report.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {report.title}
                </a>
              ))}
            </div>
          </header>

          <section className="project-section project-facts"           aria-label="Projektdetaljer">
            <div>
                        <span>Uddannelsesinstitution</span>
                        <strong>Zealand – Sjællands Erhvervsakademi, Roskilde</strong>
            </div>
            <div>
              <span>Frontend</span>
                        <strong>Vue 3 med Vite og TypeScript</strong>
            </div>
            <div>
                        <span>Dokumentation</span>
                        <strong>Separate rapporter om database, frontend/backend og UX</strong>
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
              <p className="project-section__eyebrow">              Skærmbilleder</p>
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

          <section className="project-section project-outcome">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">Samlet set</p>
              <h2>En digital løsning til bæredygtige vaner</h2>
            </div>
            <p>{outcome}</p>
          </section>

          <section className="project-section project-resources">
            <div className="project-section__heading">
              <p className="project-section__eyebrow">              Projektressourcer</p>
                            <h2>Udforsk arbejdet</h2>
            </div>
            <div className="project-resources__links">
                            <a href={githubUrl} target="_blank" rel="noreferrer">Kildekode på GitHub</a>
              {reports.map((report) => (
                <a key={report.title} href={report.href} target="_blank" rel="noreferrer">
                  {report.title}
                </a>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default GenbrugficationProject;

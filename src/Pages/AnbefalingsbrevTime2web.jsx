import { Link } from 'react-router-dom';
import TopBar from '../../Components/TopBar';
import Footer from '../../Components/Footer';
import recommendationUrl from '../../PDF/AnbefalingsbrevTime2give.pdf';

const technologies = ['.NET Core', 'Razor', 'MVC', 'C#', 'JavaScript', 'CSS', 'HTML', 'SQL'];

const projects = [
  {
    title: 'Imagebank',
    text: 'Funktion, så kunders indsamlere kan vælge mellem en række billeder til deres indsamlingsside.',
    link: 'https://indsamling.spiseforstyrrelse.dk/stoet-gratis-raadgivning/opret',
    linkText: 'Se eksempel hos en af kunderne',
    status: 'Live',
  },
  {
    title: 'FAQ/Fold-funktion',
    text: 'Funktion, som kunderne selv kan bruge til at oprette fx FAQ på deres sites.',
    link: 'https://lotteri.rodekors.dk/faq',
    linkText: 'Se eksempel hos Røde Kors',
    status: 'Live',
  },
  {
    title: 'Søgefunktion til lotterimodul',
    text: 'Deltagere kan kontrollere, om de har vundet. Røde Kors kommer til at bruge funktionen.',
    link: 'https://lotteri.time2give.net/har-du-vundet',
    linkText: 'Se eksempel',
    status: 'Endnu ikke offentlig',
  },
  {
    title: 'Internt dashboard',
    text: 'Dashboard med grafer for antal donationer, indsamlinger, logins m.m. til Time2Give.',
    status: 'Internt',
  },
  {
    title: 'Strava-integration',
    text: 'Arbejde på integration på API-niveau. Ikke offentlig, da en del af integrationen mangler.',
    status: 'Under udvikling',
  },
  {
    title: 'Oversigt over kundens indsamlinger',
    text: 'Controller og view, der viser alle indsamlinger for en kunde.',
    status: 'Ikke live endnu',
  },
  {
    title: 'Sticky header',
    text: 'Arbejde med en sticky header-funktion.',
    status: 'Ikke live endnu',
  },
];

function AnbefalingsbrevTime2web() {
  return (
    <div>
      <TopBar />
      <main className="cv-page container-fluid">
        <p><Link to="/">← Tilbage til forsiden</Link></p>
        <section className="cv-section mb-4">
          <h2>Anbefalingsbrev – Time2Give</h2>
          <p className="timeline-date">Udtalelse fra Jimmy Gram Escherich, Time2web / Time2Give</p>
          <p>Oversigt over de opgaver, jeg har løst og været med til at løse i min praktiktid hos Time2Give.</p>
        </section>

        <section className="cv-section mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <h2 className="mb-0">Det originale anbefalingsbrev</h2>
            <a className="btn btn-primary" href={recommendationUrl} download>
              Download anbefalingsbrev
            </a>
          </div>
          <iframe
            className="recommendation-letter__viewer"
            src={recommendationUrl}
            title="Originalt anbefalingsbrev fra Time2Give"
          />
          <p className="mt-2 mb-0">
            Hvis brevet ikke vises her, kan du <a href={recommendationUrl} target="_blank" rel="noreferrer">åbne PDF'en i en ny fane</a>.
          </p>
        </section>

        <section className="cv-section mb-4">
          <h2>Teknologier</h2>
          <p className="mb-0">{technologies.map((t) => <strong key={t} className="me-3">{t}</strong>)}</p>
        </section>

        <section className="cv-section mb-4">
          <h2>Opgaver og projekter</h2>
          <div className="row g-4">
            {projects.map((p) => (
              <div className="col-md-6 col-xl-4" key={p.title}>
                <article className="landing__card">
                  <h3>{p.title}</h3>
                  <p className="timeline-date">{p.status}</p>
                  <p>{p.text}</p>
                  {p.link && (
                    <p className="mb-0"><a href={p.link} target="_blank" rel="noreferrer">{p.linkText}</a></p>
                  )}
                </article>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section mb-4">
          <h2>Workshop og kundemøder</h2>
          <p className="mb-0">Deltog i en workshop, hvor alle Time2Gives kunder var inviteret, og i kundemøde med Naturfonden.</p>
        </section>

        <section className="cv-section mb-4">
          <h2>Udtalelse</h2>
          <blockquote className="mb-3">
            <p>
              Stéphane har efter en kort introduktion til vores systemer og kodestil på egen hånd løst selvstændige
              opgaver, og haft indflydelse på, hvordan opgaverne er løst og håndteret. Både vi og vores kunder er
              glade for de funktioner, som han har været en del af at udvikle.
            </p>
            <p className="mb-0">Tak for din indsats og for din tid her hos Time2Give. Vi ønsker dig alt held og lykke fremover.</p>
          </blockquote>
          <p className="mb-0">
            <strong>Jimmy Gram Escherich</strong><br />
            Time2web · Nordre Fasanvej 215, 2000 Frederiksberg<br />
            <a href="mailto:jge@time2web.dk">jge@time2web.dk</a> · <a href="tel:+4522642676">2264 2676</a><br />
            <a href="https://time2web.dk" target="_blank" rel="noreferrer">time2web.dk</a> ·{' '}
            <a href="https://time2give.net" target="_blank" rel="noreferrer">time2give.net</a> ·{' '}
            <a href="https://provector.dk" target="_blank" rel="noreferrer">provector.dk</a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default AnbefalingsbrevTime2web;

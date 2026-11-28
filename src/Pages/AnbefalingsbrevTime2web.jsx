import { useLanguage } from '../language';
import { Link } from 'react-router-dom';
import TopBar from '../../Components/TopBar';
import Footer from '../../Components/Footer';
import recommendationUrl from '../../PDF/AnbefalingsbrevTime2give.pdf';

const technologies = ['.NET Core', 'Razor', 'MVC', 'C#', 'JavaScript', 'CSS', 'HTML', 'SQL'];

function AnbefalingsbrevTime2web() {
  const { t } = useLanguage();
  const projects = [
    {
      title: 'Imagebank',
      text: t("Funktion, så kunders indsamlere kan vælge mellem en række billeder til deres indsamlingsside."),
      link: 'https://indsamling.spiseforstyrrelse.dk/stoet-gratis-raadgivning/opret',
      linkText: t("Se eksempel hos en af kunderne"),
      status: 'Live',
    },
    {
      title: t("FAQ/Fold-funktion"),
      text: t("Funktion, som kunderne selv kan bruge til at oprette fx FAQ på deres sites."),
      link: 'https://lotteri.rodekors.dk/faq',
      linkText: t("Se eksempel hos Røde Kors"),
      status: 'Live',
    },
    {
      title: t("Søgefunktion til lotterimodul"),
      text: t("Deltagere kan kontrollere, om de har vundet. Røde Kors kommer til at bruge funktionen."),
      link: 'https://lotteri.time2give.net/har-du-vundet',
      linkText: t("Se eksempel"),
      status: t("Endnu ikke offentlig"),
    },
    {
      title: t("Internt dashboard"),
      text: t("Dashboard med grafer for antal donationer, indsamlinger, logins m.m. til Time2Give."),
      status: t("Internt"),
    },
    {
      title: t("Strava-integration"),
      text: t("Arbejde på integration på API-niveau. Ikke offentlig, da en del af integrationen mangler."),
      status: t("Under udvikling"),
    },
    {
      title: t("Oversigt over kundens indsamlinger"),
      text: t("Controller og view, der viser alle indsamlinger for en kunde."),
      status: t("Ikke live endnu"),
    },
    {
      title: 'Sticky header',
      text: t("Arbejde med en sticky header-funktion."),
      status: t("Ikke live endnu"),
    },
  ];

  return (
    <div>
      <TopBar />
      <main className="cv-page container-fluid">
        <p><Link to="/">{t("← Tilbage til forsiden")}</Link></p>
        <section className="cv-section mb-4">
          <h2>{t("Anbefalingsbrev – Time2Give")}</h2>
          <p className="timeline-date">{t("Udtalelse fra Jimmy Gram Escherich, Time2web / Time2Give")}</p>
          <p>{t("Oversigt over de opgaver, jeg har løst og været med til at løse i min praktiktid hos Time2Give.")}</p>
        </section>

        <section className="cv-section mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <h2 className="mb-0">{t("Det originale anbefalingsbrev")}</h2>
            <a className="btn btn-primary" href={recommendationUrl} download>
              {t("Download anbefalingsbrev")}
            </a>
          </div>
          <iframe
            className="recommendation-letter__viewer"
            src={recommendationUrl}
            title={t("Originalt anbefalingsbrev fra Time2Give")}
          />
          <p className="mt-2 mb-0">
            {t("Hvis brevet ikke vises her, kan du")} <a href={recommendationUrl} target="_blank" rel="noreferrer">{t("åbne PDF'en i en ny fane")}</a>.
          </p>
        </section>

        <section className="cv-section mb-4">
          <h2>{t("Teknologier")}</h2>
          <p className="mb-0">{technologies.map((t) => <strong key={t} className="me-3">{t}</strong>)}</p>
        </section>

        <section className="cv-section mb-4">
          <h2>{t("Opgaver og projekter")}</h2>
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
          <h2>{t("Workshop og kundemøder")}</h2>
          <p className="mb-0">{t("Deltog i en workshop, hvor alle Time2Gives kunder var inviteret, og i kundemøde med Naturfonden.")}</p>
        </section>

        <section className="cv-section mb-4">
          <h2>{t("Udtalelse")}</h2>
          <blockquote className="mb-3">
            <p>
              {t("Stéphane har efter en kort introduktion til vores systemer og kodestil på egen hånd løst selvstændige opgaver, og haft indflydelse på, hvordan opgaverne er løst og håndteret. Både vi og vores kunder er glade for de funktioner, som han har været en del af at udvikle.")}
            </p>
            <p className="mb-0">{t("Tak for din indsats og for din tid her hos Time2Give. Vi ønsker dig alt held og lykke fremover.")}</p>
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

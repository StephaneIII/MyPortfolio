import { useLanguage } from '../language';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../Components/Footer';
import ProjectCard from '../../Components/ProjectCard';
import genbrugImage from '../../PDF/GenbrugficationIMG/LandingPage.png';
import schengenImage from '../../PDF/SchengenrideIMG/LandingPage.png';

function LandingPage() {
  const { t } = useLanguage();
  const [bannerPaused, setBannerPaused] = useState(false);

  return (
    <div>
      <header className="landing">
        <div className="container">
          <p className="landing__eyebrow">Portfolio</p>
          <h1 className="landing__name">STÉPHANE <span>KARLSEN</span></h1>
          <p className="landing__role">{t("Webudvikler")} <b>|</b> {t("Datamatiker")}</p>
          <p className="landing__intro">{t("Professionsbachelorstuderende i webudvikling med passion for at skabe digitale løsninger, der giver værdi for brugerne.")}</p>
          <div className="landing__actions">
            <Link className="btn btn-primary btn-lg" to="/mycv">{t("Se mit CV")}</Link>
            <Link className="btn btn-outline-light btn-lg" to="/anbefalingsbrev">{t("Anbefalingsbrev")}</Link>
            <a className="btn btn-outline-light btn-lg" href="https://github.com/StephaneIII" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </header>
      <main className="container landing__cards">
        <div className="internship-banner">
          <div className="internship-banner__window">
            <p className={`internship-banner__track${bannerPaused ? ' internship-banner__track--paused' : ''}`}>
              <span>{t("Søger et 10-ugers ulønnet praktikforløb fra ultimo januar 2027")}</span>
              <span aria-hidden="true">{t("Søger et 10-ugers ulønnet praktikforløb fra ultimo januar 2027")}</span>
            </p>
          </div>
          <button
            className="internship-banner__toggle"
            type="button"
            onClick={() => setBannerPaused(!bannerPaused)}
            aria-label={bannerPaused ? t("Afspil banneranimation") : t("Sæt banneranimation på pause")}
          >
            {bannerPaused ? t("Afspil") : t("Pause")}
          </button>
        </div>
        <div className="row g-4">
          <div className="col-md-4"><div className="landing__card"><h2>Frontend</h2><p>{t("React, Vite, TypeScript, HTML5 og CSS3.")}</p></div></div>
          <div className="col-md-4"><div className="landing__card"><h2>Backend</h2><p>{t("C# ASP.NET Core, PHP, SQL og REST API'er.")}</p></div></div>
          <div className="col-md-4"><div className="landing__card"><h2>{t("Værktøjer")}</h2><p>{t("Git, GitHub, Figma, Scrum og Agile.")}</p></div></div>
        </div>
        <section className="landing__card mt-5">
          <h2>{t("Min tilgang til programmering")}</h2>
          <p>{t("Min tilgang til programmering er struktureret og løsningsorienteret. Jeg kan godt lide samspillet mellem frontend, backend og databaser. Jeg lægger især vægt på overskuelig kode og funktionelle løsninger, som jeg løbende tester og forbedrer.")}</p>
        </section>
        <h2 className="landing__projects-title">{t("Projekter")}</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <ProjectCard title="SchengenRide" description={t("En grænseløs samkørselsplatform prototype til hele Schengen-området, mit afsluttende semesterprojekt som datamatiker.")} href="https://github.com/StephaneIII/SchengenRide" detailsHref="/schengenride" image={schengenImage} imageAlt={t("Forside på SchengenRide")} />
          </div>
          <div className="col-md-6">
            <ProjectCard title="Genbrugfication" description={t("En webapplikation, der gør genbrug lettere ved at hjælpe brugerne med at sortere affald korrekt og finde genbrugsstationer,  mit første semesterprojekt opgave som webudvikler.")} href="https://github.com/StephaneIII/Genbrugfication" detailsHref="/genbrugfication" image={genbrugImage} imageAlt={t("Forside på Genbrugfication")} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;

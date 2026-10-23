import { Link } from 'react-router-dom';
import Footer from '../../Components/Footer';
import ProjectCard from '../../Components/ProjectCard';
import genbrugImage from '../../PDF/GenbrugficationIMG/LandingPage.png';
import schengenImage from '../../PDF/SchengenrideIMG/LandingPage.png';

function LandingPage() {
  return (
    <div>
      <header className="landing">
        <div className="container">
          <p className="landing__eyebrow">Portfolio</p>
          <h1 className="landing__name">STÉPHANE <span>KARLSEN</span></h1>
          <p className="landing__role">Webudvikler <b>|</b> Datamatiker</p>
          <p className="landing__intro">Professionsbachelorstuderende i webudvikling med passion for at skabe digitale løsninger, der giver værdi for brugerne.</p>
          <div className="landing__actions">
            <Link className="btn btn-primary btn-lg" to="/mycv">Se mit CV</Link>
            <Link className="btn btn-outline-light btn-lg" to="/anbefalingsbrev">Anbefalingsbrev</Link>
            <a className="btn btn-outline-light btn-lg" href="https://github.com/StephaneIII" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </header>
      <main className="container landing__cards">
        <div className="row g-4">
          <div className="col-md-4"><div className="landing__card"><h2>Frontend</h2><p>React, Vite, TypeScript, HTML5 og CSS3.</p></div></div>
          <div className="col-md-4"><div className="landing__card"><h2>Backend</h2><p>C# ASP.NET Core, PHP, SQL og REST API'er.</p></div></div>
          <div className="col-md-4"><div className="landing__card"><h2>Værktøjer</h2><p>Git, GitHub, Figma, Scrum og Agile.</p></div></div>
        </div>
        <h2 className="landing__projects-title">Projekter</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <ProjectCard title="SchengenRide" description="En grænseløs samkørselsplatform prototype til hele Schengen-området, mit afsluttende semesterprojekt som datamatiker." href="https://github.com/StephaneIII/SchengenRide" detailsHref="/schengenride" image={schengenImage} imageAlt="Forside på SchengenRide" />
          </div>
          <div className="col-md-6">
            <ProjectCard title="Genbrugfication" description="En webapplikation, der gør genbrug lettere ved at hjælpe brugerne med at sortere affald korrekt og finde genbrugsstationer,  mit første semesterprojekt opgave som webudvikler." href="https://github.com/StephaneIII/Genbrugfication" detailsHref="/genbrugfication" image={genbrugImage} imageAlt="Forside på Genbrugfication" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;

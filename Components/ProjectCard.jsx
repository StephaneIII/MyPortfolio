import { useLanguage } from '../src/language';
import { Link } from 'react-router-dom';

function ProjectCard({ title, description, href, detailsHref, image, imageAlt = '' }) {
  const { t } = useLanguage();

  return (
    <div className="landing__card">
      {image && <img className="landing__card-image" src={image} alt={imageAlt} loading="lazy" />}
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="d-flex flex-wrap gap-2 mt-3">
        <a className="btn btn-primary" href={href} target="_blank" rel="noreferrer">{t("GitHub-projekt")}</a>
        {detailsHref && (
          <Link className="btn btn-outline-primary" to={detailsHref}>{t("Læs om projektet")}</Link>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;

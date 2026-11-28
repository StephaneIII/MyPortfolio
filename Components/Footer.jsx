import { useLanguage } from '../src/language';
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="cv-footer">
      <div className="container text-center">
        <p><strong>Stephane Karlsen</strong> {t("· Webudvikler og datamatiker")}</p>
        <p className="footer__links">
          <a href="mailto:stk002@edu.zealand.dk">stk002@edu.zealand.dk</a>
          <span aria-hidden="true">·</span>
          <a href="https://github.com/StephaneIII" target="_blank" rel="noreferrer">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href="https://www.linkedin.com/in/st%C3%A9phane-karlsen-b5b84a291/" target="_blank" rel="noreferrer">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

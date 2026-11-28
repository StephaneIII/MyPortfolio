import { useLanguage } from '../src/language';
function TopBar() {
  const { t } = useLanguage();

  return (
    <header className="topbar">
      <div className="topbar__circuit topbar__circuit--left" aria-hidden="true" />
      <div className="topbar__content container">
        <p className="topbar__name">STÉPHANE <span>KARLSEN</span></p>
        <p className="topbar__line">{t("Webudvikler")} <b>|</b> <strong>{t("Datamatiker")}</strong> <b>|</b></p>
        <p className="topbar__line">{t("Professionsbachelorstuderende i")} <span>{t("Webudvikling")}</span></p>
      </div>
      <div className="topbar__circuit topbar__circuit--right" aria-hidden="true" />
    </header>
  );
}

export default TopBar;

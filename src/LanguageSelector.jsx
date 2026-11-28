import { useRef, useState } from 'react';
import { useLanguage } from './language';

function Flag({ language }) {
  if (language === 'da') {
    return (
      <svg className="language-selector__flag" viewBox="0 0 28 20" aria-hidden="true">
        <path fill="#c8102e" d="M0 0h28v20H0z" />
        <path fill="#fff" d="M8 0h3v20H8zM0 8.5h28v3H0z" />
      </svg>
    );
  }

  return (
    <svg className="language-selector__flag" viewBox="0 0 28 20" aria-hidden="true">
      <path fill="#012169" d="M0 0h28v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 28 20M28 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.5" d="m0 0 28 20M28 0 0 20" />
      <path stroke="#fff" strokeWidth="6" d="M14 0v20M0 10h28" />
      <path stroke="#c8102e" strokeWidth="3" d="M14 0v20M0 10h28" />
    </svg>
  );
}

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  return (
    <div
      className="language-selector"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          buttonRef.current.focus();
        }
      }}
    >
      <button
        className="language-selector__button"
        ref={buttonRef}
        type="button"
        aria-label={language === 'da' ? 'Vælg sprog' : 'Choose language'}
        aria-expanded={open}
        aria-controls="language-options"
        onClick={() => setOpen(!open)}
      >
        <Flag language={language} /> {language === 'da' ? 'DK' : 'EN'} <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="language-selector__options" id="language-options">
          {[
            { code: 'da', label: 'DK', name: 'Dansk' },
            { code: 'en', label: 'EN', name: 'English' },
          ].map((option) => (
            <button
              className="language-selector__option"
              type="button"
              key={option.code}
              lang={option.code}
              aria-label={option.name}
              aria-pressed={language === option.code}
              onClick={() => {
                setLanguage(option.code);
                setOpen(false);
                buttonRef.current.focus();
              }}
            >
              <Flag language={option.code} /> {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSelector;

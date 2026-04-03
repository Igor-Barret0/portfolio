import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggle = () => {
    const next = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(next);
    localStorage.setItem('language', next);
  };

  return (
    <button
      onClick={toggle}
      className="btn btn-ghost btn-sm opacity-50 text-base-content normal-case font-mono"
      title="Switch language"
    >
      {i18n.language === 'pt' ? '🇧🇷 PT' : '🇺🇸 EN'}
    </button>
  );
};

export default LanguageSwitcher;

import { getLanguage, onLanguageChange, setLanguage } from '../services/i18n.service.js';

export function mountLanguageSwitch() {
  const buttons = document.querySelectorAll('[data-language]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });

  onLanguageChange(() => {
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === getLanguage()));
    });
  });
}

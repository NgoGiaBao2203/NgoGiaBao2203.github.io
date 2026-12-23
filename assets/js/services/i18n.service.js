import { en } from '../data/i18n/en.js';
import { vi } from '../data/i18n/vi.js';

const DICTIONARIES = { en, vi };
const DEFAULT_LANGUAGE = 'vi';
const STORAGE_KEY = 'portfolio.language';

const listeners = [];
let current = DEFAULT_LANGUAGE;

/** Text of an interface key in the current language */
export function t(key) {
  return DICTIONARIES[current][key] ?? DICTIONARIES[DEFAULT_LANGUAGE][key] ?? key;
}

/** Pick the current language from a content value: 'same text' or { en, vi } */
export function pick(value) {
  return typeof value === 'string' ? value : value[current];
}

export function getLanguage() {
  return current;
}

/** Run now, and again after every language change */
export function onLanguageChange(render) {
  listeners.push(render);
  render();
}

export function setLanguage(language) {
  if (!DICTIONARIES[language]) {
    return;
  }

  current = language;
  document.documentElement.lang = language;
  saveLanguage(language);
  translatePage();
  listeners.forEach((render) => render());
}

/** The visitor's saved choice, otherwise Vietnamese */
export function initLanguage() {
  current = readLanguage() ?? DEFAULT_LANGUAGE;
  document.documentElement.lang = current;
  translatePage();
}

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    // An older cached dictionary may miss a new key: keep the text already in the HTML
    node.textContent = DICTIONARIES[current][node.dataset.i18n] ?? node.textContent;
  });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => {
    node.setAttribute('aria-label', t(node.dataset.i18nLabel));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((node) => {
    node.setAttribute('alt', t(node.dataset.i18nAlt));
  });
}

// Storage can be blocked (private mode), the page must still work then
function readLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return DICTIONARIES[saved] ? saved : null;
  } catch {
    return null;
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice is simply not remembered
  }
}

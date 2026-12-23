import { skills } from '../data/skills.js';
import { el, tagList } from '../services/dom.service.js';
import { onLanguageChange, pick } from '../services/i18n.service.js';

export function mountSkills(container) {
  onLanguageChange(() => {
    container.replaceChildren(...skills.map(buildSkill));
  });
}

function buildSkill(skill) {
  return el(
    'article',
    { class: `skill-panel skill-panel--${skill.style}` },
    el('h3', {}, pick(skill.name)),
    el('p', {}, pick(skill.text)),
    tagList(skill.items),
  );
}

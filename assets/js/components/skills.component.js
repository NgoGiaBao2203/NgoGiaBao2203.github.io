import { skills } from '../data/skills.js';
import { el } from '../services/dom.service.js';
import { onLanguageChange, pick } from '../services/i18n.service.js';

export function mountSkills(container) {
  onLanguageChange(() => {
    container.replaceChildren(...skills.map(buildSkill));
  });
}

function buildSkill(skill) {
  return el(
    'article',
    { class: skill.large ? 'skill skill--large' : 'skill' },
    el('h3', {}, pick(skill.name)),
    el('p', {}, pick(skill.text)),
    el('ul', {}, ...skill.items.map((item) => el('li', {}, item))),
  );
}

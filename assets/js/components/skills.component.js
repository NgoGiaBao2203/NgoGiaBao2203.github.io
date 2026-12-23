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
    'div',
    {},
    el('dt', {}, pick(skill.name)),
    el('dd', {}, skill.items),
    el('dd', { class: 'skill-list__used' }, pick(skill.used)),
  );
}

import { events, mediaSkills } from '../data/media.js';
import { el } from '../services/dom.service.js';
import { onLanguageChange, pick } from '../services/i18n.service.js';

export function mountMediaInfo({ skills, eventList }) {
  onLanguageChange(() => {
    skills.replaceChildren(...mediaSkills.map(buildSkill));
    eventList.replaceChildren(...events.map(buildEvent));
  });
}

function buildSkill(skill) {
  return el('div', {}, el('h3', {}, pick(skill.title)), el('p', {}, pick(skill.text)));
}

function buildEvent(event) {
  return el(
    'article',
    { class: 'event' },
    el('div', {}, el('h3', {}, pick(event.title)), el('p', { class: 'event__meta' }, pick(event.meta))),
    el('div', {}, el('p', {}, pick(event.text)), el('a', { href: event.url }, 'Facebook')),
  );
}

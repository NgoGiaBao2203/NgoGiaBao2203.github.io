import { jobs, mediaSkills } from '../data/media.js';
import { el } from '../services/dom.service.js';
import { onLanguageChange, pick, t } from '../services/i18n.service.js';

export function mountMediaInfo({ skills, experience }) {
  onLanguageChange(() => {
    skills.replaceChildren(...mediaSkills.map(buildSkill));
    experience.replaceChildren(...jobs.map(buildJob));
  });
}

function buildSkill(skill) {
  return el('div', {}, el('h3', {}, pick(skill.title)), el('p', {}, pick(skill.text)));
}

function buildJob(job) {
  return el(
    'article',
    { class: 'job' },
    el('img', {
      src: `assets/img/events/${job.image}.webp`,
      width: 698,
      height: 330,
      alt: pick(job.title),
      loading: 'lazy',
    }),
    el('h3', {}, pick(job.title)),
    el('p', { class: 'job__meta' }, pick(job.meta)),
    el('p', {}, pick(job.text)),
    el('a', { href: job.url }, t('media.fanpage')),
  );
}

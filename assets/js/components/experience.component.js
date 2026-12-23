import { experience } from '../data/experience.js';
import { el } from '../services/dom.service.js';
import { onLanguageChange, pick } from '../services/i18n.service.js';

export function mountExperience(container) {
  onLanguageChange(() => {
    container.replaceChildren(...experience.map(buildJob));
  });
}

function buildJob(job) {
  return el(
    'article',
    { class: 'job' },
    el('p', { class: 'job__time' }, job.time),
    el('h3', {}, pick(job.title)),
    el('p', {}, pick(job.text)),
  );
}

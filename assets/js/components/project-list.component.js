import { otherProjects } from '../data/projects.js';
import { el } from '../services/dom.service.js';
import { onLanguageChange, pick } from '../services/i18n.service.js';

export function mountProjectList(list) {
  onLanguageChange(() => {
    list.replaceChildren(...otherProjects.map(buildProject));
  });
}

function buildProject(project) {
  const title = pick(project.title);

  return el(
    'li',
    {},
    el('h3', {}, project.url ? el('a', { href: project.url }, title) : title),
    el('p', {}, pick(project.text)),
    el('p', { class: 'project-list__meta' }, project.meta),
  );
}

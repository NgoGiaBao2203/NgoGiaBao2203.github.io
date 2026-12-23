import { featuredProject, moreProjects, projects } from '../data/projects.js';
import { el, picture, tagList } from '../services/dom.service.js';
import { onLanguageChange, pick, t } from '../services/i18n.service.js';
import { buildScreenSwitcher } from './screen-switcher.component.js';

export function mountProjects(container) {
  // Kept here so that changing the language does not reset the chosen screen
  let screenIndex = 0;

  onLanguageChange(() => {
    container.replaceChildren(
      buildFeatured(featuredProject, screenIndex, (index) => {
        screenIndex = index;
      }),
      el('div', { class: 'project-pair' }, ...projects.map(buildCard)),
      el('h3', { class: 'more-projects__title' }, t('projects.more')),
      el('ul', { class: 'more-projects' }, ...moreProjects.map(buildMore)),
    );
  });
}

function buildFeatured(project, screenIndex, onSelectScreen) {
  return el(
    'article',
    { class: 'featured' },
    el(
      'div',
      { class: 'featured__head' },
      el('div', {}, el('h3', {}, pick(project.title)), el('p', {}, pick(project.text))),
      el('p', { class: 'project__meta' }, pick(project.meta)),
    ),
    buildScreenSwitcher(project.screens, screenIndex, onSelectScreen),
    el(
      'div',
      { class: 'featured__points' },
      ...project.points.map((point) => el('div', {}, el('h4', {}, pick(point.title)), el('p', {}, pick(point.text)))),
    ),
    buildFooter(project),
  );
}

function buildCard(project) {
  const { image } = project;

  return el(
    'article',
    { class: 'project-card' },
    el(
      'div',
      { class: 'project-card__image' },
      picture({ ...image, folder: 'projects', alt: pick(image.alt), sizes: '(min-width: 760px) 44vw, 86vw' }),
    ),
    el(
      'div',
      { class: 'project-card__text' },
      el('h3', {}, pick(project.title)),
      el('p', {}, pick(project.text)),
      el('p', { class: 'project__meta' }, pick(project.meta)),
      buildFooter(project),
    ),
  );
}

function buildFooter({ tags, links }) {
  return el(
    'div',
    { class: 'project__footer' },
    tagList(tags),
    links.length > 0
      ? el('p', { class: 'project__links' }, ...links.map((link) => el('a', { href: link.url }, pick(link.label))))
      : null,
  );
}

function buildMore(project) {
  const title = pick(project.title);

  return el(
    'li',
    {},
    el('h4', {}, project.url ? el('a', { href: project.url }, title) : title),
    el('p', {}, pick(project.text)),
    el('p', { class: 'project__meta' }, project.meta),
  );
}

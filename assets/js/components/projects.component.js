import { featuredProject, moreProjects, projects } from '../data/projects.js';
import { el, picture } from '../services/dom.service.js';
import { onLanguageChange, pick, t } from '../services/i18n.service.js';

const SMALL_IMAGE = 800;

export function mountProjects(container) {
  onLanguageChange(() => {
    container.replaceChildren(
      buildFeatured(featuredProject),
      el('div', { class: 'project-rows' }, ...projects.map(buildRow)),
      el('h3', { class: 'more-projects__title' }, t('projects.more')),
      el('ul', { class: 'more-projects' }, ...moreProjects.map(buildMore)),
    );
  });
}

function buildFeatured(project) {
  return el(
    'article',
    { class: 'featured' },
    el(
      'div',
      { class: 'featured__head' },
      el(
        'div',
        {},
        el('h3', {}, pick(project.title)),
        el('p', { class: 'project__text' }, pick(project.text)),
        buildLinks(project.links),
      ),
      buildFacts(project),
    ),
    el(
      'figure',
      {},
      el(
        'div',
        { class: 'featured__images' },
        ...project.images.map((image) => buildImage(image, '(min-width: 860px) 48vw, 92vw')),
      ),
      el('figcaption', {}, pick(project.caption)),
    ),
    el(
      'div',
      { class: 'featured__points' },
      ...project.points.map((point) => el('div', {}, el('h4', {}, pick(point.title)), el('p', {}, pick(point.text)))),
    ),
  );
}

function buildRow(project) {
  return el(
    'article',
    { class: 'project-row' },
    buildImage(project.image, '(min-width: 860px) 42vw, 92vw'),
    el(
      'div',
      {},
      el('h3', {}, pick(project.title)),
      el('p', { class: 'project__text' }, pick(project.text)),
      buildFacts(project),
      buildLinks(project.links),
    ),
  );
}

function buildMore(project) {
  return el(
    'li',
    {},
    el('h4', {}, pick(project.title)),
    el('p', {}, pick(project.text)),
    el('p', { class: 'more-projects__meta' }, pick(project.meta)),
  );
}

function buildFacts({ time, role, stack, size }) {
  return el(
    'dl',
    { class: 'facts' },
    fact('projects.time', time),
    fact('projects.role', pick(role)),
    fact('projects.stack', stack),
    size ? fact('projects.size', pick(size)) : null,
  );
}

function fact(labelKey, value) {
  return el('div', {}, el('dt', {}, t(labelKey)), el('dd', {}, value));
}

function buildLinks(links) {
  return el(
    'p',
    { class: 'project__links' },
    ...links.map((link) => el('a', { href: link.url }, pick(link.label))),
  );
}

function buildImage({ name, width, height, alt }, sizes) {
  const widths = width > SMALL_IMAGE ? [SMALL_IMAGE, width] : [width];

  return picture({
    folder: 'projects',
    className: 'project__image',
    name,
    widths,
    width,
    height,
    alt: pick(alt),
    sizes,
  });
}

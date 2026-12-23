import { mainProject } from '../data/projects.js';
import { el, picture } from '../services/dom.service.js';
import { onLanguageChange, pick, t } from '../services/i18n.service.js';

const DESKTOP = { widths: [900, 1800], width: 1800, height: 1066 };
const PHONE = { widths: [390], width: 390, height: 800 };

/** The main project, told screen by screen */
export function mountCaseStudy(container) {
  onLanguageChange(() => {
    const [cover, ...screens] = mainProject.screens;

    container.replaceChildren(
      buildTop(mainProject),
      el(
        'div',
        { class: 'container' },
        buildCover(cover),
        ...screens.map(buildRow),
        buildPhones(mainProject),
        buildPoints(mainProject.points),
        buildEnd(mainProject),
      ),
    );
  });
}

function buildTop(project) {
  return el(
    'div',
    { class: 'case__top' },
    el(
      'div',
      { class: 'container case__head' },
      el('h2', {}, pick(project.title)),
      el('div', {}, el('p', {}, pick(project.text)), el('p', { class: 'case__meta' }, pick(project.meta))),
    ),
  );
}

function buildCover(screen) {
  return el(
    'div',
    { class: 'case__cover' },
    buildScreen(screen, '(min-width: 1300px) 1216px, 92vw'),
    el('div', { class: 'case__caption' }, el('h3', {}, pick(screen.title)), el('p', {}, pick(screen.text))),
  );
}

function buildRow(screen) {
  return el(
    'article',
    { class: 'case__row' },
    buildScreen(screen, '(min-width: 900px) 58vw, 92vw'),
    el('div', {}, el('h3', {}, pick(screen.title)), el('p', {}, pick(screen.text))),
  );
}

function buildScreen(screen, sizes) {
  return picture({
    ...DESKTOP,
    folder: 'projects',
    name: screen.name,
    className: 'case__screen',
    alt: pick(screen.title),
    sizes,
  });
}

function buildPhones({ phone, screens }) {
  return el(
    'div',
    { class: 'case__phones' },
    el('div', { class: 'case__phones-text' }, el('h3', {}, pick(phone.title)), el('p', {}, pick(phone.text))),
    el(
      'div',
      { class: 'case__phone-row' },
      ...screens.map((screen) =>
        picture({ ...PHONE, folder: 'projects', name: `${screen.name}-phone`, alt: pick(screen.title) }),
      ),
    ),
  );
}

function buildPoints(points) {
  return el(
    'div',
    { class: 'case__points' },
    ...points.map((point) => el('div', {}, el('h3', {}, pick(point.title)), el('p', {}, pick(point.text)))),
  );
}

function buildEnd({ stack, links }) {
  return el(
    'div',
    { class: 'case__end' },
    el('p', {}, el('span', {}, `${t('projects.stack')} `), `${stack}. `, el('span', {}, t('projects.note'))),
    el(
      'div',
      { class: 'case__links' },
      ...links.map((link) => el('a', { class: 'button', href: link.url }, pick(link.label))),
    ),
  );
}

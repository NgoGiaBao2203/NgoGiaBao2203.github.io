import { el, picture } from '../services/dom.service.js';
import { pick, t } from '../services/i18n.service.js';

const DESKTOP = { widths: [900, 1800], width: 1800, height: 1066 };
const PHONE = { widths: [390], width: 390, height: 800 };

/** Product screens, on a computer and on a phone, with one button per screen */
export function buildScreenSwitcher(screens, selectedIndex, onSelect) {
  const stage = el('div', { class: 'screens__stage' });
  const caption = el('p', { class: 'screens__caption', role: 'status' });
  const buttons = screens.map((screen, index) => {
    const button = el('button', { type: 'button' }, pick(screen.label));
    button.addEventListener('click', () => {
      onSelect(index);
      show(index);
    });
    return button;
  });

  function show(index) {
    const screen = screens[index];
    const label = pick(screen.label);

    buttons.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });
    stage.replaceChildren(
      picture({
        ...DESKTOP,
        folder: 'projects',
        name: screen.name,
        className: 'screens__desktop',
        alt: label,
        sizes: '(min-width: 1200px) 1000px, 90vw',
      }),
      picture({ ...PHONE, folder: 'projects', name: `${screen.name}-phone`, className: 'screens__phone', alt: '' }),
    );
    caption.textContent = pick(screen.text);
  }

  show(selectedIndex);

  return el(
    'div',
    { class: 'screens' },
    el('div', { class: 'screens__tabs', role: 'group', 'aria-label': t('projects.screens') }, ...buttons),
    stage,
    caption,
    el('p', { class: 'screens__note' }, t('projects.note')),
  );
}

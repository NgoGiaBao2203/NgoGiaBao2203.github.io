import { photos } from '../data/media.js';
import { el, picture } from '../services/dom.service.js';
import { onLanguageChange, t } from '../services/i18n.service.js';

/** Photo grid, plus a full-screen viewer with previous and next */
export function mountGallery(grid, viewer) {
  let index = 0;

  function show(nextIndex) {
    index = (nextIndex + photos.length) % photos.length;
    renderViewer();
  }

  function open(photoIndex) {
    show(photoIndex);
    viewer.showModal();
  }

  function renderViewer() {
    const photo = photos[index];

    // Keep the focused button focused after the content is replaced
    const focused = document.activeElement?.dataset?.viewerAction;
    viewer.replaceChildren(
      el('img', { src: `assets/img/photos/${photo.name}-${photo.large}.webp`, alt: t(photo.altKey) }),
      el(
        'div',
        { class: 'viewer__bar' },
        el('p', { class: 'viewer__caption' }, `${index + 1} / ${photos.length}`),
        viewerButton('previous', () => show(index - 1)),
        viewerButton('next', () => show(index + 1)),
        viewerButton('close', () => viewer.close()),
      ),
    );
    viewer.querySelector(`[data-viewer-action="${focused}"]`)?.focus();
  }

  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      show(index - 1);
    }
    if (event.key === 'ArrowRight') {
      show(index + 1);
    }
  });

  onLanguageChange(() => {
    grid.replaceChildren(...photos.map((photo, photoIndex) => buildItem(photo, () => open(photoIndex))));
  });
}

function buildItem(photo, onOpen) {
  const button = el(
    'button',
    { type: 'button' },
    picture({
      folder: 'photos',
      name: photo.name,
      widths: [640, 1280],
      width: photo.width,
      height: photo.height,
      alt: t(photo.altKey),
      sizes: photo.layout === 'half' || photo.layout === 'tall' ? '(min-width: 700px) 33vw, 92vw' : '92vw',
    }),
  );
  button.addEventListener('click', onOpen);

  return el('li', { class: `gallery__item--${photo.layout}` }, button);
}

function viewerButton(action, onClick) {
  const button = el('button', { type: 'button', 'data-viewer-action': action }, t(`media.${action}`));
  button.addEventListener('click', onClick);
  return button;
}

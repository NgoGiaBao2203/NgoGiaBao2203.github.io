import { mountGallery } from '../components/gallery.component.js';
import { mountLanguageSwitch } from '../components/language-switch.component.js';
import { mountMediaInfo } from '../components/media-info.component.js';
import { initLanguage } from '../services/i18n.service.js';

initLanguage();
mountLanguageSwitch();
mountGallery(document.querySelector('[data-gallery]'), document.querySelector('[data-viewer]'));
mountMediaInfo({
  skills: document.querySelector('[data-media-skills]'),
  experience: document.querySelector('[data-experience]'),
});

import { mountLanguageSwitch } from '../components/language-switch.component.js';
import { mountProjects } from '../components/projects.component.js';
import { mountSkills } from '../components/skills.component.js';
import { initLanguage } from '../services/i18n.service.js';

initLanguage();
mountLanguageSwitch();
mountSkills(document.querySelector('[data-skills]'));
mountProjects(document.querySelector('[data-projects]'));

// Sections are filled by script, so jump again to the section named in the address
if (location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

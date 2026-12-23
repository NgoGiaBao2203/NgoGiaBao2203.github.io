import { mountExperience } from '../components/experience.component.js';
import { mountInvoiceDemo } from '../components/invoice-demo.component.js';
import { mountLanguageSwitch } from '../components/language-switch.component.js';
import { mountProjects } from '../components/projects.component.js';
import { mountSkills } from '../components/skills.component.js';
import { initLanguage } from '../services/i18n.service.js';

initLanguage();
mountLanguageSwitch();
mountInvoiceDemo({
  receipt: document.querySelector('[data-receipt]'),
  form: document.querySelector('[data-request-form]'),
  trace: document.querySelector('[data-trace]'),
  response: document.querySelector('[data-response]'),
});
mountExperience(document.querySelector('[data-experience]'));
mountProjects(document.querySelector('[data-projects]'));
mountSkills(document.querySelector('[data-skills]'));

// Sections are filled by script, so jump again to the section named in the address
if (location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

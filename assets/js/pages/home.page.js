import { mountCaseStudy } from '../components/case-study.component.js';
import { mountLanguageSwitch } from '../components/language-switch.component.js';
import { mountProjectList } from '../components/project-list.component.js';
import { mountSkills } from '../components/skills.component.js';
import { initLanguage } from '../services/i18n.service.js';

initLanguage();
mountLanguageSwitch();
mountSkills(document.querySelector('[data-skills]'));
mountCaseStudy(document.querySelector('[data-case-study]'));
mountProjectList(document.querySelector('[data-project-list]'));

// Sections are filled by script, so jump again to the section named in the address
if (location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

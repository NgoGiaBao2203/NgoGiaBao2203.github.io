import { el } from '../services/dom.service.js';
import { onLanguageChange, t } from '../services/i18n.service.js';
import {
  ACTOR,
  cancelInvoice,
  createInvoice,
  getTotal,
  payInvoice,
  printInvoice,
} from '../services/invoice.service.js';

const ACTIONS = {
  pay: payInvoice,
  cancel: cancelInvoice,
  print: printInvoice,
  create: createInvoice,
};

const money = new Intl.NumberFormat('vi-VN');

/** Receipt, controls and request trace of the hero */
export function mountInvoiceDemo({ receipt, form, trace, response }) {
  let actor = ACTOR.CREATOR;
  let result = createInvoice();

  function run(action) {
    const previousInvoice = result.invoice;
    result = ACTIONS[action](previousInvoice, actor);

    // A rejected request leaves the invoice as it was, so the stamp must not play again
    if (result.invoice !== previousInvoice) {
      renderReceipt();
    }
    renderResult();
    replay();
  }

  function renderReceipt() {
    receipt.replaceChildren(buildReceipt(result.invoice));
  }

  function renderResult() {
    trace.replaceChildren(...result.steps.map(buildStep));
    response.dataset.ok = String(result.response.ok);
    response.replaceChildren(
      el('span', {}, result.response.request),
      el('span', { class: 'response__status' }, result.response.status),
      el('span', {}, result.response.message),
    );
  }

  // Restart the CSS animation so the steps light up in order
  function replay() {
    trace.classList.remove('is-playing');
    void trace.offsetWidth;
    trace.classList.add('is-playing');
  }

  function renderForm() {
    form.replaceChildren(
      buildActorField(actor, (value) => {
        actor = value;
      }),
      el('div', { class: 'request__actions' }, ...Object.keys(ACTIONS).map((action) => buildAction(action, run))),
    );
  }

  onLanguageChange(() => {
    renderReceipt();
    renderForm();
    renderResult();
  });
}

function buildReceipt(invoice) {
  const tableKey = invoice.tableOccupied ? 'receipt.table.occupied' : 'receipt.table.available';

  return el(
    'div',
    { class: 'receipt' },
    el('p', { class: 'receipt__shop' }, 'Hoa Yên Coffee'),
    el('p', { class: 'receipt__sample' }, t('receipt.sample')),
    el(
      'dl',
      { class: 'receipt__rows' },
      row(t('receipt.code'), invoice.code),
      row(t('receipt.staff'), 'An'),
      row(t('receipt.table'), t(tableKey)),
    ),
    el(
      'dl',
      { class: 'receipt__rows' },
      ...invoice.items.map((item) =>
        row(`${item.quantity} ${item.name}`, money.format(item.quantity * item.unitPrice)),
      ),
    ),
    el(
      'dl',
      { class: 'receipt__rows receipt__total' },
      row(t('receipt.total'), `${money.format(getTotal(invoice))} đ`),
    ),
    el(
      'p',
      { class: 'receipt__stamp', 'data-status': invoice.status },
      el('span', {}, t(`receipt.status.${invoice.status}`)),
    ),
  );
}

function row(label, value) {
  return el('div', {}, el('dt', {}, label), el('dd', {}, value));
}

function buildStep(step, index) {
  return el(
    'li',
    { class: 'trace__step', 'data-state': step.state, style: `--step: ${index}` },
    el('p', { class: 'trace__name' }, step.name),
    el('p', { class: 'trace__text' }, t(step.textKey)),
  );
}

function buildActorField(selected, onChange) {
  const select = el(
    'select',
    { id: 'request-actor' },
    ...Object.values(ACTOR).map((actor) => el('option', { value: actor }, t(`request.actor.${actor}`))),
  );
  select.value = selected;
  select.addEventListener('change', () => onChange(select.value));

  return el(
    'div',
    { class: 'request__actor' },
    el('label', { for: 'request-actor' }, t('request.actor')),
    select,
  );
}

function buildAction(action, run) {
  const button = el('button', { type: 'button', 'data-action': action }, t(`request.action.${action}`));
  button.addEventListener('click', () => run(action));
  return button;
}

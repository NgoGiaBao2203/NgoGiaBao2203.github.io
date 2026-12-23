/**
 * Invoice rules of the coffee shop backend, reduced to what the demo needs.
 * Source: InvoiceValidator, InvoiceStatusChanger and PrintInvoiceServiceImpl in coffee-shop-be.
 * No DOM here: every function takes an invoice and returns { invoice, steps, response }.
 */
export const STATUS = { UNPAID: 'unpaid', PAID: 'paid', CANCELLED: 'cancelled' };
export const ACTOR = { CREATOR: 'creator', COLLEAGUE: 'colleague', MANAGER: 'manager' };

const STEP = { PASSED: 'passed', REJECTED: 'rejected', SKIPPED: 'skipped' };

const ERROR = {
  NOT_CREATOR: 'You do not have permission to change this invoice',
  NOT_UNPAID: 'Cannot change an invoice that is already completed or cancelled',
  NOT_PAID: 'Only paid invoices can be printed',
};

const NEW_INVOICE = {
  code: 'INV-20261220-1A2B3C4D',
  items: [
    { name: 'Cà phê sữa đá', quantity: 2, unitPrice: 25000 },
    { name: 'Bạc xỉu', quantity: 1, unitPrice: 29000 },
  ],
  status: STATUS.UNPAID,
  tableOccupied: true,
};

export function getTotal(invoice) {
  return invoice.items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
}

export function createInvoice() {
  return {
    invoice: { ...NEW_INVOICE },
    steps: [
      passed('CreateInvoiceController', 'trace.role'),
      passed('CreateInvoiceServiceImpl', 'trace.create.service'),
      passed('InvoiceValidator', 'trace.create.validator'),
      passed('CreateInvoiceMapper', 'trace.create.mapper'),
    ],
    response: success('POST /api/invoice/create', 'Invoice created successfully'),
  };
}

export function payInvoice(invoice, actor) {
  return changeStatus(invoice, actor, {
    className: 'PayInvoice',
    serviceKey: 'trace.pay.service',
    request: 'PUT /api/invoice/pay',
    message: 'Invoice paid successfully',
    status: STATUS.PAID,
  });
}

export function cancelInvoice(invoice, actor) {
  return changeStatus(invoice, actor, {
    className: 'CancelInvoice',
    serviceKey: 'trace.cancel.service',
    request: 'PUT /api/invoice/cancel',
    message: 'Invoice cancelled successfully',
    status: STATUS.CANCELLED,
  });
}

/** Any staff of the branch may print, so the actor does not matter here */
export function printInvoice(invoice) {
  const request = 'POST /api/invoices/print';
  const firstSteps = [
    passed('PrintInvoiceController', 'trace.role'),
    passed('PrintInvoiceMapper', 'trace.print.mapper'),
  ];

  if (invoice.status !== STATUS.PAID) {
    return {
      invoice,
      steps: [
        ...firstSteps,
        rejected('PrintInvoiceServiceImpl', 'trace.print.service.unpaid'),
        skipped('InvoiceReceiptPdfWriter'),
      ],
      response: failure(request, ERROR.NOT_PAID),
    };
  }

  return {
    invoice,
    steps: [
      ...firstSteps,
      passed('PrintInvoiceServiceImpl', 'trace.print.service'),
      passed('InvoiceReceiptPdfWriter', 'trace.print.writer'),
    ],
    response: { ok: true, status: '200', request, message: `hoa-don_${invoice.code}.pdf` },
  };
}

function changeStatus(invoice, actor, target) {
  const firstSteps = [
    passed(`${target.className}Controller`, 'trace.role'),
    passed(`${target.className}ServiceImpl`, target.serviceKey),
  ];
  const violation = findViolation(invoice, actor);

  if (violation) {
    return {
      invoice,
      steps: [
        ...firstSteps,
        rejected('InvoiceValidator', violation.textKey),
        skipped('UpdateInvoiceStatusMapper'),
      ],
      response: failure(target.request, violation.message),
    };
  }

  return {
    invoice: { ...invoice, status: target.status, tableOccupied: false },
    steps: [
      ...firstSteps,
      passed('InvoiceValidator', 'trace.status.validator'),
      passed('UpdateInvoiceStatusMapper', 'trace.status.mapper'),
    ],
    response: success(target.request, target.message),
  };
}

/** Same order as InvoiceValidator.validateOwnerAndUnpaid: creator first, then status */
function findViolation(invoice, actor) {
  if (actor === ACTOR.COLLEAGUE) {
    return { textKey: 'trace.status.validator.owner', message: ERROR.NOT_CREATOR };
  }
  if (invoice.status !== STATUS.UNPAID) {
    return { textKey: 'trace.status.validator.final', message: ERROR.NOT_UNPAID };
  }
  return null;
}

function passed(name, textKey) {
  return { name, textKey, state: STEP.PASSED };
}

function rejected(name, textKey) {
  return { name, textKey, state: STEP.REJECTED };
}

function skipped(name) {
  return { name, textKey: 'trace.skipped', state: STEP.SKIPPED };
}

function success(request, message) {
  return { ok: true, status: '200 S0001', request, message };
}

function failure(request, message) {
  return { ok: false, status: '400 ER008', request, message };
}

'use strict';

const MIN_ROWS = 2;
const MAX_ROWS = 10;
const MIN_COLS = 2;
const MAX_COLS = 10;

const container = document.querySelector('.container');
const appendRowBtn = container.querySelector('.append-row');
const removeRowBtn = container.querySelector('.remove-row');
const appendColBtn = container.querySelector('.append-column');
const removeColBtn = container.querySelector('.remove-column');
const table = container.querySelector('.field');
const body = table.tBodies[0] || table;

function updateButtons() {
  const rowsCount = table.rows.length;
  const colsCount = table.rows[0].cells.length;

  appendRowBtn.disabled = rowsCount >= MAX_ROWS;
  removeRowBtn.disabled = rowsCount <= MIN_ROWS;
  appendColBtn.disabled = colsCount >= MAX_COLS;
  removeColBtn.disabled = colsCount <= MIN_COLS;
}

function addRow() {
  if (table.rows.length >= MAX_ROWS) {
    return;
  }

  body.append(body.rows[0].cloneNode(true));
}

function deleteRow() {
  if (table.rows.length <= MIN_ROWS) {
    return;
  }

  body.rows[body.rows.length - 1].remove();
}

function addColumn() {
  if (table.rows[0].cells.length >= MAX_COLS) {
    return;
  }

  for (const row of body.rows) {
    row.append(row.cells[0].cloneNode(true));
  }
}

function deleteColumn() {
  if (table.rows[0].cells.length <= MIN_COLS) {
    return;
  }

  for (const row of body.rows) {
    row.cells[row.cells.length - 1].remove();
  }
}

container.addEventListener('click', (e) => {
  const target = e.target.closest('button');

  switch (target) {
    case appendRowBtn:
      addRow();
      break;

    case removeRowBtn:
      deleteRow();
      break;

    case appendColBtn:
      addColumn();
      break;

    case removeColBtn:
      deleteColumn();
      break;

    default:
      return;
  }

  updateButtons();
});

updateButtons();

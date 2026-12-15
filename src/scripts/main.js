'use strict';

const MIN_SIZE = 2;
const MAX_SIZE = 10;

const table = document.querySelector('.field');
const appendRowBtn = document.querySelector('.append-row');
const removeRowBtn = document.querySelector('.remove-row');
const appendColBtn = document.querySelector('.append-column');
const removeColBtn = document.querySelector('.remove-column');

function getRowsCount() {
  return table.rows.length;
}

function getColsCount() {
  const firstRow = table.rows[0];

  return firstRow ? firstRow.cells.length : 0;
}

function updateButtonsState() {
  const rowsCount = getRowsCount();
  const colsCount = getColsCount();

  appendRowBtn.disabled = rowsCount >= MAX_SIZE;
  removeRowBtn.disabled = rowsCount <= MIN_SIZE;
  appendColBtn.disabled = colsCount >= MAX_SIZE;
  removeColBtn.disabled = colsCount <= MIN_SIZE;
}

function appendRow() {
  if (getRowsCount() >= MAX_SIZE) {
    return;
  }

  const colsCount = getColsCount();
  const newRow = document.createElement('tr');

  for (let i = 0; i < colsCount; i++) {
    const cell = document.createElement('td');

    newRow.appendChild(cell);
  }

  const targetContainer = table.tBodies[0] || table;

  targetContainer.appendChild(newRow);
  updateButtonsState();
}

function removeRow() {
  if (getRowsCount() <= MIN_SIZE) {
    return;
  }

  const lastRow = table.rows[table.rows.length - 1];

  if (lastRow) {
    lastRow.remove();
  }

  updateButtonsState();
}

function appendColumn() {
  if (getColsCount() >= MAX_SIZE) {
    return;
  }

  for (const row of table.rows) {
    const cell = document.createElement('td');

    row.appendChild(cell);
  }

  updateButtonsState();
}

function removeColumn() {
  if (getColsCount() <= MIN_SIZE) {
    return;
  }

  for (const row of table.rows) {
    const lastCell = row.cells[row.cells.length - 1];

    if (lastCell) {
      lastCell.remove();
    }
  }

  updateButtonsState();
}

appendRowBtn.addEventListener('click', appendRow);
removeRowBtn.addEventListener('click', removeRow);
appendColBtn.addEventListener('click', appendColumn);
removeColBtn.addEventListener('click', removeColumn);

updateButtonsState();

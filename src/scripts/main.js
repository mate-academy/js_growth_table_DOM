'use strict';

// write code here
const tbody = document.querySelector('.field tbody');

const MIN_LENGTH = 2;
const MAX_LENGTH = 10;

const rowLength = () => tbody.rows.length;
const columnLength = () => tbody.firstElementChild.cells.length;

const updateRowLengthButtons = () => {
  appendRow.disabled = rowLength() >= MAX_LENGTH;
  removeRow.disabled = rowLength() <= MIN_LENGTH;
};

const updateColumnLengthButtons = () => {
  appendColumn.disabled = columnLength() >= MAX_LENGTH;
  removeColumn.disabled = columnLength() <= MIN_LENGTH;
};

const appendRow = document.querySelector('.append-row');

appendRow.addEventListener('click', (e) => {
  if (rowLength() >= MAX_LENGTH) {
    return;
  }
  tbody.append(tbody.lastElementChild.cloneNode(true));
  updateRowLengthButtons();
});

const removeRow = document.querySelector('.remove-row');

removeRow.addEventListener('click', () => {
  if (rowLength() <= MIN_LENGTH) {
    return;
  }
  tbody.lastElementChild.remove();
  updateRowLengthButtons();
});

const appendColumn = document.querySelector('.append-column');

appendColumn.addEventListener('click', () => {
  if (columnLength() >= MAX_LENGTH) {
    return;
  }

  for (const row of tbody.rows) {
    row.append(document.createElement('td'));
  }
  updateColumnLengthButtons();
});

const removeColumn = document.querySelector('.remove-column');

removeColumn.addEventListener('click', () => {
  if (columnLength() <= MIN_LENGTH) {
    return;
  }

  for (const row of tbody.rows) {
    row.lastElementChild.remove();
  }
  updateColumnLengthButtons();
});

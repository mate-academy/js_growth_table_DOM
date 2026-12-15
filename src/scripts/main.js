'use strict';

const addRow = document.querySelector('.append-row');
const removeRow = document.querySelector('.remove-row');
const addColumn = document.querySelector('.append-column');
const removeColumn = document.querySelector('.remove-column');
const bodyTable = document.querySelector('tbody');
const rows = bodyTable.rows;

addRow.addEventListener('click', () => {
  if (rows.length >= 10) {
    return;
  }
  bodyTable.append(bodyTable.lastElementChild.cloneNode(true));
  addRow.disabled = rows.length >= 10;
  removeRow.disabled = rows.length <= 2;
});

removeRow.addEventListener('click', () => {
  if (rows.length <= 2) {
    return;
  }
  bodyTable.lastElementChild.remove();
  addRow.disabled = rows.length >= 10;
  removeRow.disabled = rows.length <= 2;
});

addColumn.addEventListener('click', () => {
  [...rows].forEach((row) => {
    if (row.cells.length >= 10) {
      return;
    }
    row.append(row.lastElementChild.cloneNode(true));
    addColumn.disabled = row.cells.length >= 10;
    removeColumn.disabled = row.cells.length <= 2;
  });
});

removeColumn.addEventListener('click', () => {
  [...rows].forEach((row) => {
    if (row.cells.length <= 2) {
      return;
    }
    row.lastElementChild.remove();
    addColumn.disabled = row.cells.length >= 10;
    removeColumn.disabled = row.cells.length <= 2;
  });
});

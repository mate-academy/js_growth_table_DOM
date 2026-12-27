'use strict';

const table = document.querySelector('.field');
const appendRowBtn = document.querySelector('.append-row');
const removeRowBtn = document.querySelector('.remove-row');
const appendColumnBtn = document.querySelector('.append-column');
const removeColumnBtn = document.querySelector('.remove-column');

const MIN_SIZE = 2;
const MAX_SIZE = 10;

function updateButtons() {
  const rowCount = table.rows.length;
  const colCount = table.rows[0].cells.length;

  appendRowBtn.disabled = rowCount >= MAX_SIZE;
  removeRowBtn.disabled = rowCount <= MIN_SIZE;

  appendColumnBtn.disabled = colCount >= MAX_SIZE;
  removeColumnBtn.disabled = colCount <= MIN_SIZE;
}

appendRowBtn.addEventListener('click', () => {
  if (table.rows.length < MAX_SIZE) {
    const newRow = table.rows[0].cloneNode(true);

    table.tBodies[0].append(newRow);
    updateButtons();
  }
});

removeRowBtn.addEventListener('click', () => {
  if (table.rows.length > MIN_SIZE) {
    table.deleteRow(-1);
    updateButtons();
  }
});

appendColumnBtn.addEventListener('click', () => {
  if (table.rows[0].cells.length < MAX_SIZE) {
    for (const row of table.rows) {
      row.insertCell(-1);
    }
    updateButtons();
  }
});

removeColumnBtn.addEventListener('click', () => {
  if (table.rows[0].cells.length > MIN_SIZE) {
    for (const row of table.rows) {
      row.deleteCell(-1);
    }
    updateButtons();
  }
});

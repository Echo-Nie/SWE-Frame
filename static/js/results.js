const table = document.querySelector('#model-results');
const body = table.tBodies[0];
const headers = Array.from(table.tHead.rows[0].cells);

for (const header of headers.slice(2)) {
  const sort = document.createElement('button');
  sort.type = 'button';
  sort.textContent = header.textContent;
  sort.title = 'Sort by ' + sort.textContent;
  header.replaceChildren(sort);
  sort.addEventListener('click', () => {
    const ascending = header.getAttribute('aria-sort') === 'descending';
    for (const cell of headers) cell.removeAttribute('aria-sort');
    header.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
    const number = row => Number(row.cells[header.cellIndex].textContent.replace(/[$,%]/g, ''));
    const rows = Array.from(body.rows);
    rows.sort((a, b) => (ascending ? 1 : -1) * (number(a) - number(b)));
    body.append(...rows);
  });
}

const copy = document.querySelector('.copy');
const entry = document.getElementById('bibtex');
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(entry.textContent);
    copy.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(entry);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = 'Selected for copying';
  }
  setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2200);
});

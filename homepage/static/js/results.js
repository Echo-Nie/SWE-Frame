const table = document.getElementById('model-results');
const tbody = table.querySelector('tbody');
const metrics = document.querySelector('.metrics-toggle');

function setMetricsExpanded(expanded) {
  table.classList.toggle('compact', !expanded);
  metrics.setAttribute('aria-expanded', String(expanded));
  metrics.textContent = expanded ? 'Show fewer metrics' : 'Show all metrics';
}

setMetricsExpanded(false);
metrics.hidden = false;
metrics.addEventListener('click', () => setMetricsExpanded(table.classList.contains('compact')));

const headers = [...table.querySelectorAll('thead th')];
headers.forEach((th, colIndex) => {
  if (!th.dataset.sort) return;
  th.tabIndex = 0;
  const triggerSort = () => {
    const currentDir = th.getAttribute('aria-sort');
    const nextDir = currentDir === 'descending' ? 'ascending' : 'descending';
    headers.forEach(h => {
      if (h !== th && h.dataset.sort) h.removeAttribute('aria-sort');
    });
    th.setAttribute('aria-sort', nextDir);

    const rows = [...tbody.querySelectorAll('tr')];
    rows.sort((a, b) => {
      const aVal = Number(a.children[colIndex].dataset.value ?? 0);
      const bVal = Number(b.children[colIndex].dataset.value ?? 0);
      return nextDir === 'descending' ? bVal - aVal : aVal - bVal;
    });
    rows.forEach(row => tbody.append(row));
  };
  th.addEventListener('click', triggerSort);
  th.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSort();
    }
  });
});

const viewer = document.querySelector('.figure-viewer');
const fullImage = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('.viewer-caption');

for (const link of document.querySelectorAll('.benchmark-figures a')) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const img = link.querySelector('img');
    fullImage.alt = img.alt;
    fullImage.src = link.href;
    viewerCaption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    viewer.showModal();
  });
}
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

const copyButton = document.querySelector('.copy-citation');
const citation = document.getElementById('bibtex');
const feedback = document.querySelector('.copy-status');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    feedback.textContent = 'Copied!';
    setTimeout(() => {
      if (feedback.textContent === 'Copied!') feedback.textContent = '';
    }, 2200);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'BibTeX selected. Use your copy shortcut.';
  }
});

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

const gallery = document.getElementById('additional-results');
const toolbar = gallery.querySelector('.analysis-toolbar');
const tablist = toolbar.querySelector('.analysis-tabs');
const scroller = toolbar.querySelector('.tab-scroll');
const playbackButton = toolbar.querySelector('.playback-toggle');
const stage = gallery.querySelector('.analysis-panels');
const panels = [...stage.children];
const viewer = document.querySelector('.figure-viewer');
const fullImage = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('.viewer-caption');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const dwellTime = 7000;
const clock = toolbar.querySelector('.tab-progress').animate(
  [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
  { duration: dwellTime, easing: 'linear', fill: 'both' }
);
clock.pause();
let current = 0;
let motion = null;
let visible = false;
let hovering = matchMedia('(hover: hover)').matches && gallery.matches(':hover');
let autoplayOverride;
let imageLink;

const tabs = panels.map((panel, index) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = panel.id + '-tab';
  tab.textContent = panel.dataset.tab;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  tab.addEventListener('click', () => selectPanel(index));
  tablist.append(tab);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  return tab;
});

function autoplayEnabled() {
  return autoplayOverride ?? !reducedMotion.matches;
}

function updatePlayback() {
  const reading = gallery.querySelector('[role="tab"]:focus-visible, [role="tabpanel"] :focus-visible');
  if (!autoplayEnabled() || !visible || hovering || reading || document.hidden || viewer.open || motion) {
    clock.pause();
  } else if (clock.currentTime >= dwellTime) {
    selectPanel((current + 1) % tabs.length);
  } else if (clock.playState !== 'running') {
    clock.play();
  }
}

function updatePlaybackButton() {
  const enabled = autoplayEnabled();
  const label = enabled ? 'Pause automatic playback' : 'Resume automatic playback';
  playbackButton.textContent = enabled ? '⏸︎' : '▶︎';
  playbackButton.setAttribute('aria-label', label);
  playbackButton.title = label;
  updatePlayback();
}

function alignHighlight() {
  const tab = tabs[current];
  tablist.style.setProperty('--tab-left', tab.offsetLeft + 'px');
  tablist.style.setProperty('--tab-width', tab.offsetWidth + 'px');
  const left = tab.offsetLeft - 3;
  const right = tab.offsetLeft + tab.offsetWidth + 3;
  const behavior = reducedMotion.matches ? 'instant' : 'smooth';
  if (left < scroller.scrollLeft) scroller.scrollTo({ left, behavior });
  else if (right > scroller.scrollLeft + scroller.clientWidth) {
    scroller.scrollTo({ left: right - scroller.clientWidth, behavior });
  }
}

function displayPanel(index) {
  const from = index === current ? null : stage.getBoundingClientRect().height;
  current = index;
  panels.forEach((panel, i) => {
    panel.hidden = i !== index;
    panel.inert = i !== index;
    tabs[i].tabIndex = i === index ? 0 : -1;
    tabs[i].setAttribute('aria-selected', String(i === index));
  });
  alignHighlight();
  const to = panels[index].offsetHeight;
  if (from === null || reducedMotion.matches || Math.abs(to - from) < 1) {
    stage.style.height = '';
  } else {
    stage.style.height = from + 'px';
    stage.getBoundingClientRect();
    stage.style.height = to + 'px';
  }
}

function animatePanel(frames, duration, easing, finished) {
  if (reducedMotion.matches) {
    finished();
    return;
  }
  const animation = panels[current].animate(frames, { duration, easing, fill: 'both' });
  motion = animation;
  animation.onfinish = () => {
    if (motion !== animation) return;
    animation.cancel();
    motion = null;
    finished();
  };
}

function selectPanel(index) {
  clock.pause();
  clock.currentTime = 0;
  const panel = panels[current];
  const css = getComputedStyle(panel);
  const start = { opacity: css.opacity, transform: css.transform };
  motion?.cancel();
  motion = null;

  function enter(firstFrame) {
    panels[current].inert = false;
    animatePanel([firstFrame, { opacity: 1, transform: 'translateY(0)' }],
      320, 'cubic-bezier(.16, 1, .3, 1)', updatePlayback);
  }

  if (reducedMotion.matches) {
    displayPanel(index);
    updatePlayback();
  } else if (index === current) {
    if (Number(start.opacity) < 1) enter(start);
    else {
      panel.inert = false;
      updatePlayback();
    }
  } else {
    panel.inert = true;
    animatePanel([start, { opacity: 0, transform: 'translateY(-4px)' }],
      180, 'cubic-bezier(.4, 0, 1, 1)', () => {
        displayPanel(index);
        enter({ opacity: 0, transform: 'translateY(6px)' });
      });
  }
}

tablist.addEventListener('keydown', (event) => {
  const i = tabs.indexOf(event.target);
  const target = {
    ArrowLeft: (i + tabs.length - 1) % tabs.length,
    ArrowRight: (i + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1
  }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  tabs[target].focus({ preventScroll: true });
  selectPanel(target);
});

toolbar.hidden = false;
displayPanel(0);
updatePlaybackButton();
clock.onfinish = updatePlayback;
playbackButton.addEventListener('click', () => {
  autoplayOverride = !autoplayEnabled();
  updatePlaybackButton();
});
new IntersectionObserver(entries => {
  visible = entries[entries.length - 1].intersectionRatio >= .3;
  updatePlayback();
}, { threshold: [0, .3] }).observe(gallery);

for (const type of ['pointerenter', 'pointerleave']) {
  gallery.addEventListener(type, event => {
    if (event.pointerType === 'touch') return;
    hovering = type === 'pointerenter';
    updatePlayback();
  });
}
gallery.addEventListener('focusin', updatePlayback);
gallery.addEventListener('focusout', () => queueMicrotask(updatePlayback));
document.addEventListener('visibilitychange', updatePlayback);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    motion?.finish();
    stage.style.height = '';
  }
  updatePlaybackButton();
});

stage.addEventListener('transitionend', event => {
  if (event.target === stage && event.propertyName === 'height' &&
      Math.abs(stage.clientHeight - panels[current].offsetHeight) < 2) stage.style.height = '';
});
const sizes = new ResizeObserver(() => {
  alignHighlight();
  if (stage.style.height) {
    const height = panels[current].offsetHeight;
    stage.style.height = Math.abs(stage.clientHeight - height) < 1 ? '' : height + 'px';
  }
});
sizes.observe(scroller);
panels.forEach(panel => sizes.observe(panel));

for (const link of document.querySelectorAll('.benchmark-figures a, .result-plots a')) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    imageLink = link;
    const img = link.querySelector('img');
    const figCaption = link.closest('figure')?.querySelector('figcaption');
    fullImage.alt = img.alt;
    fullImage.src = link.href;
    viewerCaption.innerHTML = figCaption ? figCaption.innerHTML : '';
    viewer.showModal();
    updatePlayback();
  });
}
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  imageLink?.focus({ preventScroll: true });
  updatePlayback();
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

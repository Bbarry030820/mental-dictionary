const state = {
  concepts: [],
  domains: [],
  query: '',
  activeDomain: 'all',
  conceptMap: new Map(),
};

const elements = {
  form: document.getElementById('search-form'),
  input: document.getElementById('concept-search'),
  clearBtn: document.getElementById('clear-search'),
  resetHome: document.getElementById('reset-home'),
  domainFilters: document.getElementById('domain-filters'),
  errorBanner: document.getElementById('error-banner'),
  statusText: document.getElementById('search-status'),
  srAnnouncer: document.getElementById('sr-announcer'),
  quickPicks: document.getElementById('quick-picks'),
  conceptChips: document.getElementById('concept-chips'),
  resultsList: document.getElementById('results-list'),
  footerMeta: document.getElementById('footer-meta'),
};

let announceTimer = null;

function announce(message) {
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    elements.srAnnouncer.textContent = '';
    requestAnimationFrame(() => {
      elements.srAnnouncer.textContent = message;
    });
  }, 350);
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function compact(text) {
  return normalize(text).replace(/\s+/g, '');
}

function formatDomainFromPath(path) {
  const parts = path.split('/').filter(Boolean);
  const raw = parts.length > 1 ? parts[0] : parts[0].replace(/\.md$/i, '');
  if (raw.length <= 3) return raw.toUpperCase();
  return raw
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function parseDomainsFromReadme(markdown) {
  const files = [];
  const seen = new Set();
  const lines = markdown.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) continue;

    const cells = trimmed
      .split('|')
      .map((cell) => cell.trim())
      .filter(Boolean);

    if (cells.length < 2) continue;
    const linkMatch = cells[1].match(/\[([^\]]+)\]\(([^)]+\.md)\)/i);
    if (!linkMatch) continue;

    const path = linkMatch[2].replace(/^\.\//, '');
    if (seen.has(path)) continue;
    seen.add(path);

    const domain = cells[0].replace(/\*\*/g, '').trim() || formatDomainFromPath(path);
    files.push({ domain, path });
  }

  return files;
}

function parseConceptFile(markdown, fileMeta) {
  const lines = markdown.split(/\r?\n/);
  let docTitle = '';
  const concepts = [];
  let current = null;

  const commitCurrent = () => {
    if (!current) return;
    if (current.name.toLowerCase() === 'summary') {
      current = null;
      return;
    }

    const mentalImage = current.fields.get('mental image') || '';
    const hook = current.fields.get('3-word hook') || '';
    const analogy = current.fields.get('analogy') || '';
    const corePayoff = current.fields.get('core payoff') || '';
    const notToBeConfusedWith = current.fields.get('not to be confused with') || '';

    const extraFields = [];
    for (const [key, value] of current.fields.entries()) {
      if (
        key !== 'mental image' &&
        key !== '3-word hook' &&
        key !== 'analogy' &&
        key !== 'core payoff' &&
        key !== 'not to be confused with'
      ) {
        extraFields.push({ label: current.labels.get(key) || key, value });
      }
    }

    const fallbackText = current.extraLines.join(' ').trim();
    if (
      mentalImage ||
      hook ||
      analogy ||
      corePayoff ||
      notToBeConfusedWith ||
      extraFields.length ||
      fallbackText
    ) {
      concepts.push({
        id: `${fileMeta.path}#${current.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name: current.name,
        domain: fileMeta.domain || docTitle || formatDomainFromPath(fileMeta.path),
        sourcePath: fileMeta.path,
        mentalImage,
        hook,
        analogy,
        corePayoff,
        notToBeConfusedWith,
        extraFields,
        fallbackText,
        searchable: normalize(
          [
            current.name,
            fileMeta.domain,
            mentalImage,
            hook,
            analogy,
            corePayoff,
            notToBeConfusedWith,
            ...extraFields.map((item) => item.value),
            fallbackText,
          ].join(' ')
        ),
      });
    }
    current = null;
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (!docTitle && trimmed.startsWith('# ')) {
      docTitle = trimmed.slice(2).trim();
      continue;
    }

    if (trimmed.startsWith('## ')) {
      commitCurrent();
      current = {
        name: trimmed.slice(3).trim(),
        fields: new Map(),
        labels: new Map(),
        extraLines: [],
        lastFieldKey: null,
      };
      continue;
    }

    if (!current) continue;
    if (!trimmed || trimmed === '---') continue;

    const fieldMatch = trimmed.match(/^[-*]\s+\*\*([^*:]+?):\*\*\s*(.*)$/);
    if (fieldMatch) {
      const label = fieldMatch[1].trim();
      const key = label.toLowerCase();
      const value = fieldMatch[2].trim();
      current.fields.set(key, value);
      current.labels.set(key, label);
      current.lastFieldKey = key;
      continue;
    }

    const colonOutsideMatch = trimmed.match(/^[-*]\s+\*\*([^*]+?)\*\*:\s*(.*)$/);
    if (colonOutsideMatch) {
      const label = colonOutsideMatch[1].trim();
      const key = label.toLowerCase();
      const value = colonOutsideMatch[2].trim();
      current.fields.set(key, value);
      current.labels.set(key, label);
      current.lastFieldKey = key;
      continue;
    }

    if (current.lastFieldKey && !trimmed.startsWith('#')) {
      const existing = current.fields.get(current.lastFieldKey) || '';
      current.fields.set(current.lastFieldKey, `${existing} ${trimmed}`.trim());
    } else {
      current.extraLines.push(trimmed);
    }
  }

  commitCurrent();
  return concepts;
}

async function discoverMarkdownFiles() {
  try {
    const manifestResponse = await fetch('./manifest.json', { cache: 'no-store' });
    if (manifestResponse.ok) {
      const data = await manifestResponse.json();
      if (Array.isArray(data.files) && data.files.length > 0) {
        return data.files;
      }
    }
  } catch {
    // Plain static hosts without manifest.json fall back to README.md
  }

  const readmeResponse = await fetch('./README.md', { cache: 'no-store' });
  if (!readmeResponse.ok) {
    throw new Error(`Could not read README.md (HTTP ${readmeResponse.status}).`);
  }

  const readmeText = await readmeResponse.text();
  const files = parseDomainsFromReadme(readmeText);
  if (files.length === 0) {
    throw new Error('No domain Markdown files were listed in README.md.');
  }
  return files;
}

async function loadDictionary() {
  if (window.location.protocol === 'file:') {
    showError(
      'Browsers block reading local Markdown files over file:// URLs.',
      'Run python3 serve.py (or python3 -m http.server) in this repository, then open http://localhost:8000.'
    );
    elements.statusText.textContent = 'Start a local server to load your Markdown files.';
    return;
  }

  try {
    const files = await discoverMarkdownFiles();
    const results = await Promise.all(
      files.map(async (fileMeta) => {
        const response = await fetch(`./${fileMeta.path}`, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`Failed to load ${fileMeta.path} (HTTP ${response.status}).`);
        }
        const markdown = await response.text();
        return parseConceptFile(markdown, fileMeta);
      })
    );

    state.concepts = results.flat();
    state.domains = [...new Set(state.concepts.map((c) => c.domain))];
    state.conceptMap = new Map(
      state.concepts.map((concept) => [normalize(concept.name), concept])
    );

    renderDomainFilters();
    updateFooterMeta(files.length);
    applyUrlParams();
    render();
    elements.input.focus();
  } catch (error) {
    showError(
      'Unable to load concepts from your Markdown files.',
      error instanceof Error ? error.message : String(error)
    );
    elements.statusText.textContent = 'Could not load dictionary.';
  }
}

function showError(headline, detail) {
  elements.errorBanner.replaceChildren();
  const title = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = headline;
  title.append(strong);

  const info = document.createElement('p');
  info.textContent = detail;

  elements.errorBanner.append(title, info);
  elements.errorBanner.hidden = false;
}

function updateFooterMeta(fileCount) {
  const count = state.concepts.length;
  const conceptWord = count === 1 ? 'concept' : 'concepts';
  const fileWord = fileCount === 1 ? 'Markdown file' : 'Markdown files';
  elements.footerMeta.textContent = `${count} ${conceptWord} loaded live from ${fileCount} ${fileWord}.`;
}

function scoreConcept(concept, rawQuery) {
  const queryNorm = normalize(rawQuery);
  if (!queryNorm) return 1;

  const queryCompact = compact(rawQuery);
  const nameNorm = normalize(concept.name);
  const nameCompact = compact(concept.name);
  const mentalImageNorm = normalize(concept.mentalImage || '');
  const hookNorm = normalize(concept.hook);
  const tokens = queryNorm.split(/\s+/).filter(Boolean);

  let score = 0;

  if (nameNorm === queryNorm || nameCompact === queryCompact) {
    score += 1000;
  } else if (nameNorm.startsWith(queryNorm) || nameCompact.startsWith(queryCompact)) {
    score += 700;
  } else if (nameNorm.includes(queryNorm) || nameCompact.includes(queryCompact)) {
    score += 500;
  }

  if (mentalImageNorm && mentalImageNorm.includes(queryNorm)) {
    score += 360;
  }

  if (hookNorm.includes(queryNorm)) {
    score += 320;
  }

  if (concept.searchable.includes(queryNorm)) {
    score += 180;
  }

  if (tokens.length > 0) {
    const allTokensMatch = tokens.every(
      (token) => concept.searchable.includes(token) || nameCompact.includes(token)
    );
    if (allTokensMatch) {
      score += 120;
      for (const token of tokens) {
        if (nameNorm.includes(token)) score += 60;
        else if (mentalImageNorm && mentalImageNorm.includes(token)) score += 40;
        else if (hookNorm.includes(token)) score += 35;
      }
    } else if (score === 0) {
      return 0;
    }
  }

  return score;
}

function getFilteredConcepts() {
  const domainMatches =
    state.activeDomain === 'all'
      ? state.concepts
      : state.concepts.filter((c) => c.domain === state.activeDomain);

  if (!state.query.trim()) {
    return domainMatches;
  }

  return domainMatches
    .map((concept) => ({ concept, score: scoreConcept(concept, state.query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.concept.name.localeCompare(b.concept.name))
    .map((entry) => entry.concept);
}

function buildHighlightFragment(text, rawQuery) {
  const fragment = document.createDocumentFragment();
  const tokens = normalize(rawQuery)
    .split(/\s+/)
    .filter((token) => token.length >= 2);

  if (!text || tokens.length === 0) {
    fragment.append(document.createTextNode(text));
    return fragment;
  }

  const escaped = [...new Set(tokens)]
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (!part) continue;
    if (i % 2 === 1) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      fragment.append(mark);
    } else {
      fragment.append(document.createTextNode(part));
    }
  }

  return fragment;
}

function renderInlineMarkdown(text, rawQuery, { enableCrosslinks = false } = {}) {
  const fragment = document.createDocumentFragment();
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      fragment.append(buildHighlightFragment(text.slice(lastIndex, match.index), rawQuery));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      const linkedConcept = enableCrosslinks ? state.conceptMap.get(normalize(inner)) : null;

      if (linkedConcept) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'concept-crosslink';
        button.append(buildHighlightFragment(inner, rawQuery));
        button.addEventListener('click', () => selectConcept(linkedConcept.name));
        fragment.append(button);
      } else {
        const strong = document.createElement('strong');
        strong.append(buildHighlightFragment(inner, rawQuery));
        fragment.append(strong);
      }
    } else if (token.startsWith('*') && token.endsWith('*')) {
      const em = document.createElement('em');
      em.append(buildHighlightFragment(token.slice(1, -1), rawQuery));
      fragment.append(em);
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const code = document.createElement('code');
      code.textContent = token.slice(1, -1);
      fragment.append(code);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    fragment.append(buildHighlightFragment(text.slice(lastIndex), rawQuery));
  }

  return fragment;
}

function renderDomainFilters() {
  elements.domainFilters.replaceChildren();

  if (state.domains.length <= 1) {
    elements.domainFilters.hidden = true;
    return;
  }

  const options = ['all', ...state.domains];
  for (const domain of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-pill';
    button.dataset.domain = domain;
    button.setAttribute('aria-pressed', String(state.activeDomain === domain));
    button.textContent = domain === 'all' ? 'All domains' : domain;
    button.addEventListener('click', () => {
      state.activeDomain = domain;
      updateDomainFilterButtons();
      syncUrl(false);
      render();
    });
    elements.domainFilters.append(button);
  }

  elements.domainFilters.hidden = false;
}

function updateDomainFilterButtons() {
  for (const button of elements.domainFilters.querySelectorAll('.filter-pill')) {
    button.setAttribute('aria-pressed', String(button.dataset.domain === state.activeDomain));
  }
}

function renderQuickPicks(concepts) {
  elements.conceptChips.replaceChildren();

  for (const concept of concepts) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concept-chip';
    button.addEventListener('click', () => selectConcept(concept.name));

    const title = document.createElement('span');
    title.className = 'chip-title';
    title.textContent = concept.name;

    button.append(title);

    if (concept.mentalImage) {
      const image = document.createElement('span');
      image.className = 'chip-image';
      image.textContent = concept.mentalImage;
      button.append(image);
    }

    const hook = document.createElement('span');
    hook.className = 'chip-hook';
    hook.textContent = concept.hook || concept.analogy;

    button.append(hook);

    if (state.domains.length > 1) {
      const domain = document.createElement('span');
      domain.className = 'chip-domain';
      domain.textContent = concept.domain;
      button.append(domain);
    }

    li.append(button);
    elements.conceptChips.append(li);
  }
}

function createFieldRow(label, value, rawQuery, options = {}) {
  const wrapper = document.createElement('div');
  wrapper.className = 'concept-field';

  const dt = document.createElement('dt');
  dt.textContent = label;

  const dd = document.createElement('dd');
  dd.append(renderInlineMarkdown(value, rawQuery, options));

  wrapper.append(dt, dd);
  return wrapper;
}

function formatConceptForCopy(concept) {
  const lines = [concept.name];
  if (concept.mentalImage) lines.push(`Mental Image: ${concept.mentalImage}`);
  if (concept.hook) lines.push(`3-Word Hook: ${concept.hook}`);
  if (concept.analogy) lines.push(`Analogy: ${concept.analogy}`);
  if (concept.corePayoff) lines.push(`Core Payoff: ${concept.corePayoff}`);
  if (concept.notToBeConfusedWith) {
    lines.push(`Not to be confused with: ${concept.notToBeConfusedWith.replace(/\*\*/g, '')}`);
  }
  return lines.join('\n');
}

function createConceptCard(concept, rawQuery) {
  const article = document.createElement('article');
  article.className = 'concept-card';

  const header = document.createElement('div');
  header.className = 'concept-card-header';

  const titleGroup = document.createElement('div');
  titleGroup.className = 'concept-title-group';

  const domainBadge = document.createElement('span');
  domainBadge.className = 'concept-domain';
  domainBadge.textContent = concept.domain;

  const title = document.createElement('h3');
  title.className = 'concept-title';
  title.append(buildHighlightFragment(concept.name, rawQuery));

  titleGroup.append(domainBadge, title);

  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.className = 'copy-button';
  copyButton.textContent = 'Copy';
  copyButton.setAttribute('aria-label', `Copy ${concept.name} entry`);
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(formatConceptForCopy(concept));
      copyButton.textContent = 'Copied';
      announce(`Copied ${concept.name} to clipboard.`);
      window.setTimeout(() => {
        copyButton.textContent = 'Copy';
      }, 1600);
    } catch {
      copyButton.textContent = 'Copy failed';
      window.setTimeout(() => {
        copyButton.textContent = 'Copy';
      }, 1600);
    }
  });

  header.append(titleGroup, copyButton);
  article.append(header);

  if (concept.mentalImage || concept.hook) {
    const triggerPair = document.createElement('div');
    triggerPair.className = 'trigger-pair';

    if (concept.mentalImage) {
      const imageBox = document.createElement('div');
      imageBox.className = 'mental-image-callout';

      const imageLabel = document.createElement('span');
      imageLabel.className = 'callout-label';
      imageLabel.textContent = 'Mental Image';

      const imageValue = document.createElement('p');
      imageValue.className = 'callout-value';
      imageValue.append(renderInlineMarkdown(concept.mentalImage, rawQuery));

      imageBox.append(imageLabel, imageValue);
      triggerPair.append(imageBox);
    }

    if (concept.hook) {
      const hookBox = document.createElement('div');
      hookBox.className = 'hook-callout';

      const hookLabel = document.createElement('span');
      hookLabel.className = 'callout-label';
      hookLabel.textContent = '3-Word Hook';

      const hookValue = document.createElement('p');
      hookValue.className = 'callout-value';
      hookValue.append(renderInlineMarkdown(concept.hook, rawQuery));

      hookBox.append(hookLabel, hookValue);
      triggerPair.append(hookBox);
    }

    article.append(triggerPair);
  }

  const dl = document.createElement('dl');
  dl.className = 'concept-fields';

  if (concept.analogy) {
    dl.append(createFieldRow('Analogy', concept.analogy, rawQuery));
  }
  if (concept.corePayoff) {
    dl.append(createFieldRow('Core Payoff', concept.corePayoff, rawQuery));
  }
  if (concept.notToBeConfusedWith) {
    dl.append(
      createFieldRow('Not to be confused with', concept.notToBeConfusedWith, rawQuery, {
        enableCrosslinks: true,
      })
    );
  }
  for (const extra of concept.extraFields) {
    dl.append(createFieldRow(extra.label, extra.value, rawQuery));
  }
  if (concept.fallbackText && !dl.children.length) {
    dl.append(createFieldRow('Notes', concept.fallbackText, rawQuery));
  }

  if (dl.children.length > 0) {
    article.append(dl);
  }

  return article;
}

function renderEmptyState(query) {
  const box = document.createElement('div');
  box.className = 'empty-state';

  const heading = document.createElement('h3');
  heading.textContent = `No concept matching “${query}”`;

  const message = document.createElement('p');
  message.textContent =
    'Try another keyword, mental image, or hook phrase—or clear the search to browse all concepts.';

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.className = 'empty-reset';
  resetButton.textContent = 'Show all concepts';
  resetButton.addEventListener('click', () => clearSearch());

  box.append(heading, message, resetButton);
  elements.resultsList.append(box);
}

function updateDocumentTitle(matches) {
  const trimmed = state.query.trim();
  if (!trimmed) {
    document.title = 'Mental Dictionary';
    return;
  }
  if (matches.length > 0 && normalize(matches[0].name) === normalize(trimmed)) {
    document.title = `${matches[0].name} | Mental Dictionary`;
    return;
  }
  document.title = `Search: ${trimmed} | Mental Dictionary`;
}

function render() {
  const trimmed = state.query.trim();
  const matches = getFilteredConcepts();

  elements.clearBtn.hidden = trimmed.length === 0;
  elements.resultsList.replaceChildren();
  updateDocumentTitle(matches);

  if (!trimmed) {
    elements.quickPicks.hidden = matches.length === 0;
    renderQuickPicks(matches);

    const count = matches.length;
    const scope = state.activeDomain === 'all' ? '' : ` in ${state.activeDomain}`;
    const status = `${count} ${count === 1 ? 'concept' : 'concepts'} available${scope}. Start typing or pick one below.`;
    elements.statusText.textContent = status;
    return;
  }

  elements.quickPicks.hidden = true;

  if (matches.length === 0) {
    const status = `No results for “${trimmed}”.`;
    elements.statusText.textContent = status;
    announce(status);
    renderEmptyState(trimmed);
    return;
  }

  const status = `${matches.length} ${matches.length === 1 ? 'match' : 'matches'} for “${trimmed}”.`;
  elements.statusText.textContent = status;
  announce(status);

  const fragment = document.createDocumentFragment();
  for (const concept of matches) {
    fragment.append(createConceptCard(concept, trimmed));
  }
  elements.resultsList.append(fragment);
}

function syncUrl(push) {
  const url = new URL(window.location.href);
  const trimmed = state.query.trim();

  if (trimmed) {
    url.searchParams.set('q', trimmed);
  } else {
    url.searchParams.delete('q');
  }

  if (state.activeDomain !== 'all') {
    url.searchParams.set('domain', state.activeDomain);
  } else {
    url.searchParams.delete('domain');
  }

  if (push) {
    window.history.pushState({}, '', url);
  } else {
    window.history.replaceState({}, '', url);
  }
}

function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') || '';
  const domain = params.get('domain') || 'all';

  state.query = q;
  state.activeDomain = state.domains.includes(domain) ? domain : 'all';
  elements.input.value = q;
  updateDomainFilterButtons();
}

function selectConcept(conceptName) {
  state.query = conceptName;
  state.activeDomain = 'all';
  elements.input.value = conceptName;
  updateDomainFilterButtons();
  syncUrl(true);
  render();
  elements.input.focus();
}

function clearSearch() {
  state.query = '';
  state.activeDomain = 'all';
  elements.input.value = '';
  updateDomainFilterButtons();
  syncUrl(true);
  render();
  elements.input.focus();
}

elements.input.addEventListener('input', (event) => {
  state.query = event.target.value;
  syncUrl(false);
  render();
});

elements.input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    if (event.isComposing || event.keyCode === 229) {
      return;
    }
    elements.form.requestSubmit();
    return;
  }

  if (event.key === 'Escape' && elements.input.value) {
    event.preventDefault();
    clearSearch();
  }
});

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  state.query = elements.input.value;
  syncUrl(true);
  render();
  const firstCard = elements.resultsList.querySelector('.concept-card');
  if (firstCard) {
    firstCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

elements.clearBtn.addEventListener('click', () => {
  clearSearch();
});

elements.resetHome.addEventListener('click', (event) => {
  event.preventDefault();
  clearSearch();
});

document.addEventListener('keydown', (event) => {
  if (
    event.key === '/' &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.altKey &&
    document.activeElement !== elements.input &&
    !(document.activeElement instanceof HTMLInputElement) &&
    !(document.activeElement instanceof HTMLTextAreaElement)
  ) {
    event.preventDefault();
    elements.input.focus();
    elements.input.select();
  }
});

window.addEventListener('popstate', () => {
  applyUrlParams();
  render();
});

loadDictionary();

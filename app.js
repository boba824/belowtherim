const tagLabels = {
  'michael-jordan': {
    hu: 'Jordan',
    en: 'Jordan'
  },
  'chicago-bulls': {
    hu: 'Bulls',
    en: 'Bulls'
  },
  'hall-of-fame': {
    hu: 'Hírességek Csarnoka',
    en: 'Hall of Fame'
  },
  'new-york-knicks': {
    hu: 'Knicks',
    en: 'Knicks'
  },
  'miami-heat': {
    hu: 'Heat',
    en: 'Heat'
  },
  'rivalry': {
    hu: 'Rivalizálás',
    en: 'Rivalry'
  },
  'in-the-spotlight': {
    hu: 'Reflektorfényben',
    en: 'InTheSpotlight'
  },
  'dikembe-mutombo': {
    hu: 'Mutombo',
    en: 'Mutombo'
  },
  'mj-hof': {
    hu: 'MJ.HOF',
    en: 'MJ.HOF'
  }
};

const uiText = {
  hu: {
    brand: 'Palánk alatt', tagline: 'Kosárlabda-történetek', menu: 'Menü', articles: 'Cikkek', about: 'Az oldalról',
    eyebrow: 'Archív történetek a kosárlabda világából', heroTitleFirst: 'Legendák.', heroTitleSecond: 'Emlékek.', heroTitleThird: 'A pályán túl.',
    heroText: 'Olvasmányok a játékosokról és azokról a pillanatokról, amelyek nem mindig férnek bele az eredményjelzőbe.',
    archive: 'Archívum', allArticles: 'Minden cikk', moreSoon: 'Hamarosan további történetekkel bővül.',
    authorLabel: 'Szerző:', backToTop: 'Vissza az oldal tetejére ↑', aboutEyebrow: 'Az oldalról',
    aboutTitle: 'Történetek, amelyek megmaradnak', aboutText: 'A Palánk alatt egy független kosárlabda-archívum, amely emlékezetes történeteket, interjúkat és visszatekintéseket gyűjt össze a sportág meghatározó játékosairól, csapatairól és pillanatairól. A cikkek magyar fordításban és eredeti angol nyelven is elérhetők, szerzőjük és forrásuk feltüntetésével. Az oldal célja, hogy ezek a pályán és azon kívül született történetek könnyen kereshető, olvasmányos formában maradjanak fenn.',
    footerText: 'Független kosárlabda-archívum', minute: 'perc olvasás', lightMode: 'Világos téma bekapcsolása', darkMode: 'Sötét téma bekapcsolása',
    searchLabel: 'Keresés a cikkek között',
    searchPlaceholder: 'Keresés…',
    clearFilters: 'Szűrés törlése',
    noResults: 'Nincs megfelelő cikk.',
    sourceLabel: 'Forrás:',
    spotlightBadge: 'Reflektorfényben',
    spotlightNav: 'Reflektorfényben',
    spotlightEyebrow: 'Reflektorfényben · Játékosportré',
    mjHofEyebrow: 'MJ.HOF · Hall of Fame Sorozat'
  },
  en: {
    brand: 'Below the Rim', tagline: 'Basketball stories', menu: 'Menu', articles: 'Articles', about: 'About',
    eyebrow: 'Archive stories from the world of basketball', heroTitleFirst: 'Legends.', heroTitleSecond: 'Memories.', heroTitleThird: 'Beyond the court.',
    heroText: 'Reads about the players and the moments that do not always fit on the scoreboard.',
    archive: 'Archive', allArticles: 'All articles', moreSoon: 'More stories are coming soon.', authorLabel: 'By:',
    backToTop: 'Back to top ↑', aboutEyebrow: 'About', aboutTitle: 'Preserving basketball stories',
    aboutText: 'Below the Rim is an independent basketball archive collecting memorable stories, interviews and reflections about the players, teams and moments that shaped the game. Articles are available in Hungarian translation and in their original English, with authors and sources credited. The archive aims to preserve stories from both on and off the court in an accessible and searchable format.',
    footerText: 'Independent basketball archive', minute: 'min read', lightMode: 'Turn on light theme', darkMode: 'Turn on dark theme',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search…',
    clearFilters: 'Clear filters',
    noResults: 'No matching articles.',
    sourceLabel: 'Source:',
    spotlightBadge: 'In the Spotlight',
    spotlightNav: 'In the Spotlight',
    spotlightEyebrow: 'In the Spotlight · Player Profile',
    mjHofEyebrow: 'MJ.HOF · Hall of Fame Series'
  }
};

const spotlightIconSvg = '<svg class="spotlight-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3l-1 4h6l-1-4"/><path d="M9 7L4.5 19h15L15 7z" fill="currentColor" fill-opacity="0.2"/><ellipse cx="12" cy="19.5" rx="7.5" ry="1.8"/></svg>';
const goatIconSvg = '<svg class="spotlight-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8C6 5 3.5 4.2 3 5.5c-.4 1 1 2.7 3 3.5"/><path d="M16 8c2-3 4.5-3.8 5-2.5.4 1-1 2.7-3 3.5"/><path d="M7.5 9.5L9 17l3 3.5L15 17l1.5-7.5-4.5-2z" fill="currentColor" fill-opacity="0.18"/><path d="M10.5 19.5L12 22l1.5-2.5"/></svg>';

function getPreferredLanguage() {
  try {
    const savedLanguage = localStorage.getItem('language');
    if (['hu', 'en'].includes(savedLanguage)) return savedLanguage;
  } catch {}

  return /^hu(?:-|$)/i.test(navigator.language || '') ? 'hu' : 'en';
}

const state = {
  language: getPreferredLanguage(),
  article: window.ARTICLES[0],
  searchQuery: '',
  selectedTag: null
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function formatDate(date, language) {
  return new Intl.DateTimeFormat(language === 'hu' ? 'hu-HU' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  }).format(new Date(`${date}T12:00:00`));
}

function normalizeSearchValue(value = '') {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase(
      state.language === 'hu' ? 'hu-HU' : 'en-US'
    )
    .trim();
}

function getFilteredArticles() {
  const query = normalizeSearchValue(state.searchQuery);

  return window.ARTICLES.filter(article => {
    const content = article[state.language];
      if (!content) return false;
    const tags = article.tags || [];

    if (tags.includes('mj-hof') && state.selectedTag !== 'mj-hof') {
      return false;
    }

    const matchesTag =
      !state.selectedTag ||
      tags.includes(state.selectedTag);

    const tagNames = tags.map(tag =>
      tagLabels[tag]?.[state.language] || tag
    );

    const searchableText = normalizeSearchValue([
      content.title,
      content.deck,
      article.author,
      ...tags,
      ...tagNames
    ].join(' '));

    const matchesSearch =
      !query || searchableText.includes(query);

    return matchesTag && matchesSearch;
  });
}

function formatHashtag(label) {
  return `#${label.replace(/\s+/g, '')}`;
}

function getAvailableTags() {
  return [
    ...new Set(
      window.ARTICLES.flatMap(article => article.tags || [])
    )
  ];
}

function renderTagFilters() {
  const container = $('#tag-filters');
  const tags = getAvailableTags();

  container.innerHTML = tags.map(tag => {
    const label =
      tagLabels[tag]?.[state.language] || tag;

    const active = state.selectedTag === tag;

    return `
      <button
        type="button"
        class="article-tag${active ? ' active' : ''}"
        data-filter-tag="${tag}"
        aria-pressed="${active}"
      >
        ${formatHashtag(label)}
      </button>
    `;
  }).join('');

}

function renderUI() {
  document.documentElement.lang = state.language;

  $$('[data-ui]').forEach(node => {
    const value = uiText[state.language][node.dataset.ui];

    if (value) {
      node.textContent = value;
    }
  });

  $$('[data-ui-placeholder]').forEach(node => {
    const value =
      uiText[state.language][node.dataset.uiPlaceholder];

    if (value) {
      node.placeholder = value;
    }
  });

  $$('[data-language]').forEach(button => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.language === state.language)
    );
  });
}

function renderNavigation() {
  const nav = $('#article-navigation');
  const filteredArticles = getFilteredArticles().filter(article => article[state.language]);

  nav.innerHTML = '';

  filteredArticles.forEach(article => {
    const tags = article.tags || [];
    const isSpotlight = tags.includes('in-the-spotlight');
    const isMjHof = tags.includes('mj-hof');
    const link = document.createElement('a');
    link.className = `article-link${article.id === state.article.id ? ' active' : ''}${isSpotlight ? ' is-spotlight' : ''}${isMjHof ? ' is-mj-hof' : ''}`;
    link.href = `/articles/${state.language}/${article.id}.html#article`;

    const title = document.createElement('strong');
    title.textContent = article[state.language].title;
    link.append(title);

    if (article.dateAdded) {
      const date = document.createElement('time');
      date.dateTime = article.dateAdded;
      date.textContent = formatDate(article.dateAdded, state.language);
      link.append(date);
    }

    nav.append(link);
  });

  $('#no-results').hidden = filteredArticles.length !== 0;
}

function formatHashtag(label) {
  return `#${label.replace(/\s+/g, '')}`;
}

function videoEmbedUrl(value = '') {
  const match = String(value).match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  if (match) {
    return `https://www.youtube-nocookie.com/embed/${match[1]}`;
  }
  if (/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}$/.test(value)) {
    return value;
  }
  return value;
}

function renderArticle() {
  const article = state.article;
  const content = article[state.language];
  const articleDate = $('#article-date');
    articleDate.hidden = !article.date;
    articleDate.dateTime = article.date || '';
    articleDate.textContent = article.date ? formatDate(article.date, state.language) : '';
  $('#article-meta-separator').hidden = !article.date;
  $('#article-title').textContent = content.title;
  $('#article-deck').textContent = content.deck;
  $('#article-author').textContent = article.author;

  const sourceRow = $('#article-source-row');
  const sourceElement = $('#article-source');
  sourceElement.textContent = article.source || '';
  sourceRow.hidden = !article.source;

  $('#article-disclaimer').textContent = content.disclaimer;
  $('#article-disclaimer').hidden = !content.disclaimer;
  const tags = article.tags || [];
  const isSpotlight = tags.includes('in-the-spotlight');
  const isMjHof = tags.includes('mj-hof');
  const articleEl = $('#article');
  articleEl.classList.add('article--preview');
  articleEl.classList.toggle('is-spotlight', isSpotlight);
  articleEl.classList.toggle('is-mj-hof', isMjHof);

  let spotlightEyebrow = $('#spotlight-eyebrow');
  if (isSpotlight || isMjHof) {
    if (!spotlightEyebrow) {
      spotlightEyebrow = document.createElement('p');
      spotlightEyebrow.id = 'spotlight-eyebrow';
      spotlightEyebrow.className = 'spotlight-eyebrow';
      $('.article-header').prepend(spotlightEyebrow);
    }
    const eyebrowIcon = isMjHof ? goatIconSvg : spotlightIconSvg;
    const eyebrowText = isMjHof ? uiText[state.language].mjHofEyebrow : uiText[state.language].spotlightEyebrow;
    spotlightEyebrow.innerHTML = `${eyebrowIcon}<span>${eyebrowText}</span>`;
    spotlightEyebrow.hidden = false;
  } else if (spotlightEyebrow) {
    spotlightEyebrow.hidden = true;
  }

  $('#article-disclaimer').hidden = true;

  const firstParagraph = content.body.find(block =>
    (!block.type || block.type === 'paragraph') && block.text
  );

  const previewBody = $('#article-body');
  previewBody.replaceChildren();

  if (firstParagraph) {
    const paragraph = document.createElement('p');
    paragraph.textContent = firstParagraph.text;
    previewBody.append(paragraph);
  }

  let continueLink = $('#article-continue');

  if (!continueLink) {
    continueLink = document.createElement('a');
    continueLink.id = 'article-continue';
    continueLink.className = 'article-continue';
    previewBody.after(continueLink);
  }

  continueLink.href = `/articles/${state.language}/${article.id}.html#article`;
  continueLink.textContent = state.language === 'hu'
    ? 'Tovább az olvasáshoz →'
    : 'Continue reading →';
  const wordCount = content.body.flatMap(block => {
    if (block.type === 'quote') return block.paragraphs;
    if (block.type === 'heading') return [block.text || ''];
    if (block.type === 'table') return [...(block.headers || []), ...(block.rows?.flat() || [])];
    if (block.type === 'profile') return [block.title || '', ...(block.items || []).flatMap(item => [item.label || '', item.value || ''])];
    return [block.text || ''];
  }).join(' ').trim().split(/\s+/).length;
  $('#reading-time').textContent = `${Math.max(1, Math.ceil(wordCount / 210))} ${uiText[state.language].minute}`;
  document.title = state.language === 'hu'
    ? 'Palánk alatt — Kosárlabda-történetek'
    : 'Below the Rim — Basketball stories';
  $('#article-tags').innerHTML = (article.tags || [])
    .map(tag => {
      const label =
        tagLabels[tag]?.[state.language] || tag;

      const active =
        state.selectedTag === tag;

      return `
        <button
          type="button"
          class="article-tag${active ? ' active' : ''}"
          data-filter-tag="${tag}"
          aria-pressed="${active}"
        >
          ${formatHashtag(label)}
        </button>
      `;
    })
    .join('');
  renderNavigation();
}

function setLanguage(language) {
  state.language = language;
  localStorage.setItem('language', language);
  renderUI();
  renderArticle();
}

function updateThemeLabel() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  $('#theme-toggle').setAttribute('aria-label', isDark ? uiText[state.language].lightMode : uiText[state.language].darkMode);
}

function updateFilterControls() {
  const hasActiveFilter =
    Boolean(state.selectedTag) ||
    Boolean(state.searchQuery.trim());

  $('#clear-filters').hidden = !hasActiveFilter;
}

function toggleTagFilter(tag, options = {}) {
  state.selectedTag =
    state.selectedTag === tag ? null : tag;

  renderTagFilters();
  renderNavigation();
  updateFilterControls();
  updateArticleTagStates();

  const isMobile = window.matchMedia('(max-width: 820px), (max-height: 500px) and (max-width: 1024px), (hover: none) and (pointer: coarse) and (max-width: 960px)').matches;
  if (isMobile || options.fromNav) {
    $('#article-list-title').scrollIntoView({
      behavior: 'smooth',
      block: isMobile ? 'start' : 'nearest'
    });
  }
}

function updateArticleTagStates() {
  $$('#article-tags [data-filter-tag], #site-nav [data-filter-tag]').forEach(button => {
    const active =
      button.dataset.filterTag === state.selectedTag;

    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function setLanguage(language) {
  state.language = language;

  localStorage.setItem('language', language);

  renderUI();
  renderTagFilters();
  renderArticle();
  updateFilterControls();
}

$('#clear-filters').addEventListener('click', () => {
  state.searchQuery = '';
  state.selectedTag = null;

  $('#article-search').value = '';

  renderTagFilters();
  renderNavigation();
  updateFilterControls();
  updateArticleTagStates();
});

$$('[data-language]').forEach(button => button.addEventListener('click', () => {
  setLanguage(button.dataset.language);
  updateThemeLabel();
}));

$('#theme-toggle').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  updateThemeLabel();
});

$('.menu-toggle').addEventListener('click', event => {
  const open = $('#site-nav').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

$('#back-to-top').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
$('#year').textContent = new Date().getFullYear();

const hashArticle = window.ARTICLES.find(
  article => `#${article.id}` === location.hash
);

if (hashArticle) {
  state.article = hashArticle;
}

$('#article-search').addEventListener('input', event => {
  state.searchQuery = event.target.value;

  renderNavigation();
  updateFilterControls();
});

document.addEventListener('click', event => {
  const tagButton = event.target.closest(
    '[data-filter-tag]'
  );

  if (!tagButton) {
    return;
  }

  const fromNav = Boolean(tagButton.closest('#site-nav'));
  if (fromNav) {
    $('#site-nav').classList.remove('open');
    $('.menu-toggle').setAttribute('aria-expanded', 'false');
    const targetArticle = tagButton.dataset.filterTag === 'mj-hof'
      ? (window.ARTICLES.find(article => article.id === 'sam-smith-mj-hof-part-1-introduction' && article[state.language]) ||
         window.ARTICLES.find(article => (article.tags || []).includes('mj-hof') && article[state.language]))
      : window.ARTICLES.find(article => (article.tags || []).includes(tagButton.dataset.filterTag) && article[state.language]);
    if (targetArticle) {
      location.href = `/articles/${state.language}/${targetArticle.id}.html?filter=${encodeURIComponent(tagButton.dataset.filterTag)}#article`;
      return;
    }
  }

  toggleTagFilter(tagButton.dataset.filterTag, { fromNav });
});

// Kezdeti oldalbetöltés
renderUI();
renderTagFilters();
renderArticle();
updateFilterControls();
updateThemeLabel();
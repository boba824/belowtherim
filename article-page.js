(() => {
  const language = document.documentElement.lang === 'en' ? 'en' : 'hu';
  const labels = {
    hu: { lightMode: 'Világos téma bekapcsolása', darkMode: 'Sötét téma bekapcsolása' },
    en: { lightMode: 'Turn on light theme', darkMode: 'Turn on dark theme' }
  };

  const themeButton = document.querySelector('#theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#site-nav');

  function updateThemeLabel() {
    if (!themeButton) return;
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = dark ? labels[language].lightMode : labels[language].darkMode;
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }

  themeButton?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    updateThemeLabel();
  });

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  }

  menuButton?.addEventListener('click', () => {
    if (!navigation) return;
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('open', expanded);
  });

  navigation?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  document.querySelectorAll('.language-switch a').forEach(link => {
    link.addEventListener('click', () => {
      try { localStorage.setItem('language', link.lang); } catch {}
    });
  });

    const filterPanel = document.querySelector('#archive-filters');
  const searchInput = document.querySelector('#article-search');
  const clearButton = document.querySelector('#clear-filters');
  const noResults = document.querySelector('#no-results');
  const filterButtons = [...document.querySelectorAll('#tag-filters [data-filter-tag], #article-tags [data-filter-tag], #site-nav [data-filter-tag]')];
  const articleLinks = [...document.querySelectorAll('#article-navigation .article-link')].map(link => ({
    link,
    search: normalizeSearch(link.dataset.search || ''),
    tags: JSON.parse(link.dataset.tags || '[]')
  }));

  const initialFilter = new URLSearchParams(location.search).get('filter');
  let selectedTag = initialFilter && filterButtons.some(button => button.dataset.filterTag === initialFilter)
    ? initialFilter
    : null;

  function normalizeSearch(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase(language).trim();
  }

  function applyFilters() {
    const query = normalizeSearch(searchInput.value);
    let visibleCount = 0;

    articleLinks.forEach(item => {
      const visible = (!query || item.search.includes(query)) &&
        (!selectedTag || item.tags.includes(selectedTag)) &&
        (!item.tags.includes('mj-hof') || selectedTag === 'mj-hof');
      item.link.hidden = !visible;
      if (visible) visibleCount++;
    });

    filterButtons.forEach(button => {
      const active = button.dataset.filterTag === selectedTag;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    clearButton.hidden = !query && !selectedTag;
    noResults.hidden = visibleCount !== 0;
  }

  if (filterPanel && searchInput && clearButton && noResults) {
    searchInput.addEventListener('input', applyFilters);

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        if (button.closest('#site-nav')) {
          closeMenu();
          const targetHref = button.dataset.seriesHref;
          if (targetHref && new URL(targetHref, location.origin).pathname !== location.pathname) {
            location.href = targetHref;
            return;
          }
          selectedTag = selectedTag === button.dataset.filterTag ? null : button.dataset.filterTag;
        } else {
          selectedTag = selectedTag === button.dataset.filterTag ? null : button.dataset.filterTag;
        }

        applyFilters();

        const isMobile = window.matchMedia('(max-width: 820px), (max-height: 500px) and (max-width: 1024px), (hover: none) and (pointer: coarse) and (max-width: 960px)').matches;
        if ((button.closest('#article-tags') && isMobile) || button.closest('#site-nav')) {
          document.querySelector('#article-list-title')?.scrollIntoView({
            behavior: 'smooth',
            block: isMobile ? 'start' : 'nearest'
          });
        }
      });
    });

    clearButton.addEventListener('click', () => {
      searchInput.value = '';
      selectedTag = null;
      applyFilters();
      searchInput.focus();
    });

    filterPanel.hidden = false;
    applyFilters();
  }
  
  updateThemeLabel();

    const shareButton = document.querySelector('#share-article');
  const copyLinkButton = document.querySelector('#copy-article-link');
  const shareStatus = document.querySelector('#share-status');
  const isEnglish = document.documentElement.lang === 'en';
  const shareUrl = new URL(location.pathname, location.origin).href;
  const shareTitle = document.querySelector('#article-title')?.textContent.trim() || document.title;

  let statusTimer;

  function showShareStatus(message) {
    if (!shareStatus) return;
    clearTimeout(statusTimer);
    shareStatus.textContent = message;
    statusTimer = setTimeout(() => {
      shareStatus.textContent = '';
    }, 3000);
  }

  async function copyArticleLink() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(shareUrl);
      showShareStatus(isEnglish ? 'Link copied.' : 'Link másolva.');
    } catch {
      window.prompt(
        isEnglish ? 'Copy this article link:' : 'Másold ki a cikk linkjét:',
        shareUrl
      );
    }
  }

  if (shareButton) {
    shareButton.hidden = false;

    shareButton.addEventListener('click', async () => {
      if (typeof navigator.share !== 'function') {
        await copyArticleLink();
        return;
      }

      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
      } catch (error) {
        if (error.name !== 'AbortError') {
          await copyArticleLink();
        }
      }
    });
  }

  if (copyLinkButton) {
    copyLinkButton.hidden = false;
    copyLinkButton.addEventListener('click', copyArticleLink);
  }
})();
export type Language = 'hu' | 'en';

export const DOMAIN = 'https://www.palankalatt.hu';
export const LANGUAGES: Language[] = ['hu', 'en'];

export const labels = {
  hu: {
    brand: 'Palánk alatt',
    tagline: 'Kosárlabda-történetek',
    skipLabel: 'Ugrás a cikkhez',
    navigationLabel: 'Fő navigáció',
    archiveLabel: 'Archívum',
    allArticlesLabel: 'Minden cikk',
    moreSoon: 'Hamarosan további történetekkel bővül.',
    languageLabel: 'Nyelvválasztó',
    authorLabel: 'Szerző:',
    sourceLabel: 'Forrás:',
    minute: 'perc olvasás',
    backToTopLabel: 'Vissza a cikk tetejére ↑',
    backToTopHome: 'Vissza az oldal tetejére ↑',
    continueReading: 'Tovább az olvasáshoz →',
    footerText: 'Független kosárlabda-archívum',
    menu: 'Menü',
    articles: 'Cikkek',
    about: 'Az oldalról',
    aboutEyebrow: 'Az oldalról',
    aboutTitle: 'Történetek, amelyek megmaradnak',
    aboutText:
      'A Palánk alatt egy független kosárlabda-archívum, amely emlékezetes történeteket, interjúkat és visszatekintéseket gyűjt össze a sportág meghatározó játékosairól, csapatairól és pillanatairól. A cikkek magyar fordításban és eredeti angol nyelven is elérhetők, szerzőjük és forrásuk feltüntetésével. Az oldal célja, hogy ezek a pályán és azon kívül született történetek könnyen kereshető, olvasmányos formában maradjanak fenn.',
    eyebrow: 'Archív történetek a kosárlabda világából',
    heroTitleFirst: 'Legendák.',
    heroTitleSecond: 'Emlékek.',
    heroTitleThird: 'A pályán túl.',
    heroText:
      'Olvasmányok a játékosokról és azokról a pillanatokról, amelyek nem mindig férnek bele az eredményjelzőbe.',
    lightMode: 'Világos téma bekapcsolása',
    darkMode: 'Sötét téma bekapcsolása',
    searchLabel: 'Keresés a cikkek között',
    searchPlaceholder: 'Keresés…',
    filterLabel: 'Szűrés címke alapján',
    clearFilters: 'Szűrés törlése',
    noResults: 'Nincs megfelelő cikk.',
    relatedArticlesLabel: 'Kapcsolódó cikkek',
    shareLabel: 'Cikk megosztása',
    copyLinkLabel: 'Link másolása',
    spotlightBadge: 'Reflektorfényben',
    spotlightEyebrow: 'Reflektorfényben · Játékosportré',
    mjHofEyebrow: 'MJ.HOF · Hall of Fame Sorozat',
    homeTitle: 'Palánk alatt — Kosárlabda-történetek',
    homeDescription: 'Kosárlabda-történetek magyarul és angolul.'
  },
  en: {
    brand: 'Below the Rim',
    tagline: 'Basketball stories',
    skipLabel: 'Skip to article',
    navigationLabel: 'Main navigation',
    archiveLabel: 'Archive',
    allArticlesLabel: 'All articles',
    moreSoon: 'More stories are coming soon.',
    languageLabel: 'Choose language',
    authorLabel: 'By:',
    sourceLabel: 'Source:',
    minute: 'min read',
    backToTopLabel: 'Back to article ↑',
    backToTopHome: 'Back to top ↑',
    continueReading: 'Continue reading →',
    footerText: 'Independent basketball archive',
    menu: 'Menu',
    articles: 'Articles',
    about: 'About',
    aboutEyebrow: 'About',
    aboutTitle: 'Preserving basketball stories',
    aboutText:
      'Below the Rim is an independent basketball archive collecting memorable stories, interviews and reflections about the players, teams and moments that shaped the game. Articles are available in Hungarian translation and in their original English, with authors and sources credited. The archive aims to preserve stories from both on and off the court in an accessible and searchable format.',
    eyebrow: 'Archive stories from the world of basketball',
    heroTitleFirst: 'Legends.',
    heroTitleSecond: 'Memories.',
    heroTitleThird: 'Beyond the court.',
    heroText:
      'Reads about the players and the moments that do not always fit on the scoreboard.',
    lightMode: 'Turn on light theme',
    darkMode: 'Turn on dark theme',
    searchLabel: 'Search articles',
    searchPlaceholder: 'Search…',
    filterLabel: 'Filter by tag',
    clearFilters: 'Clear filters',
    noResults: 'No matching articles.',
    relatedArticlesLabel: 'Related articles',
    shareLabel: 'Share article',
    copyLinkLabel: 'Copy link',
    spotlightBadge: 'In the Spotlight',
    spotlightEyebrow: 'In the Spotlight · Player Profile',
    mjHofEyebrow: 'MJ.HOF · Hall of Fame Series',
    homeTitle: 'Below the Rim — Basketball stories',
    homeDescription: 'Basketball stories in Hungarian and English.'
  }
} as const;

export const tagLabels: Record<string, { hu: string; en: string }> = {
  'michael-jordan': { hu: 'Jordan', en: 'Jordan' },
  'chicago-bulls': { hu: 'Bulls', en: 'Bulls' },
  'hall-of-fame': { hu: 'Hírességek Csarnoka', en: 'Hall of Fame' },
  'new-york-knicks': { hu: 'Knicks', en: 'Knicks' },
  'miami-heat': { hu: 'Heat', en: 'Heat' },
  'rivalry': { hu: 'Rivalizálás', en: 'Rivalry' },
  'kobe-bryant': { hu: 'Kobe', en: 'Kobe' },
  'mamba-mentality': { hu: 'Mamba Mentalitás', en: 'Mamba Mentality' },
  'olympics': { hu: 'Olimpia', en: 'Olympics' },
  'sonics': { hu: 'Sonics', en: 'Sonics' },
  'playoffs': { hu: 'Rájátszás', en: 'Playoffs' },
  'in-the-spotlight': { hu: 'Reflektorfényben', en: 'InTheSpotlight' },
  'dikembe-mutombo': { hu: 'Mutombo', en: 'Mutombo' },
  'mj-hof': { hu: 'MJ.HOF', en: 'MJ.HOF' },
  'iconic-teams': { hu: 'Ikonikus Csapatok', en: 'Iconic Teams' }
};

export function formatTagLabel(tag: string, language: Language): string {
  const label = tagLabels[tag]?.[language] || tag;
  return `#${label.replace(/\s+/g, '')}`;
}

export function articlePath(language: Language, id: string): string {
  return `/articles/${language}/${id}.html`;
}

export function formatDate(value: string, language: Language): string {
  const date = new Date(`${value}T12:00:00Z`);
  return new Intl.DateTimeFormat(language === 'hu' ? 'hu-HU' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(date);
}

export function readingMinutesFromText(text: string): number {
  const cleaned = text
    .replace(/import\s+.*?from\s+['"].*?['"];?/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|\[\]()]/g, ' ')
    .trim();
  const words = cleaned ? cleaned.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 210));
}

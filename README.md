# Palánk alatt / Below the Rim

Kétnyelvű, reszponzív kosárlabda-archívum magyar fordításokkal és eredeti angol cikkekkel. A webhely **Astro 5 + MDX** alapú statikus oldalgenerálóval készül; a publikálás GitHub Actions segítségével, GitHub Pages-en történik.

Éles cím: https://www.palankalatt.hu/

## Az oldal működése

- A főoldal (`/`) az archívum belépőoldala, amely a legfrissebb cikk előnézetét, a keresőt, a címkeszűrést és a teljes cikklistát jeleníti meg.
- Minden cikk önálló, statikusan generált magyar és angol HTML-oldalt kap, ha az adott nyelvi tartalma rendelkezésre áll.
- A cikkoldalak teljes szövege, navigációja, kapcsolódó cikkei és SEO-metaadatai már a build során elkészült HTML-ben szerepelnek, így JavaScript nélkül is olvashatók.
- A keresés a cím, bevezető (`deck`), szerző és címkék alapján működik; a szöveges és címkeszűrés együtt is használható, mind az oldalsávból, mind a cikk fejlécéből.
- A világos/sötét téma és a kézi nyelvválasztás a böngésző helyi tárolójába (`localStorage`) kerül.
- A kiemelt sorozatok (`in-the-spotlight` / *Reflektorfényben*, valamint `mj-hof` / *MJ.HOF*) dedikált fejlécgombbal és saját cikkjelvénnyel rendelkeznek. Az `mj-hof` sorozat cikkei alapértelmezésben rejtve maradnak az oldalsávban, és az `MJ.HOF` szűrő kiválasztásakor jelennek meg.

### URL-ek

| Oldal | Útvonal |
| --- | --- |
| Főoldal | `/` |
| Magyar cikk | `/articles/hu/wennington-blocked-jordan-shot.html` |
| Angol cikk | `/articles/en/wennington-blocked-jordan-shot.html` |
| 404 hibaoldal | `/404.html` |
| Webhelytérkép | `/sitemap.xml` |
| Keresőrobotok beállításai | `/robots.txt` |

Az `astro.config.mjs` fájlban beállított `build.format: 'file'` gondoskodik róla, hogy a cikkoldalak pontosan `.html` végű útvonalon jelenjenek meg.

## Fájlszerkezet

```text
astro.config.mjs
package.json
tsconfig.json
.github/
  workflows/
    deploy.yml
public/
  CNAME
  favicon.svg
  robots.txt
  assets/
    <cikk-mappa>/
      kep.jpg
src/
  content.config.ts
  content/
    articles/
      hu/
        wennington-blocked-jordan-shot.mdx
      en/
        wennington-blocked-jordan-shot.mdx
  data/
    i18n.ts
    articles.ts
  components/
    Header.astro
    Hero.astro
    Sidebar.astro
    ShareBar.astro
    RelatedArticles.astro
    Footer.astro
    mdx/
      ArticleImage.astro
      YouTubeVideo.astro
      ArticleTable.astro
      PlayerProfile.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro
    404.astro
    sitemap.xml.ts
    articles/
      [lang]/
        [id].astro
  styles/
    global.css
```

| Fájl vagy mappa | Szerep |
| --- | --- |
| `src/content/articles/{hu,en}/*.mdx` | Cikkek magyar és angol MDX forrásfájljai |
| `src/content.config.ts` | Astro Content Collections Zod sémája (mezők és dátumok automatikus ellenőrzése) |
| `src/data/i18n.ts` | Központi feliratok (`labels`) és címkenevek (`tagLabels`) mindkét nyelven |
| `src/data/articles.ts` | Cikkek rendezése (`dateAdded` csökkenő, majd `articleId`), kapcsolódó cikkek és sorozat-URL-ek |
| `src/components/` | Közös UI-komponensek (fejléc, hero, oldalsáv, megosztás, kapcsolódó cikkek, lábléc) |
| `src/components/mdx/` | MDX cikkekben használható komponensek (kép, videó, táblázat, játékosprofil) |
| `src/layouts/BaseLayout.astro` | Közös HTML-váz, Google Analytics, téma-inicializálás és SEO blokkok |
| `src/pages/` | Főoldal, dinamikus cikkoldalak, 404 oldal és `/sitemap.xml` végpont |
| `src/styles/global.css` | Közös stíluslap (világos/sötét téma, tipográfia, reszponzív elrendezés) |
| `public/` | Statikus fájlok (`assets/`, `favicon.svg`, `robots.txt`, `CNAME`) |
| `.github/workflows/deploy.yml` | Automatikus build és publikálás GitHub Pages-re |

A build kimenete a `dist/` mappába kerül, amely a `.gitignore`-ban szerepel — a generált HTML fájlokat nem kell commitolni.

## Előfeltételek és helyi futtatás

- Node.js (LTS verzió javasolt, 20+) és `npm`.

Első alkalommal telepítsd a függőségeket:

```bash
npm install
```

Elérhető parancsok:

```bash
npm run dev       # Fejlesztői szerver hot-reloaddal (http://localhost:4321)
npm run build     # Éles statikus build a dist/ mappába
npm run preview   # Az elkészült dist/ mappa helyi ellenőrzése
```

## Új cikk létrehozása

### 1. MDX fájlok és azonosító

Hozz létre egy magyar és egy angol MDX fájlt azonos `articleId` névvel:

```text
src/content/articles/hu/uj-kosarlabda-tortenet.mdx
src/content/articles/en/uj-kosarlabda-tortenet.mdx
```

Az `articleId` legyen egyedi, kisbetűs, ékezet nélküli, kötőjellel tagolt (`a–z`, szám, `-`). Publikálás után ne változtasd, mert az URL ebből készül.

Példa MDX fájlra:

```mdx
---
articleId: "uj-kosarlabda-tortenet"
language: "hu"
title: "A cikk magyar címe"
deck: "Rövid magyar bevezető."
seoDescription: "Egyedi keresési és megosztási leírás."
date: "2009-08-24"
dateAdded: "2026-12-02"
author: "Az eredeti szerző neve"
source: "Az eredeti forrás neve"
tags: ["michael-jordan", "chicago-bulls"]
leadImage: "/assets/uj-kosarlabda-tortenet/kep.jpg"
leadImageAlt: "A kép tartalmának leírása."
previewText: "A cikk első bekezdése a főoldali előnézethez."
readingMinutes: 5
---

import ArticleImage from '../../../components/mdx/ArticleImage.astro';
import YouTubeVideo from '../../../components/mdx/YouTubeVideo.astro';
import ArticleTable from '../../../components/mdx/ArticleTable.astro';
import PlayerProfile from '../../../components/mdx/PlayerProfile.astro';

<ArticleImage
  src="/assets/uj-kosarlabda-tortenet/kep.jpg"
  alt="A kép tartalmának leírása."
  caption="Képaláírás és fotóforrás."
  eager={true}
/>

A cikk első bekezdése.

### Fejezetcím

> Az idézet szövege.

<ArticleImage
  src="/assets/uj-kosarlabda-tortenet/portre.jpg"
  alt="Portré leírása."
  caption="Képaláírás."
  layout="portrait"
/>

<YouTubeVideo
  src="https://youtu.be/VIDEO_ID"
  title="Videó címe"
  caption="Videó aláírása."
/>
```

### 2. Frontmatter mezők

| Mező | Kötelező | Jelentés |
| --- | --- | --- |
| `articleId` | Igen | A cikk URL-azonosítója |
| `language` | Igen | `"hu"` vagy `"en"` |
| `title` | Igen | Cikkcím és az oldalcím alapja |
| `deck` | Nem | Cím alatti bevezető |
| `seoDescription` | Nem | Egyedi meta- és megosztási leírás (hiányában `deck`, majd `title`) |
| `disclaimer` | Nem | Opcionális tájékoztató a cikk elején |
| `date` | Nem | Az eredeti cikk dátuma (`YYYY-MM-DD`); ha nincs, csak az olvasási idő jelenik meg |
| `dateAdded` | Nem | Archívumba kerülés dátuma (`YYYY-MM-DD`); ez alapján rendeződik a menü |
| `author` | Nem | Szerző neve |
| `source` | Nem | Forrás neve |
| `tags` | Nem | Címkeazonosítók tömbje |
| `leadImage` | Nem | A megosztási előnézet (Open Graph / Twitter / JSON-LD) képe (`/assets/...`) |
| `leadImageAlt` | Nem | A `leadImage` alternatív szövege |
| `previewText` | Nem | A főoldali cikk-előnézetben megjelenő első bekezdés |
| `readingMinutes` | Nem | Becsült olvasási idő percben (alapértelmezett: 1) |

### 3. Támogatott MDX komponensek

A normál Markdown elemek (`bekezdés`, `### alcím`, `> idézet`, félkövér, dőlt, linkek) mellett az alábbi komponensek érhetők el a `src/components/mdx/` mappából:

- `<ArticleImage src="/assets/..." alt="..." caption="..." layout="portrait" eager={true} />`
- `<YouTubeVideo src="https://youtu.be/..." title="..." caption="..." />` (automatikusan `youtube-nocookie.com` beágyazást készít)
- `<ArticleTable caption="..." headers={[...]} rows={[[...]]} />`
- `<PlayerProfile title="..." items={[{ label: "...", value: "..." }]} />`

### 4. Képek és címkék

- A képeket a `public/assets/<cikkazonosító>/` mappába helyezd, és `/assets/...` útvonallal hivatkozz rájuk. A kis- és nagybetűk egyezzenek a fájlnévvel.
- Új címke esetén **egyetlen helyen**, a `src/data/i18n.ts` fájl `tagLabels` objektumában add meg a magyar és angol megjelenítési nevet:

```ts
'new-york-knicks': { hu: 'Knicks', en: 'Knicks' }
```

## Nyelvválasztás és régi linkek

A főoldali nyelvválasztás sorrendje:

1. Korábbi kézi választás a `localStorage.language` értékében.
2. A `navigator.language` alapján magyar (`hu` vagy `hu-…`) böngészőnél magyar, minden más esetben angol.

A konkrét cikk-URL mindig elsőbbséget élvez: az `/articles/hu/….html` oldal magyar marad, a nyelvváltó pedig ugyanannak a cikknek a másik nyelvi változatára vezet.

A főoldalra érkező régi `#cikkazonosító` hivatkozások (pl. `/#wennington-blocked-jordan-shot`) automatikusan átirányítódnak a megfelelő `/articles/{lang}/{id}.html` oldalra, miközben a `#about` és `#article` horgonyok változatlanul működnek.

## Tesztelési ellenőrzőlista

- [ ] `npm run build` hiba és sémavalidációs figyelmeztetés nélkül lefut.
- [ ] `npm run preview` alatt a főoldal és mindkét nyelvi cikkoldal helyesen jelenik meg.
- [ ] A kereső, címkeszűrés (oldalsávból és cikk fejlécéből is), sorozatgombok (*Reflektorfényben*, *MJ.HOF*) és a törlés működik.
- [ ] A témaváltás, nyelvváltás, megosztás / link másolása és mobilmenü hibátlanul működik.
- [ ] A cikkoldal forrásában szerepel a helyes `lang`, `canonical`, `hreflang`, Open Graph / Twitter Card és `Article` JSON-LD.
- [ ] A `/sitemap.xml`, `/robots.txt` és `/404.html` elérhető.

## Publikálás GitHub Pages-re

A publikálás automatikus a `.github/workflows/deploy.yml` workflow-val:

1. A GitHub repository **Settings → Pages → Build and deployment → Source** beállítása legyen **`GitHub Actions`**.
2. A `public/CNAME` fájl tartalmazza az egyéni domaint (`www.palankalatt.hu`), és a HTTPS-kényszerítés legyen bekapcsolva.
3. A `main` ágra történő push (vagy merge) automatikusan elindítja az Astro buildet és frissíti az éles oldalt.

### Éles ellenőrzés

- https://www.palankalatt.hu/
- https://www.palankalatt.hu/robots.txt
- https://www.palankalatt.hu/sitemap.xml
- Egy magyar és egy angol cikk közvetlen címe.

Strukturált adatok ellenőrzése:
- https://search.google.com/test/rich-results
- https://validator.schema.org/

## Gyakori hibák

| Tünet | Ellenőrzés vagy javítás |
| --- | --- |
| Build hiba: frontmatter validáció | Ellenőrizd a kötelező mezőket és a `YYYY-MM-DD` dátumformátumot (`src/content.config.ts`). |
| MDX szintaktikai hiba idézőjeleknél | A JSX komponens attribútumaiban idézőjelet tartalmazó szöveget kapcsos zárójelben adj meg: `caption={"Szöveg \"idézettel\""}`. |
| Kép nem töltődik | A képfájl a `public/assets/...` alatt legyen, az útvonal `/assets/...`-tal kezdődjön, és egyezzen a kis-/nagybetű. |
| Új címke azonosítóként jelenik meg | Add hozzá a fordítását a `src/data/i18n.ts` `tagLabels` objektumához. |
| Google Analytics | A `G-52FKW0WEGT` mérőkód központilag a `src/layouts/BaseLayout.astro` fájlban szerepel (a 404 oldal kivételével minden oldal örökli). |

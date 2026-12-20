import { access, readFile, readdir } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';

const repositoryRoot = process.cwd();
const publicRoot = resolve(repositoryRoot, 'src');
const canonicalHost = 'https://zacemmel.com';
const expectedIndexableRoutes = new Set([
  '/',
  '/services/',
  '/contact/',
  '/about/',
  '/privacy/',
]);

const failures = [];
const checks = [];
const titlesByValue = new Map();
const descriptionsByValue = new Map();

function pass(message) {
  checks.push(`PASS ${message}`);
}

function fail(message) {
  failures.push(message);
  checks.push(`FAIL ${message}`);
}

function normalizeSlashes(value) {
  return value.split(sep).join('/');
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(absolutePath));
    } else {
      files.push(absolutePath);
    }
  }

  return files;
}

function routeForFile(filePath) {
  const relativePath = normalizeSlashes(relative(publicRoot, filePath));
  if (relativePath === 'index.html') {
    return '/';
  }
  if (relativePath.endsWith('/index.html')) {
    return `/${relativePath.slice(0, -'index.html'.length)}`;
  }
  return null;
}

function getTags(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'gi'))].map((match) => match[0]);
}

function getElements(html, tagName) {
  return [...html.matchAll(new RegExp(`<${tagName}\\b([^>]*)>([\\s\\S]*?)<\\/${tagName}>`, 'gi'))].map((match) => ({
    open: `<${tagName}${match[1]}>`,
    inner: match[2],
  }));
}

function getAttribute(tag, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = tag.match(new RegExp(`\\b${escapedName}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return match ? match[1] : null;
}

function getMeta(html, attribute, value) {
  return getTags(html, 'meta').filter((tag) => getAttribute(tag, attribute)?.toLowerCase() === value.toLowerCase());
}

function getLinkTags(html, rel) {
  return getTags(html, 'link').filter((tag) => (getAttribute(tag, 'rel') || '').toLowerCase().split(/\s+/).includes(rel));
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function visibleText(value) {
  return decodeEntities(value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).trim();
}

function idsIn(html) {
  return new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]));
}

async function resolvePublicFile(pathname) {
  const cleanPath = pathname.replace(/^\/+/, '');
  const directoryCandidate = join(publicRoot, cleanPath, 'index.html');
  const fileCandidate = join(publicRoot, cleanPath || 'index.html');
  const candidates = cleanPath.endsWith('/') || !cleanPath
    ? [directoryCandidate, fileCandidate]
    : [fileCandidate, directoryCandidate];

  for (const candidate of candidates) {
    const normalized = resolve(candidate);
    if (normalized === publicRoot || normalized.startsWith(`${publicRoot}${sep}`)) {
      try {
        await access(normalized);
        return normalized;
      } catch {
        continue;
      }
    }
  }

  return null;
}

function localPathFromUrl(value) {
  if (!value || value.startsWith('//') || /^https?:/i.test(value) || /^(mailto:|tel:|javascript:|data:)/i.test(value)) {
    return null;
  }
  if (value.startsWith('#')) {
    return { pathname: '/', fragment: value.slice(1) };
  }

  const withoutQuery = value.split(/[?#]/, 1)[0];
  const fragment = value.includes('#') ? value.split('#', 2)[1].split('?')[0] : '';
  if (!withoutQuery.startsWith('/')) {
    return null;
  }
  return { pathname: withoutQuery || '/', fragment };
}

function checkLength(value, label, minimum, maximum, filePath) {
  if (value.length < minimum || value.length > maximum) {
    fail(`${filePath}: ${label} length ${value.length} is outside ${minimum}-${maximum}`);
  }
}

const allFiles = await walk(publicRoot);
const htmlFiles = allFiles.filter((file) => extname(file).toLowerCase() === '.html').sort();
const pageData = new Map();

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const route = routeForFile(file);
  if (!route) {
    fail(`${normalizeSlashes(relative(repositoryRoot, file))}: HTML file is not served by a route directory`);
    continue;
  }
  pageData.set(route, { file, html, ids: idsIn(html) });
}

const routes = new Set(pageData.keys());
for (const expectedRoute of expectedIndexableRoutes) {
  if (!routes.has(expectedRoute)) {
    fail(`Expected public route is missing: ${expectedRoute}`);
  }
}

for (const [route, page] of pageData) {
  const relativeFile = normalizeSlashes(relative(repositoryRoot, page.file));
  const robotsContent = getMeta(page.html, 'name', 'robots').map((tag) => getAttribute(tag, 'content') || '').join(' ').toLowerCase();
  const isNoIndex = robotsContent.includes('noindex');

  if (isNoIndex) {
    if (getLinkTags(page.html, 'canonical').length > 0) {
      fail(`${relativeFile}: noindex utility route must not declare a canonical URL`);
    }
  } else {
    if (!expectedIndexableRoutes.has(route)) {
      fail(`${relativeFile}: unexpected indexable route ${route}; classify it explicitly before release`);
    }

    const titles = [...page.html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((match) => visibleText(match[1]));
    if (titles.length !== 1 || !titles[0]) {
      fail(`${relativeFile}: expected exactly one non-empty title`);
    } else {
      checkLength(titles[0], 'title', 10, 70, relativeFile);
      titlesByValue.set(titles[0], [...(titlesByValue.get(titles[0]) || []), route]);
    }

    const descriptions = getMeta(page.html, 'name', 'description').map((tag) => decodeEntities(getAttribute(tag, 'content') || '').trim());
    if (descriptions.length !== 1 || !descriptions[0]) {
      fail(`${relativeFile}: expected exactly one non-empty meta description`);
    } else {
      checkLength(descriptions[0], 'meta description', 50, 160, relativeFile);
      descriptionsByValue.set(descriptions[0], [...(descriptionsByValue.get(descriptions[0]) || []), route]);
    }

    const canonicalTags = getLinkTags(page.html, 'canonical');
    const canonical = canonicalTags.length === 1 ? getAttribute(canonicalTags[0], 'href') : null;
    const expectedCanonical = `${canonicalHost}${route}`;
    if (canonicalTags.length !== 1 || canonical !== expectedCanonical) {
      fail(`${relativeFile}: canonical must be exactly ${expectedCanonical}`);
    }

    const headings = [...page.html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({ level: Number(match[1]), text: visibleText(match[2]) }));
    if (headings.filter((heading) => heading.level === 1).length !== 1) {
      fail(`${relativeFile}: expected exactly one H1`);
    }
    if (headings.some((heading) => !heading.text)) {
      fail(`${relativeFile}: headings must have accessible text`);
    }
    for (let index = 1; index < headings.length; index += 1) {
      if (headings[index].level - headings[index - 1].level > 1) {
        fail(`${relativeFile}: heading hierarchy skips from H${headings[index - 1].level} to H${headings[index].level}`);
      }
    }

    for (const property of ['og:type', 'og:title', 'og:description', 'og:url']) {
      const tags = getMeta(page.html, 'property', property);
      if (tags.length !== 1 || !(getAttribute(tags[0], 'content') || '').trim()) {
        fail(`${relativeFile}: expected one non-empty ${property} value`);
      }
    }
    const ogUrl = getMeta(page.html, 'property', 'og:url')[0];
    if (ogUrl && getAttribute(ogUrl, 'content') !== expectedCanonical) {
      fail(`${relativeFile}: og:url must match the canonical URL`);
    }

    const jsonLd = getTags(page.html, 'script').filter((tag) => getAttribute(tag, 'type') === 'application/ld+json');
    for (const scriptTag of jsonLd) {
      const start = page.html.indexOf(scriptTag) + scriptTag.length;
      const end = page.html.indexOf('</script>', start);
      try {
        JSON.parse(page.html.slice(start, end));
      } catch {
        fail(`${relativeFile}: JSON-LD is not valid JSON`);
      }
    }
    if (route === '/' && !jsonLd.some((scriptTag) => {
      const start = page.html.indexOf(scriptTag) + scriptTag.length;
      const end = page.html.indexOf('</script>', start);
      try {
        return JSON.parse(page.html.slice(start, end))['@type'] === 'ProfessionalService';
      } catch {
        return false;
      }
    })) {
      fail(`${relativeFile}: homepage must contain ProfessionalService JSON-LD`);
    }
  }

  const ids = [...page.html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((match) => match[1]);
  if (new Set(ids).size !== ids.length) {
    fail(`${relativeFile}: duplicate id attribute`);
  }

  for (const tag of getTags(page.html, 'img')) {
    const alt = getAttribute(tag, 'alt');
    if (alt === null) {
      fail(`${relativeFile}: every image must have an alt attribute`);
    }
    if (alt && (!getAttribute(tag, 'width') || !getAttribute(tag, 'height'))) {
      fail(`${relativeFile}: informative images must declare width and height`);
    }
  }

  for (const tag of getTags(page.html, 'svg')) {
    if (getAttribute(tag, 'aria-hidden') !== 'true' && !getAttribute(tag, 'aria-label')) {
      fail(`${relativeFile}: SVG must be hidden or have an accessible label`);
    }
  }

  for (const element of getElements(page.html, 'a')) {
    const name = getAttribute(element.open, 'aria-label') || visibleText(element.inner);
    if (!name) {
      fail(`${relativeFile}: link must have accessible text or an aria-label`);
    }
  }

  for (const element of getElements(page.html, 'button')) {
    const name = getAttribute(element.open, 'aria-label') || visibleText(element.inner);
    if (!name) {
      fail(`${relativeFile}: button must have accessible text or an aria-label`);
    }
  }

  for (const tag of getTags(page.html, 'input').concat(getTags(page.html, 'textarea'), getTags(page.html, 'select'))) {
    const type = (getAttribute(tag, 'type') || '').toLowerCase();
    if (type === 'hidden') {
      continue;
    }
    const id = getAttribute(tag, 'id');
    const describedBy = (getAttribute(tag, 'aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (!id && !getAttribute(tag, 'aria-label') && !getAttribute(tag, 'aria-labelledby')) {
      fail(`${relativeFile}: form control must have an id, aria-label or aria-labelledby`);
    }
    if (id && !new RegExp(`<label\\b[^>]*\\bfor=["']${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(page.html) && !getAttribute(tag, 'aria-label') && !getAttribute(tag, 'aria-labelledby')) {
      fail(`${relativeFile}: form control #${id} must have a matching label`);
    }
    for (const reference of describedBy) {
      if (!page.ids.has(reference)) {
        fail(`${relativeFile}: aria-describedby references missing #${reference}`);
      }
    }
  }

  for (const referenceAttribute of ['aria-labelledby', 'aria-controls']) {
    for (const tag of [...page.html.matchAll(new RegExp(`<[^>]+\\b${referenceAttribute}=["']([^"']+)["'][^>]*>`, 'gi'))]) {
      for (const reference of tag[1].split(/\s+/)) {
        if (!page.ids.has(reference)) {
          fail(`${relativeFile}: ${referenceAttribute} references missing #${reference}`);
        }
      }
    }
  }

  for (const tag of getTags(page.html, 'a').concat(getTags(page.html, 'img'), getTags(page.html, 'script'), getTags(page.html, 'link'))) {
    const value = getAttribute(tag, tag.toLowerCase().startsWith('<a') || tag.toLowerCase().startsWith('<link') ? 'href' : 'src');
    const local = localPathFromUrl(value);
    if (!local) {
      continue;
    }
    const target = await resolvePublicFile(local.pathname);
    if (!target) {
      fail(`${relativeFile}: local target does not resolve: ${value}`);
      continue;
    }
    if (local.fragment && extname(target).toLowerCase() === '.html') {
      const targetHtml = await readFile(target, 'utf8');
      if (!idsIn(targetHtml).has(local.fragment)) {
        fail(`${relativeFile}: fragment target does not exist: ${value}`);
      }
    }
  }
}

for (const [title, matchingRoutes] of titlesByValue) {
  if (matchingRoutes.length > 1) {
    fail(`Duplicate title across routes (${matchingRoutes.join(', ')}): ${title}`);
  }
}
for (const [description, matchingRoutes] of descriptionsByValue) {
  if (matchingRoutes.length > 1) {
    fail(`Duplicate meta description across routes (${matchingRoutes.join(', ')}): ${description}`);
  }
}

const sitemapPath = join(publicRoot, 'sitemap.xml');
const sitemap = await readFile(sitemapPath, 'utf8');
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1].trim());
const expectedSitemap = [...expectedIndexableRoutes].map((route) => `${canonicalHost}${route}`).sort();
if (!sitemap.includes('<urlset') || sitemapLocs.length === 0) {
  fail('sitemap.xml must contain a URL set with at least one location');
}
if (!sitemap.includes('</urlset>')) {
  fail('sitemap.xml must have a closing urlset element');
}
if (new Set(sitemapLocs).size !== sitemapLocs.length) {
  fail('sitemap.xml contains duplicate URLs');
}
if (JSON.stringify([...sitemapLocs].sort()) !== JSON.stringify(expectedSitemap)) {
  fail(`sitemap.xml URLs must exactly match: ${expectedSitemap.join(', ')}`);
}
if (sitemapLocs.some((url) => !url.startsWith(`${canonicalHost}/`))) {
  fail('sitemap.xml contains a non-canonical host or non-HTTPS URL');
}

const robots = await readFile(join(publicRoot, 'robots.txt'), 'utf8');
if (!/^Sitemap:\s*https:\/\/zacemmel\.com\/sitemap\.xml\s*$/im.test(robots)) {
  fail('robots.txt must name the canonical sitemap URL');
}
if (/^Disallow:\s*\/\s*$/im.test(robots)) {
  fail('robots.txt must not disallow the entire site');
}

const forbiddenNames = /(^|[\\/])(?:\.git|\.github|docs|AGENTS\.md|CONTACT-FORM\.md|\.env(?:\.|$)|credentials|secrets?)(?:[\\/]|$)/i;
for (const file of allFiles) {
  if (forbiddenNames.test(normalizeSlashes(relative(publicRoot, file)))) {
    fail(`${normalizeSlashes(relative(repositoryRoot, file))}: private file or directory is inside the public deployment root`);
  }
}

const css = await readFile(join(publicRoot, 'styles.css'), 'utf8');
for (const requiredPattern of [':focus-visible', 'prefers-reduced-motion', '--color-accent', '--color-text']) {
  if (!css.includes(requiredPattern)) {
    fail(`styles.css is missing required accessibility/design token: ${requiredPattern}`);
  }
}

const staticWebAppConfig = JSON.parse(await readFile(join(publicRoot, 'staticwebapp.config.json'), 'utf8'));
if (staticWebAppConfig.navigationFallback?.exclude?.includes('/.well-known/*')) {
  pass('well-known resources are excluded from the SPA fallback');
} else {
  fail('staticwebapp.config.json must exclude /.well-known/* from the SPA fallback');
}

function parseHexColor(value) {
  const match = value?.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) {
    return null;
  }
  const expanded = match[1].length === 3
    ? match[1].split('').map((channel) => `${channel}${channel}`).join('')
    : match[1];
  return [0, 2, 4].map((offset) => Number.parseInt(expanded.slice(offset, offset + 2), 16) / 255);
}

function relativeLuminance(rgb) {
  const channels = rgb.map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
}

function contrastRatio(first, second) {
  const firstLuminance = relativeLuminance(first);
  const secondLuminance = relativeLuminance(second);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

const cssColors = Object.fromEntries([...css.matchAll(/(--[a-z-]+)\s*:\s*(#[0-9a-f]{6}(?![0-9a-f])|#[0-9a-f]{3}(?![0-9a-f]))/gi)].map((match) => [match[1], match[2]]));
const contrastPairs = [
  ['--color-text', '--color-bg', 4.5],
  ['--color-muted', '--color-bg', 4.5],
  ['--color-accent', '--color-bg', 4.5],
  ['--color-accent-hover', '--color-bg', 4.5],
];
for (const [foregroundName, backgroundName, minimum] of contrastPairs) {
  const foreground = parseHexColor(cssColors[foregroundName]);
  const background = parseHexColor(cssColors[backgroundName]);
  if (!foreground || !background) {
    fail(`styles.css is missing a valid color token for contrast check: ${foregroundName} or ${backgroundName}`);
    continue;
  }
  const ratio = contrastRatio(foreground, background);
  if (ratio < minimum) {
    fail(`Color contrast ${foregroundName} on ${backgroundName} is ${ratio.toFixed(2)}:1, below ${minimum}:1`);
  }
}

const filesWithPossibleSecrets = allFiles.filter((file) => /\.(html|css|js|json|txt|svg)$/i.test(file));
for (const file of filesWithPossibleSecrets) {
  const content = await readFile(file, 'utf8');
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|AIza[0-9A-Za-z_-]{20,}|password\s*[:=]\s*["'][^"']+/i.test(content)) {
    fail(`${normalizeSlashes(relative(repositoryRoot, file))}: possible secret detected in public source`);
  }
}

for (const [route, page] of pageData) {
  if (!getMeta(page.html, 'name', 'robots').some((tag) => (getAttribute(tag, 'content') || '').toLowerCase().includes('noindex'))) {
    pass(`${route} metadata and semantic checks`);
  } else {
    pass(`${route} utility route is marked noindex`);
  }
}
pass('internal links and local assets resolve');
pass('sitemap and robots.txt are consistent');
pass('public deployment boundary is clean');
pass('deterministic accessibility safeguards are present');

for (const check of checks) {
  console.log(check);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} deterministic site check(s) failed.`);
  process.exitCode = 1;
} else {
  console.log(`\nAll deterministic site checks passed for ${pageData.size} HTML route(s).`);
}

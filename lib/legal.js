// Legal documents written in Markdown, read and converted to HTML at build time.
//
// The files in content/photocleanup/ are copies. The originals are in the app's own
// repository, and its sync workflow overwrites these, so an edit made here is lost.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

const FRONT_MATTER = /^---\n([\s\S]*?)\n---\n/;

// The front matter is flat `key: value` lines, with no nesting and no quoting.
function parseFrontMatter(block) {
  return Object.fromEntries(
    block.split('\n').map((line) => {
      const colon = line.indexOf(':');
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
}

// 2026-12-31 → 31.12.2026.
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}.`;
}

// path — the document under content/, without the extension: 'photocleanup/privacy-policy'
//
// A missing title or date fails the build, so the last good version stays published.
export function readLegalDocument(path) {
  const source = readFileSync(join(process.cwd(), 'content', `${path}.md`), 'utf8');
  const match = source.match(FRONT_MATTER);
  if (!match) throw new Error(`content/${path}.md has no front matter`);

  const { title, subtitle, app, effectiveDate } = parseFrontMatter(match[1]);
  if (!title || !app || !/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate)) {
    throw new Error(`content/${path}.md needs a title, an app and a YYYY-MM-DD effectiveDate`);
  }

  return {
    title,
    subtitle,
    app,
    lastUpdated: formatDate(effectiveDate),
    html: remark().use(remarkHtml).processSync(source.slice(match[0].length)).toString(),
  };
}

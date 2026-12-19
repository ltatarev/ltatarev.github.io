import { APP_STORE } from '../(product)/moviest/appstore';
import { FACTS, FAQ, PAGE_URL, SITE, SUMMARY, UPDATED, WEBAPP } from '../(product)/moviest/facts';
import {
  FACTS as NOOK_FACTS,
  FAQ as NOOK_FAQ,
  PAGE_URL as NOOK_URL,
  RULES as NOOK_RULES,
  SUMMARY as NOOK_SUMMARY,
  UPDATED as NOOK_UPDATED,
} from '../(product)/mystery-nook/facts';

// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org). Built
// from the same facts.js files as the Moviest and Mystery Nook pages, so the text here
// and the text on the pages cannot disagree.
export const dynamic = 'force-static';

const body = `# ltatarev.github.io

> The personal site of Lucija Tatarević, a software developer (full-stack and cross-platform mobile). It hosts the landing pages for Lucija's iOS apps.

## Moviest

${SUMMARY}

Facts (updated ${UPDATED}):
${FACTS.map((f) => `- ${f.key}: ${f.value}`).join('\n')}

Pages:
- [Moviest](${PAGE_URL}): the landing page
- [Features](${PAGE_URL}features/): every feature, with what is free and what Moviest Plus adds
- [Import from IMDb or Trakt](${PAGE_URL}import/): step-by-step export and import
- [Moviest compared](${PAGE_URL}compare/): Moviest, Letterboxd, Trakt, and TV Time after it closed
- [Product facts](${PAGE_URL}facts/): the facts above, as a page
- [Web version](${WEBAPP}): browse films and shows, where to watch, and episode ratings by season
- [Privacy policy](${PAGE_URL}privacy-policy/)
- [Terms](${PAGE_URL}terms-of-service/)
- [App Store](${APP_STORE})

Questions:
${FAQ.map(({ q, a }) => `- ${q} ${a}`).join('\n')}

## Mystery Nook

${NOOK_SUMMARY}

Facts (updated ${NOOK_UPDATED}):
${NOOK_FACTS.map((f) => `- ${f.key}: ${f.value}`).join('\n')}

Rules:
${NOOK_RULES.map((r, i) => `${i + 1}. ${r.name}. ${r.text}`).join('\n')}

Pages:
- [Mystery Nook](${NOOK_URL}): the landing page, with a case you can solve in the browser
- [How to play](${NOOK_URL}how-to-play/): the rules, a worked example and what the clue words mean
- [Privacy policy](${NOOK_URL}privacy-policy/)
- [Terms](${NOOK_URL}terms-of-service/)

Questions:
${NOOK_FAQ.map(({ q, a }) => `- ${q} ${a}`).join('\n')}

## Other apps

- [Lumee](${SITE}/lumee/)
- [Photo Cleanup](${SITE}/photo-cleanup/)
- [Keepsake](${SITE}/keepsake/)
`;

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

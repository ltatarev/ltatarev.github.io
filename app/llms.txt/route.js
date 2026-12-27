const SITE = 'https://ltatarev.github.io';

// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org). Moviest and
// Mystery Nook have their own sites, each with its own /llms.txt.
export const dynamic = 'force-static';

const body = `# ltatarev.github.io

> The personal site of Lucija Tatarević, a software developer (full-stack and cross-platform mobile). It hosts the landing pages for Lucija's iOS apps.

## Apps

- [Moviest](https://moviest.neatlittle.app/): a free film and TV tracker for iPhone and iPad, on its own site ([llms.txt](https://moviest.neatlittle.app/llms.txt))
- [Lumee](${SITE}/lumee/)
- [Photo Cleanup](${SITE}/photo-cleanup/)
- [Keepsake](${SITE}/keepsake/)
- [Mystery Nook](https://mysterynook.neatlittle.app/): a cozy logic mystery puzzle game, on its own site ([llms.txt](https://mysterynook.neatlittle.app/llms.txt))
`;

export function GET() {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

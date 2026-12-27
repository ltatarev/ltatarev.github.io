// Moviest has its own site now, in the the-moviest repository: moviest.neatlittle.app.
// It holds the landing page, the feature, import, compare and facts pages, and the
// browsing pages that were at the-moviest.vercel.app.
//
// What is left here is one page per old address:
//
//   /moviest/, features/, import/, compare/, facts/   send the visitor on.
//   privacy-policy/, terms-of-service/                stay real pages. The app and its
//                      App Store listing open these two addresses, so they must keep
//                      answering here. A change to the policy or the terms on the new
//                      site must be made here too, until an app version opens them there.
//
// GitHub Pages cannot answer with a redirect, so a page that sends the visitor on does
// it three ways: a script that keeps the #fragment, a meta refresh for a reader without
// JavaScript, and a canonical link so a search engine moves the old address's standing
// to the new one. The same pattern as app/(product)/mystery-nook/Moved.js.
export const MOVIEST_SITE = 'https://moviest.neatlittle.app';

export function movedMetadata(path) {
  return {
    title: 'Moviest has moved',
    description: 'Moviest is now at moviest.neatlittle.app.',
    keywords: null,
    alternates: { canonical: `${MOVIEST_SITE}${path}` },
  };
}

const page = {
  margin: 0,
  minHeight: '100vh',
  display: 'grid',
  placeContent: 'center',
  padding: '2rem',
  textAlign: 'center',
};

export function Moved({ path }) {
  const url = `${MOVIEST_SITE}${path}`;
  return (
    <main style={page}>
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(url)}+location.hash)`,
        }}
      />
      <p>
        Moviest has moved to{' '}
        <a href={url} style={{ textDecoration: 'underline' }}>
          moviest.neatlittle.app
        </a>
        .
      </p>
    </main>
  );
}

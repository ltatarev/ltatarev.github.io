// Mystery Nook has its own site now, in its own repository: mysterynook.neatlittle.app.
// What is left here is one page per old address, because the app, the App Store
// listing and links on other sites still name the old addresses.
//
// The landing page and how-to-play always send the visitor on. The privacy policy and
// the terms have a switch, LEGAL_MOVED below:
//
//   off (the default)  they are real pages here. The first version of the app opens
//                      these two addresses in a web view in Settings, and that web
//                      view sends every other site to Safari. A redirect would put
//                      the player out of the app.
//   on                 they send the visitor on, like the other two.
//
// The switch is the repository variable NOOK_LEGAL_MOVED, which the deploy workflow
// hands to the build. Turn it on when a version of the app that opens the new
// addresses is out (see README.md, "Mystery Nook switch"). Until then, a change to the
// policy or the terms on the new site must be made in Policy.js and Terms.js too.
//
// GitHub Pages cannot answer with a redirect, so a page that sends the visitor on does
// it three ways: a script that keeps the #fragment (the support link is
// /mystery-nook/#questions), a meta refresh for a reader without JavaScript, and a
// canonical link so a search engine moves the old address's standing to the new one.
export const LEGAL_MOVED = process.env.NOOK_LEGAL_MOVED === 'true';

export const NOOK_SITE = 'https://mysterynook.neatlittle.app';

export function movedMetadata(path) {
  return {
    title: 'Mystery Nook has moved',
    description: 'Mystery Nook is now at mysterynook.neatlittle.app.',
    keywords: null,
    alternates: { canonical: `${NOOK_SITE}${path}` },
  };
}

const page = {
  margin: 0,
  minHeight: '100vh',
  display: 'grid',
  placeContent: 'center',
  padding: '2rem',
  textAlign: 'center',
  font: '1.0625rem/1.5 Georgia, serif',
  color: '#2b2340',
  background: '#f6f0e6',
};

export function Moved({ path }) {
  const url = `${NOOK_SITE}${path}`;
  return (
    <main style={page}>
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(url)}+location.hash)`,
        }}
      />
      <p>
        Mystery Nook has moved to <a href={url}>mysterynook.neatlittle.app</a>.
      </p>
    </main>
  );
}

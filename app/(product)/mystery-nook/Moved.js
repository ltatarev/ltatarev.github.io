// Mystery Nook has its own site now, in its own repository. What is left here is one
// small page per old address that sends the visitor on, because the app's Settings, the
// App Store listing and links on other sites still name the old addresses.
//
// GitHub Pages cannot answer with a redirect, so the page does it three ways: a script
// that keeps the #fragment (the support link is /mystery-nook/#questions), a meta
// refresh for a reader without JavaScript, and a canonical link so a search engine
// moves the old address's standing to the new one.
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

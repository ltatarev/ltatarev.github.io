// Lumee has its own site now, in the web/ folder of the app's repository:
// lumee.neatlittle.app. What is left here is one page per old address, because app
// builds already installed and links on other sites still name the old addresses.
//
// The privacy policy and the terms send the visitor on too. The app opens them in a web
// view that follows a redirect to another site, so the reader stays in the app.
//
// GitHub Pages cannot answer with a redirect, so each page does it three ways: a script
// that keeps the #fragment, a meta refresh for a reader without JavaScript, and a
// canonical link so a search engine moves the old address's standing to the new one.
// The same pattern as app/(product)/mystery-nook/Moved.js.
const LUMEE_SITE = 'https://lumee.neatlittle.app';

export function movedMetadata(path) {
  return {
    title: 'Lumee has moved',
    description: 'Lumee is now at lumee.neatlittle.app.',
    keywords: null,
    alternates: { canonical: `${LUMEE_SITE}${path}` },
  };
}

const page = {
  margin: 0,
  minHeight: '100vh',
  display: 'grid',
  placeContent: 'center',
  padding: '2rem',
  textAlign: 'center',
  font: '1.0625rem/1.5 system-ui, sans-serif',
  color: '#222222',
  background: '#efe2f9',
};

export function Moved({ path }) {
  const url = `${LUMEE_SITE}${path}`;
  return (
    <main style={page}>
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(url)}+location.hash)`,
        }}
      />
      <p>
        Lumee has moved to <a href={url}>lumee.neatlittle.app</a>.
      </p>
    </main>
  );
}

import './photo-cleanup.css';

// The stylesheet and theme colour are pinned to this segment rather than to the
// (product) group, so Lumee's lilac tokens and this app's paper and blue ones never
// share a document. See app/(product)/layout.js.
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f6f2ea',
};

export default function PhotoCleanupLayout({ children }) {
  return children;
}

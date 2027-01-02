import { DocWindow } from '@/components/ui/DocWindow';
import { readLegalDocument } from '@/lib/legal';
import styles from './LegalPage.module.css';

// The published home of Photo Cleanup's legal documents. The address is /photocleanup/,
// without the hyphen of the product page, because the documents themselves and the app
// name it: do not move it.
export function legalMetadata(slug) {
  const { title, app } = readLegalDocument(`photocleanup/${slug}`);
  return {
    title: `${title} - ${app}`,
    description: `${title} for the ${app} iOS app.`,
    alternates: { canonical: `/photocleanup/${slug}/` },
  };
}

export function LegalPage({ slug }) {
  const { title, subtitle, lastUpdated, html } = readLegalDocument(`photocleanup/${slug}`);
  return (
    <DocWindow eyebrow="/ photocleanup" title={title}>
      {subtitle ? (
        <p>
          <strong>{subtitle}</strong>
        </p>
      ) : null}
      <p>
        <strong>Last Updated:</strong> {lastUpdated}
      </p>
      <div className={styles.text} dangerouslySetInnerHTML={{ __html: html }} />
    </DocWindow>
  );
}

import { LegalPage, legalMetadata } from '../LegalPage';

const SLUG = 'terms-of-service';

export const metadata = legalMetadata(SLUG);

export default function TermsOfServicePage() {
  return <LegalPage slug={SLUG} />;
}

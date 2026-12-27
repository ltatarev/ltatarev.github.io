import { LEGAL_MOVED, Moved, movedMetadata } from '../Moved';
import { TermsPage, pageMetadata } from './Terms';

const PATH = '/terms-of-service/';

// A real page or a redirect: see the switch in ../Moved.js.
export const metadata = LEGAL_MOVED ? movedMetadata(PATH) : pageMetadata;

export default function Page() {
  return LEGAL_MOVED ? <Moved path={PATH} /> : <TermsPage />;
}

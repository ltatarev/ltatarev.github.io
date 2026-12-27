import { LEGAL_MOVED, Moved, movedMetadata } from '../Moved';
import { PrivacyPolicyPage, pageMetadata } from './Policy';

const PATH = '/privacy-policy/';

// A real page or a redirect: see the switch in ../Moved.js.
export const metadata = LEGAL_MOVED ? movedMetadata(PATH) : pageMetadata;

export default function Page() {
  return LEGAL_MOVED ? <Moved path={PATH} /> : <PrivacyPolicyPage />;
}

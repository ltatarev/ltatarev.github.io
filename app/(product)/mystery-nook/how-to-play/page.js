import { Moved, movedMetadata } from '../Moved';

const PATH = '/how-to-play/';

export const metadata = movedMetadata(PATH);

export default function Page() {
  return <Moved path={PATH} />;
}

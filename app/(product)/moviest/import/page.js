import { Moved, movedMetadata } from '../Moved';

const PATH = '/import';

export const metadata = movedMetadata(PATH);

export default function Page() {
  return <Moved path={PATH} />;
}

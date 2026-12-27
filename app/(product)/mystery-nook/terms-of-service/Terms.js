import { EMAIL } from '../appstore';
import { LegalDoc } from '../LegalDoc';
import { NOOK_SITE } from '../Moved';

// DRAFT before launch. TODO(Lu) marks what only Lu can confirm.

const UPDATED = '26 December 2026';

const TITLE = 'Mystery Nook terms of service';
const DESCRIPTION =
  'The terms for using Mystery Nook: one-time purchases through Apple, no subscription, and plain words about warranty and law.';

// The copy that governs is on the new site, so that is the canonical address.
export const pageMetadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${NOOK_SITE}/terms-of-service/` },
  openGraph: {
    type: 'article',
    url: '/mystery-nook/terms-of-service/',
    title: TITLE,
    description: DESCRIPTION,
  },
  // Without this the page gets the root layout's card, which is the portfolio's.
  // No picture, the same as the Open Graph tags above.
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

const summary = (
  <>
    <p>
      The app is for your own use. Purchases are one-time and go through Apple. There is no
      subscription.
    </p>
    <p>
      Apple handles refunds. The puzzles, art and text belong to me. The app comes as it is, with no
      promises.
    </p>
  </>
);

const sections = [
  {
    id: 'provider',
    title: 'Who provides the app',
    body: (
      <p>
        Mystery Nook is provided by <b>Lucija Tatarević</b>, an individual (“I”). By using the app
        you agree to these terms. If you do not agree, please do not use it.
      </p>
    ),
  },
  {
    id: 'licence',
    title: 'Your licence',
    body: (
      <>
        <p>
          I give you a personal licence to use the app on your own devices. It is not exclusive and
          you cannot transfer it. The app is licensed to you, not sold.
        </p>
        <p>
          Apple’s standard licensed application end user licence agreement (EULA) applies as well.
          If the two differ, Apple’s EULA comes first.
        </p>
        <p>Please do not copy, sell or rent the app, or take it apart to get at its code.</p>
      </>
    ),
  },
  {
    id: 'purchases',
    title: 'Purchases',
    body: (
      <>
        <p>
          Paid books, library cards, card upgrades and hint packs are one-time purchases. There is
          no subscription. Apple takes the payment through the App Store.
        </p>
        <p>
          If you own a library card, you can upgrade to a higher card and pay less than its full
          price.
        </p>
        <p>
          You can restore your books, cards and upgrades on a new device with the same Apple
          Account. Family Sharing shares books and cards with your family where Apple allows it.
          Hints are saved in your iCloud and are not shared with your family.
        </p>
        <p>Hints that you buy do not expire.</p>
        <p>
          A Librarian card includes every paid book that is in the Shop on the day you buy the card.
          It does not include books that come out later.
        </p>
        <p>
          A Bookworm card and a Librarian card open every past daily case. Without one, a past day
          that you solved or started stays open.
        </p>
      </>
    ),
  },
  {
    id: 'refunds',
    title: 'Refunds',
    body: (
      <p>
        Apple handles refunds, not me. To ask for one, follow{' '}
        <a href="https://support.apple.com/en-us/118223" target="_blank" rel="noopener noreferrer">
          Apple’s steps for requesting a refund
        </a>
        .
      </p>
    ),
  },
  {
    id: 'free-hints',
    title: 'Free books and ads',
    body: (
      <>
        <p>
          The first cases of each book are open to every player. In a free book, a short ad then
          opens the next chapter. A chapter that you opened stays open. If you own a library card,
          every chapter of the free books is open and the app shows no ads.
        </p>
        <p>
          You can also watch an ad to get free hints. An ad is not always available. It can depend
          on your connection, your region, and a daily limit. I cannot promise that a free hint is
          ready every time you ask.
        </p>
      </>
    ),
  },
  {
    id: 'ownership',
    title: 'What belongs to whom',
    body: (
      <p>
        The puzzles, the art and the text in Mystery Nook belong to me. You may play them, but you
        may not copy them or use them in your own product.
      </p>
    ),
  },
  {
    id: 'warranty',
    title: 'No warranty',
    body: (
      <>
        <p>
          I work hard to make the app good, but I give it to you as it is. I do not promise that it
          will always run, or that it will have no bugs.
        </p>
        <p>
          As far as the law allows, I am not liable for losses that come from using the app. The law
          may give you rights that I cannot remove. These terms do not remove them.
        </p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: (
      <p>
        These terms follow the law of Croatia.
        {/* TODO(Lu): confirm before launch. Governing law and the court; check with your
            accountant or a lawyer, and that EU consumer rights are not narrowed. */}
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with any question about these terms.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        I may change these terms. When I do, I will change the date at the top of this page. If you
        keep using the app after a change, you accept the new terms.
      </p>
    ),
  },
];

export function TermsPage() {
  return (
    <LegalDoc
      title="Mystery Nook terms of service"
      updated={UPDATED}
      lead="These are the plain terms for using Mystery Nook."
      summary={summary}
      sections={sections}
    />
  );
}

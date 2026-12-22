import { EMAIL } from '../appstore';
import { LegalDoc } from '../LegalDoc';

// DRAFT before launch. Every line that the ads ticket (017) leaves open is written the
// cautious way and marked TODO(Lu).

// This page keeps its own date, so a change here does not re-date the terms or the facts.
const UPDATED = '22 December 2026';

const TITLE = 'Mystery Nook privacy policy';
const DESCRIPTION =
  'What Mystery Nook keeps, what it shares, and how ads work: no account, progress stays on your device and in your own iCloud, and ads only appear when you ask for a free hint.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/mystery-nook/privacy-policy/' },
  openGraph: {
    type: 'article',
    url: '/mystery-nook/privacy-policy/',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const summary = (
  <>
    <p>
      There is no account. Your progress stays on your iPhone, and in your own iCloud if you use it.
    </p>
    <p>
      Ads are optional. An ad plays only after you ask for a free hint and confirm. If you buy a
      library card, you see no ads.
    </p>
    <p>The app does not track you across other apps. Analytics are off until you turn them on.</p>
  </>
);

const sections = [
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <p>
        Mystery Nook is made by <b>Lucija Tatarević</b>, an individual. In this policy, “I” means
        her. You can write to me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    id: 'account',
    title: 'No account',
    body: (
      <p>
        Mystery Nook has no account and no sign-in. I do not ask for your name, your email or your
        phone number.
      </p>
    ),
  },
  {
    id: 'device',
    title: 'Your progress stays with you',
    body: (
      <>
        <p>Your progress, your settings and the books you own are saved on your device.</p>
        <p>
          If iCloud is on, Mystery Nook also saves your progress in your own iCloud account, so it
          is on all your devices: solved cases, stamps, saved boards, your settings, and the text
          you type yourself, which is your notes and your profile name.
        </p>
        <p>
          This data is in your private iCloud storage. I cannot see it, and it is never sent to me.
          You can delete it in Settings on your iPhone, under your Apple Account, iCloud, Manage
          Storage.
        </p>
      </>
    ),
  },
  {
    id: 'purchases',
    title: 'Purchases',
    body: (
      <p>
        Purchases go through Apple’s App Store. Apple takes the payment. I do not get your card
        details.
      </p>
    ),
  },
  {
    id: 'ads',
    title: 'Ads',
    body: (
      <>
        <p>
          Mystery Nook shows rewarded ads only. An ad plays only after you ask for a free hint and
          confirm. No ad interrupts a case.
        </p>
        <p>
          Ads are served by Google AdMob. Before your first ad, a consent message from Google
          (called UMP) appears where the law requires it. You can change your choice at any time in
          Settings, under Privacy choices.
        </p>
        {/* TODO(Lu): confirm before launch. The ticket says to show the Privacy choices row only
            when Google reports it as required; check the wording matches what ships. */}
        <p>
          The app does not ask for tracking permission. It shows no tracking prompt, so the
          advertising identifier is not used to track you across other apps and websites.
        </p>
        {/* TODO(Lu): confirm before launch. No ATT at launch; the ticket says to look again after
            3 months of data. Update this paragraph if that changes. */}
        <p>
          To serve and measure ads, Google may process information from your device and your IP
          address. Read how in{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from sites or apps that use its services
          </a>
          .
        </p>
        {/* TODO(Lu): confirm before launch. The ticket lists device IDs, IP address, coarse
            location from IP, ads seen and tapped, and crash data. Match this to the final App
            Store privacy labels and the Xcode privacy report. */}
        <p>If you buy a library card, you see no ads, and the ad software does not start.</p>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Analytics',
    body: (
      <p>
        Analytics are optional and off until you turn them on. If you turn them on, the app sends a
        few usage events about how the app is used, so I can improve it. These events are not used
        for advertising, and they do not include any advertising identifier.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Mystery Nook is not directed at children under 16. Ads are set to a general-audience (PG)
        content rating, and sensitive categories such as gambling, dating, politics and religion are
        blocked.
        {/* TODO(Lu): confirm before launch. The age is from the ads ticket (017). Check that the
            App Store age rating answers match. */}
      </p>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <p>
        This website uses Google Tag Manager for basic visit statistics. It loads only on the live
        site. The app itself does not use it.
        {/* TODO(Lu): confirm before launch. Say what the tag sends, and whether the site shows a
            cookie notice, once that is settled. */}
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Questions and deletion',
    body: (
      <p>
        To ask a question, or to ask me to delete data about you, write to{' '}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. The progress on your device and in your iCloud is
        yours: you can delete it by removing the app and clearing its iCloud data in Settings on
        your iPhone.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        If I change this policy, I will change the date at the top of this page. If the change is
        large, I will also say so in the app’s release notes.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDoc
      title="Mystery Nook privacy policy"
      updated={UPDATED}
      lead="This is a short, plain policy. It says what Mystery Nook keeps, what it shares, and how its ads work."
      summary={summary}
      sections={sections}
    />
  );
}

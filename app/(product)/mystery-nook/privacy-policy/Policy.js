import { EMAIL } from '../appstore';
import { LegalDoc } from '../LegalDoc';
import { NOOK_SITE } from '../Moved';

// Matches the app at its first release (ads ticket 017, play data ticket 060, and "Report a
// problem" in Settings). A line that only Lu can confirm is marked TODO(Lu).

// This page keeps its own date, so a change here does not re-date the terms or the facts.
const UPDATED = '26 December 2026';

const TITLE = 'Mystery Nook privacy policy';
const DESCRIPTION =
  'What Mystery Nook keeps, what it shares, and how ads work: no account, progress stays on your device and in your own iCloud, and an ad plays only when you ask for one.';

// The copy that governs is on the new site, so that is the canonical address.
export const pageMetadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${NOOK_SITE}/privacy-policy/` },
  openGraph: {
    type: 'article',
    url: '/mystery-nook/privacy-policy/',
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
      There is no account. Your progress stays on your device, and in your own iCloud if you use it.
    </p>
    <p>
      An ad plays only after you ask for one and confirm: for free hints, or to open the next
      chapter of a free book. If you buy a library card, you see no ads.
    </p>
    <p>
      The app does not track you across other apps. It shares play data with me only if you say yes,
      and never your name or your notes.
    </p>
  </>
);

const sections = [
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <p>
        Mystery Nook is made by <b>Lucija Tatarević</b>, an individual in Croatia. In this policy,
        “I” means her. I am the controller of the data that this policy describes. You can write to
        me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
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
          You can delete it in the Settings app of your device, under your Apple Account, iCloud,
          Manage Storage.
        </p>
      </>
    ),
  },
  {
    id: 'purchases',
    title: 'Purchases',
    body: (
      <p>
        Purchases go through Apple’s App Store. Apple takes the payment. I do not get your name or
        your card details. The app keeps on your device, and in your iCloud, which books, cards and
        hints you have.
      </p>
    ),
  },
  {
    id: 'ads',
    title: 'Ads',
    body: (
      <>
        <p>
          Mystery Nook shows rewarded ads only. An ad plays only after you ask for it and confirm.
          There are two places: an ad for free hints, and an ad that opens the next chapter of a
          free book after its first 25 cases. No ad interrupts a case.
        </p>
        <p>
          Ads are served by <b>Google AdMob</b> (Google Ireland Limited for players in Europe). The
          app does not start Google’s ad software until you ask for your first ad. If you own a
          library card, it never starts.
        </p>
        <p>
          To show and measure ads and to stop fraud, Google gets this from your device: identifiers
          that belong to this app on your device, your IP address and the approximate location that
          follows from it, which ads you saw and tapped, and crash and performance data of the ad
          software. I do not get this data in a form that names you. Read how Google uses it in{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from sites or apps that use its services
          </a>
          .
        </p>
        {/* TODO(Lu): confirm before each submit. This list is the ticket 017 table. Compare it
            with the App Store privacy labels and the Xcode privacy report. */}
        <p>
          The app does not ask for permission to track you, so Apple’s advertising identifier (IDFA)
          is not available to it or to Google. The app does not track you across other apps and
          websites.
        </p>
        {/* TODO(Lu): no tracking prompt (ATT) at launch. Change this paragraph if that changes. */}
        <p>
          In the European Economic Area, the United Kingdom and Switzerland, a consent message from
          Google appears before your first ad. You can agree, refuse, or choose in detail. If you
          refuse, the ads that you see are not personalised, or no ad is available. A chapter then
          opens without an ad. The legal basis is your consent (GDPR Art. 6(1)(a)) for personalised
          ads, and legitimate interest (Art. 6(1)(f)) for showing ads that are not personalised,
          measuring them and stopping fraud. After you answer, you can change your answer at any
          time in the app, under <b>Settings, Privacy choices</b>.
        </p>
        <p>
          Ads are set to a general-audience (PG) content rating, and the categories gambling,
          dating, politics and religion are blocked.
        </p>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Play data, if you say yes',
    body: (
      <>
        <p>
          The app asks once whether you want to share how you play, so I can see where cases are too
          hard and where players stop. <b>Nothing is sent for this unless you say yes.</b> The app
          works the same if you say no.
        </p>
        <p>If you say yes, the app sends:</p>
        <ul>
          <li>when you open the app, and which cases and lessons you start, solve or skip</li>
          <li>for a solved case, the time it took and how many hints, undos and mistakes it had</li>
          <li>which level of cases you choose</li>
          <li>
            when the app offers you a chapter or a book, what you choose, and how a chapter was
            opened (an ad or a library card)
          </li>
          <li>
            when the app offers you an ad for hints, whether you watch it, whether an ad was ready,
            and whether you got the hints
          </li>
          <li>
            the app version, how the app was installed (App Store or TestFlight), the iOS version,
            the device model and the language
          </li>
          <li>a random ID, and another one that groups what happens in one visit</li>
        </ul>
        <p>
          It never sends your name, your profile name, your notes, your payment details or an
          advertising identifier. I do not use play data for advertising, and I do not try to find
          out who you are.
        </p>
        <p>
          The random ID is made after you say yes and stays on your device, so that I can see, for
          example, how many players finish a chapter. It is not made from your device or your Apple
          Account. If you turn sharing off, the app stops at once, deletes the ID and anything not
          sent yet, and a later yes gets a new ID.
        </p>
        <p>
          <b>PostHog, Inc.</b> processes play data for me and stores it on servers in the EU.
          PostHog is a US company, and its data processing agreement allows some processing outside
          the EU, covered by the EU–US Data Privacy Framework and the EU’s Standard Contractual
          Clauses. Like any server, PostHog receives your IP address with each request. The app asks
          PostHog not to work out your location from it.
        </p>
        {/* TODO(Lu): confirm before launch. Sign PostHog's DPA, turn on "Discard client IP data" in
            the project (then this can say the address is not stored), and check the retention time
            of the plan against the next paragraph. */}
        <p>
          Play data is kept for one year. PostHog deletes old data in batches, so it can take some
          weeks longer. The legal basis is your consent (GDPR Art. 6(1)(a)). You can take it back at
          any time in the app, under <b>Settings, Share play data</b>. What was sent before stays
          until it expires, because after the ID is deleted I cannot tell which of it is yours. Your
          answers, with their dates, are kept on your device only.
        </p>
      </>
    ),
  },
  {
    id: 'report',
    title: 'Report a problem',
    body: (
      <>
        <p>
          The app keeps a short log on your device of what happened in it, for example that a case
          was opened or solved, or that a sync or a purchase failed. The log holds times, counts,
          and the ids of cases and books. It never holds your name, your profile name or your notes.
          “Report this case” in a case only adds a line to this log. The log stays on your device.
        </p>
        <p>
          If you choose <b>Settings, Report a problem</b>, the app opens an email to me with this
          log, the app version, the iOS version and the language of the app. You can read the email
          before you send it. Nothing is sent unless you send it. When you do, I also get your email
          address, as with any email.
        </p>
        {/* TODO(Lu): confirm before launch. How long a report email is kept, and the legal basis
            in the next paragraph. */}
        <p>
          I use a report only to find and fix the problem and to answer you, and I keep it only as
          long as I need it for that. The legal basis is my legitimate interest in fixing the app
          and answering you (GDPR Art. 6(1)(f)).
        </p>
      </>
    ),
  },
  {
    id: 'reminders',
    title: 'Reminders',
    body: (
      <p>
        The daily reminder is off until you turn it on. Your device makes the reminder itself, at
        most one a day. Nothing is sent to me for it.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Mystery Nook is not directed at children under 16, and I do not knowingly collect data from
        them. If you think a child shared data with the app, write to me and I will help.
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
    title: 'Your rights',
    body: (
      <>
        <p>
          Under the GDPR you can ask to see, correct or delete data about you, to limit or object to
          its use, and to get a copy of it. You can take back a consent at any time: for play data
          under <b>Settings, Share play data</b>, and for ads under <b>Settings, Privacy choices</b>
          .
        </p>
        <p>
          Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and I will answer within one month. I
          hold no data that names you, so I may need your help to find what is yours. For data that
          Google holds from ads, Google is the right place to ask.
        </p>
        <p>
          The progress on your device and in your iCloud is yours: you can delete it by removing the
          app and clearing its iCloud data in the Settings app of your device.
        </p>
        <p>
          If you think your data was used against the law, you can complain to a data protection
          authority. In Croatia that is{' '}
          <a href="https://azop.hr" target="_blank" rel="noopener noreferrer">
            AZOP
          </a>
          , the Croatian Personal Data Protection Agency.
        </p>
      </>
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

export function PrivacyPolicyPage() {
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

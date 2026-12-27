import { JsonLd } from '../JsonLd';
import { breadcrumbJsonLd } from '../facts';
import { EMAIL, LegalDoc, Table } from '../LegalDoc';

const TITLE = 'Privacy — Moviest';
const DESCRIPTION = 'What Moviest stores, what leaves your phone, and what it doesn’t collect.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // The same document is on the app's own site, and that copy is the one to index.
  alternates: { canonical: 'https://moviest.neatlittle.app/privacy-policy' },
  openGraph: {
    type: 'article',
    url: '/moviest/privacy-policy/',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const THIRD_PARTIES = [
  {
    key: 'tmdb',
    cells: [
      'TMDB',
      'Film and show catalogue, artwork',
      'What you search for or open, your region, and your IP address',
    ],
  },
  {
    key: 'jw',
    cells: ['JustWatch', 'Streaming availability, via TMDB', 'The same catalogue request'],
  },
  {
    key: 'apple',
    cells: [
      'Apple',
      'Distribution, crash sharing and iCloud',
      'Whatever Apple’s own terms cover, and what you sync or share through iCloud',
    ],
  },
  {
    key: 'youtube',
    cells: ['YouTube (Google)', 'Trailers', 'The video you play and your IP address'],
  },
  {
    key: 'posthog',
    cells: [
      'PostHog, Inc.',
      'Usage statistics and error reports, each only if you agree to it',
      'Screen and action names and their time, which Moviest widgets you use, the source and rough size of an import, that the app was used that day, roughly how long ago it was installed, the type of an error and where in our code it happened, app and iOS version, device model, language, an ID that is new at every start, and your IP address, which is not stored with them',
    ],
  },
];

const sections = [
  {
    id: 'device',
    title: 'What’s on your device',
    body: (
      <>
        <p>
          Everything you create in Moviest is written to a database on your phone and stays there.
          That includes:
        </p>
        <ul>
          <li>Your watchlist, watched history and per-episode progress</li>
          <li>Ratings, reviews and any lists you make</li>
          <li>App settings — region, streaming services you subscribe to, appearance</li>
          <li>A cache of artwork and title details so screens open without a connection</li>
        </ul>
        <p>
          None of it is sent to us. Your library leaves your phone only through your own iCloud, as
          described below. It is also included in your device’s own backup (iCloud or an encrypted
          local backup) if you have backups turned on, because it’s part of the app’s storage — that
          backup is governed by Apple’s terms, not ours.
        </p>
      </>
    ),
  },
  {
    id: 'leaves',
    title: 'What leaves your device',
    body: (
      <>
        <p>Eight things, and they’re worth being precise about.</p>

        <h3>Catalogue requests</h3>
        <p>
          To show you a poster, a cast list or a return date, the app requests it directly from{' '}
          <b>TMDB</b>. Each request carries what you search for or open, and your chosen region. It
          does not carry your name, an account, an advertising identifier or your library. Like any
          website you visit, TMDB sees your IP address, and its own privacy policy covers what it
          does with it. We have no server in between and see none of these requests.
        </p>

        <h3>Trailers</h3>
        <p>
          Trailers play in YouTube’s embedded player. When you open one, YouTube receives your IP
          address and the video you play, under Google’s privacy policy. Nothing is sent to YouTube
          until you open a trailer.
        </p>

        <h3>iCloud</h3>
        <p>
          If you start or join a <b>Watch together</b> list, that list syncs through Apple’s iCloud.
          Its members see its titles, the name from your You tab, your rating, whether you have seen
          each title, and how far you have got in its shows. If you turn on library sync, your
          library is kept in your own iCloud so your other devices have it. We cannot read either of
          them.
        </p>

        <h3>Usage statistics, if you say yes</h3>
        <p>
          The app asks once whether you want to share how you use Moviest, so we can see which
          screens and features help and which do not.{' '}
          <b>Nothing is collected for this unless you choose “Share usage data”.</b> The app works
          the same if you say no.
        </p>
        <p>
          If you agree, the app sends the names of the screens you open and of some actions, such as
          saving a title or opening the Plus page, and when they happened. It also sends which
          Moviest widgets you have added and, if you import a library, where it came from and its
          rough size, such as “6 to 20 titles”. Once a day it sends that the app was used, whether
          that is the first time this week or this month, and roughly how long ago you installed it.
          For that, your phone remembers the last day it was counted, until you turn this off. With
          all of this go the app version, the iOS version, the device model, the device language and
          a random ID. The ID is new every time the app starts and is never stored on your phone. It
          groups what happens in one launch. We do not use it to identify you, and it cannot connect
          one launch to the next.
        </p>

        <h3>Error reports, if you turn them on</h3>
        <p>
          This is a separate choice, and it is off until you turn on{' '}
          <b>Settings → Share error reports</b>. The app does not ask about it. You can share error
          reports without usage statistics, or the other way round.
        </p>
        <p>
          If something then goes wrong in the app, such as a rating that could not be saved, the app
          sends the type of error, when it happened, the part of our code where it happened, and the
          same app and device details and random ID as above. The text of the error is removed
          before sending, because it could name a title. We use these reports only to find and fix
          faults.
        </p>

        <h3>How we handle both</h3>
        <p>
          Neither ever includes the titles you save, watch or open, your ratings, reviews, search
          text, list names, shared lists, the name on your You tab or your payment details.
        </p>
        <p>
          <b>PostHog, Inc.</b> processes this for us under a data processing agreement and stores it
          on servers in the EU. PostHog is a US company, and that agreement allows some processing
          outside the EU, covered by the EU–US Data Privacy Framework and the EU’s Standard
          Contractual Clauses. Like any server, PostHog receives your IP address with each request.
          The address is not stored with your statistics or error reports, and we do not use it to
          work out where you are.
        </p>
        <p>
          Statistics and error reports are kept for one year. PostHog deletes expired data in
          batches, so it can take some weeks longer. The legal basis is your consent (GDPR Art.
          6(1)(a)). You can withdraw it at any time in Settings, with <b>Share usage data</b> for
          the statistics and <b>Share error reports</b> for the reports. That stops the collection,
          and anything not sent yet is deleted. What was sent before stays until it expires, because
          we cannot tell which of it is yours. Your answers, with their dates and the version of the
          text you saw, are kept on your phone only, also after you change them.
        </p>
        <p>
          We do not use any of this for advertising, profiling or tracking across apps or websites.
        </p>

        <h3>Crash and diagnostic reports</h3>
        <p>
          The error reports above cover problems the app can recover from. The app does <b>not</b>{' '}
          capture crashes itself. If you have turned on Apple’s own “Share With App Developers”
          setting, iOS may send us crash logs — device model, OS version and a stack trace, with no
          identifier that points back to you. That sharing is Apple’s, it is off unless you opted
          in, and you can turn it off in{' '}
          <b>Settings → Privacy &amp; Security → Analytics &amp; Improvements</b>.
        </p>

        <h3>Bug reports</h3>
        <p>
          If you tap <b>Report a Bug</b>, the app opens an email draft in your own mail app. It
          sends nothing itself. If you send the email, we receive your email address, what you
          wrote, and the details in the draft: app version, device model, iOS version, language,
          region, whether you have Plus, whether iCloud is available, and how many titles your
          library holds. It contains no titles, names or reviews. We use it only to answer you and
          fix the bug, and we delete it when you ask.
        </p>

        <h3>App Store activity</h3>
        <p>
          Downloads, updates and any App Store reviews are handled by Apple and covered by Apple’s
          privacy policy. We see only the aggregate figures Apple shows every developer.
        </p>
      </>
    ),
  },
  {
    id: 'never',
    title: 'What we don’t collect',
    body: (
      <ul>
        <li>Your name, email address or phone number, unless you email us yourself</li>
        <li>Contacts, photos, location, calendar or microphone</li>
        <li>Advertising identifiers, and no cross-app or cross-site tracking</li>
        <li>
          Anything sold or licensed to a data broker — this has never happened and is not a business
          we’re in
        </li>
      </ul>
    ),
  },
  {
    id: 'third',
    title: 'Third parties',
    body: (
      <>
        <Table head={['Who', 'What for', 'What they receive']} rows={THIRD_PARTIES} />
        <p>
          This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming
          availability is provided by JustWatch.
        </p>
      </>
    ),
  },
  {
    id: 'import',
    title: 'Imports',
    body: (
      <p>
        If you import an IMDb export, the CSV file is read <b>on your device</b> and matched against
        the catalogue there. The file is not uploaded, and only the titles you confirm are written
        into your library. Matching a title uses the same catalogue request as any other lookup.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <p>
          We hold no account and no copy of your library, so there’s nothing of yours on our side to
          access, correct or export. Usage statistics and error reports carry no name and no lasting
          ID, so we cannot find the ones that came from you. You can stop them at any time in
          Settings. You can act on everything else yourself:
        </p>
        <ul>
          <li>
            <b>See it</b> — it’s all in the app, on the Library and You tabs
          </li>
          <li>
            <b>Change it</b> — every rating, review and list is editable
          </li>
          <li>
            <b>Delete it</b> — clear the library in Settings, or delete the app
          </li>
        </ul>
        <p>
          The publisher is based in Germany, so the GDPR applies. The data controller is{' '}
          <b>Lucija Tatarević</b>. To make a data-protection request, write to the address below. If
          you believe personal data has been processed unlawfully, you may complain to a supervisory
          authority in your country of residence.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Moviest isn’t directed at children under 16 and we don’t knowingly collect anything from
        them. The app has no accounts, and usage statistics and error reports are each sent only
        after a yes.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        If this policy changes in a way that affects what the app collects, the date at the top
        changes and the app shows a notice on next launch. If the change needs your consent, the app
        does not start the new collection until you agree.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        Questions about any of this go to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and get an answer
        from a person.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Privacy', 'privacy-policy/')} />
      <LegalDoc
        key="privacy-policy"
        title={
          <>
            Your library stays
            <br />
            on your phone
          </>
        }
        lede="Moviest has no accounts and no server holding your library. Your watchlist, ratings, reviews and lists stay on your device or in your own iCloud. If you choose to share usage data or error reports, limited information about how you use the app or about errors in it goes to our analytics provider."
        lastUpdated="15 December 2026"
        shortVersion={
          <ul>
            <li>
              There’s <b>no account</b>, so there’s nothing to sign up with and nothing to leak.
            </li>
            <li>
              Your watchlist, ratings, reviews and lists are stored <b>on your device</b>, and in
              your own iCloud if you sync or share them.
            </li>
            <li>
              The app asks TMDB for film and show data. Those requests carry what you look up, not
              your name or your library.
            </li>
            <li>
              If you say yes, the app shares limited usage statistics to help us improve it. Error
              reports are a separate choice in Settings. Neither includes your titles, ratings or
              searches, and both are off until you agree.
            </li>
            <li>
              We never sell your data or share it for advertising. There are no ads. Usage
              statistics and error reports, if you share them, are processed by PostHog on our
              behalf.
            </li>
            <li>Delete the app and the data goes with it.</li>
          </ul>
        }
        sections={sections}
      />
    </>
  );
}

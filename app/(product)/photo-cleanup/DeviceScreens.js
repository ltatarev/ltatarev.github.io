import styles from './landing.module.css';

// The five screens inside the phone on the tour. They're a drawing of the app in
// HTML rather than a screenshot, so the type stays crisp at any zoom and the
// numbers below are the only place they need editing. The layout and the copy
// follow the app's visual identity v2 (DESIGN.md and en_EN.json in the
// photocleanup repo). Each screen is drawn on a fixed 278 × 598 canvas, so the
// sizes here are the app's points × 0.71.
//
// The whole device is aria-hidden: it illustrates the prose beside it, and read
// aloud it would just be a stream of unanchored numbers.

const ph = (tone) => ({ background: `var(--ph-${tone})` });

// Icon paths copied from the app's theme/ui/SvgIcon.tsx.
const ICONS = {
  sparkle: <path d="m12 3 1.9 5.8L19.7 10l-5.8 1.9L12 17.7l-1.9-5.8L4.3 10l5.8-2.2L12 3Z" />,
  folder: <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z" />,
  folderPlus: (
    <>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2Z" />
      <path d="M12 11v6M9 14h6" />
    </>
  ),
  barChart: <path d="M18 20V10M12 20V4M6 20v-6" />,
  sliders: <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />,
  trash: (
    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 5v6m4-6v6" />
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  arrowDown: <path d="M12 5v14M5 12l7 7 7-7" />,
  rotate: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v5h-5" />
    </>
  ),
};

function Icon({ name, size = 14, stroke = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

// The floating tab bar and, next to it, the Ready to delete tray.
const TABS = [
  { label: 'Clean', icon: 'sparkle' },
  { label: 'Sort', icon: 'folder' },
  { label: 'Progress', icon: 'barChart' },
  { label: 'Settings', icon: 'sliders' },
];

function Dock({ active, staged }) {
  return (
    <div className={styles.sDock}>
      <div className={styles.sTabBar}>
        {TABS.map((tab) => (
          <span
            key={tab.label}
            className={`${styles.sTab} ${tab.label === active ? styles.isActive : ''}`}
          >
            <Icon name={tab.icon} size={15} stroke={1.9} />
            {tab.label}
          </span>
        ))}
      </div>
      <span className={styles.sTray}>
        <Icon name="trash" size={16} stroke={1.9} />
        {staged && <span className={styles.sTrayCount}>{staged}</span>}
      </span>
    </div>
  );
}

// A review screen's header: back chevron, centred serif title, a slot on the right.
function ReviewHeader({ title, right }) {
  return (
    <div className={styles.sHeader}>
      <span className={styles.sBack}>
        <Icon name="chevronLeft" size={16} stroke={2.2} />
      </span>
      <p className={styles.sHeaderTitle}>{title}</p>
      <span className={styles.sHeaderRight}>{right}</span>
    </div>
  );
}

// ─── Clean ─────────────────────────────────────────────────────────────────

const QUICK_WINS = [
  { tones: ['rose', 'sand'], label: 'Blurry', count: '12 photos' },
  { tones: ['sky', 'lilac'], label: 'June 2023', count: '28 to sort' },
  { tones: ['sage', 'sand'], label: 'Dogs', count: '31 photos' },
];

function CleanScreen() {
  return (
    <>
      <div className={styles.sRow}>
        <p className={styles.sWordmark}>Photo Cleanup</p>
        <span className={styles.sScanned}>
          Scanned today
          <Icon name="rotate" size={12} stroke={1.8} />
        </span>
      </div>

      <div className={styles.sStorage}>
        <div className={styles.sStorageTrack}>
          <span className={styles.sStorageUsed} data-fill="71">
            <span className={styles.sStorageReclaim} />
          </span>
        </div>
        <div className={styles.sStorageLabels}>
          <span>182 of 256 GB used</span>
          <b>
            <span data-count="6.3" data-suffix=" GB">
              6.3 GB
            </span>{' '}
            of it could go
          </b>
        </div>
      </div>

      <div className={styles.sPile}>
        <span className={`${styles.sPrint} ${styles.sPrintLeft}`} style={ph('sand')} />
        <span className={`${styles.sPrint} ${styles.sPrintRight}`} style={ph('rose')} />
        <span className={`${styles.sPrint} ${styles.sPrintFront}`} style={ph('sky')} />
      </div>

      <div className={styles.sNextHead}>
        <p className={styles.sScreenTitle}>Similar photos</p>
        <p className={styles.sScreenTitle} style={{ color: 'var(--accent)' }}>
          3.1 GB
        </p>
      </div>
      <p className={styles.sMeta}>1,204 photos in 286 sets</p>
      <span className={styles.sPrimary}>Review 286 sets</span>
      <p className={styles.sReassure}>You pick what goes. Nothing is deleted until you confirm.</p>

      <p className={styles.sSectionTitle}>Under a minute</p>
      <div className={styles.sWins}>
        {QUICK_WINS.map((win) => (
          <div key={win.label} className={styles.sWin}>
            <div className={styles.sWinPile}>
              <span className={styles.sWinBack} style={ph(win.tones[1])} />
              <span className={styles.sWinFront} style={ph(win.tones[0])} />
            </div>
            <p className={styles.sWinLabel}>{win.label}</p>
            <p className={styles.sWinCount}>{win.count}</p>
          </div>
        ))}
      </div>

      <Dock active="Clean" />
    </>
  );
}

// ─── Review deck ───────────────────────────────────────────────────────────

function DeckScreen() {
  return (
    <>
      <ReviewHeader title="Similar photos" />
      <div className={styles.sProgressRow}>
        <span className={styles.sBar}>
          <span style={{ width: '51%' }} />
        </span>
        <span>212 of 412</span>
      </div>

      <div className={styles.sDeck}>
        <span className={`${styles.sDeckLayer} ${styles.sDeckLayer2}`} />
        <span className={`${styles.sDeckLayer} ${styles.sDeckLayer1}`} />
        <div className={styles.sDeckCard}>
          <div className={styles.sDeckPhoto} style={ph('sky')}>
            <span className={styles.sBest}>Best</span>
            <span className={styles.sStamp}>
              <Icon name="check" size={11} stroke={2.6} />
              Keep
            </span>
          </div>
          <div className={styles.sDeckFoot}>
            <span>12 May 2026</span>
            <span className={styles.sFigure}>4.1 MB</span>
          </div>
          <p className={styles.sDeckFact}>The sharpest of 3 near-identical shots</p>
        </div>
      </div>

      <div className={styles.sTextActions}>
        <span>
          <Icon name="arrowDown" size={11} stroke={2.2} />
          Skip
        </span>
        <span>
          <Icon name="folderPlus" size={11} stroke={2.2} />
          Sort to album
        </span>
      </div>
      <div className={styles.sVerdicts}>
        <span className={styles.sVerdictDelete}>
          <Icon name="trash" size={13} stroke={2.1} />
          Delete
        </span>
        <span className={styles.sVerdictKeep}>
          <Icon name="check" size={13} stroke={2.4} />
          Keep
        </span>
      </div>
      <p className={styles.sCaption}>Swipe ← delete · → keep · ↑ sort · ↓ skip</p>
    </>
  );
}

// ─── Ready to delete ───────────────────────────────────────────────────────

const STAGED = [
  {
    name: 'Similar photos',
    count: 142,
    size: '640 MB',
    tones: ['sky', 'sand', 'rose', 'lilac', 'sage', 'sky', 'rose', 'sand'],
  },
  {
    name: 'Blurry photos',
    count: 44,
    size: '260 MB',
    tones: ['sage', 'lilac', 'sand', 'sky'],
  },
];

function QueueScreen() {
  return (
    <>
      <ReviewHeader title="Ready to delete" />
      <p className={styles.sLead}>
        186 photos and videos, 0.9 GB. Nothing is gone until you confirm below.
      </p>

      {STAGED.map((group) => (
        <div key={group.name}>
          <p className={styles.sGroupHead}>
            {group.name} · {group.count} · {group.size}
          </p>
          <div className={styles.sGrid}>
            {group.tones.map((tone, i) => (
              // A fixed mock — nothing is added, removed or reordered, so the
              // index is a stable identity here.
              <span key={i} className={styles.sCell} style={ph(tone)}>
                <span className={styles.sPutBack}>
                  <svg
                    width="6"
                    height="6"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}

      <div className={styles.sPinned}>
        <span className={styles.sDanger}>
          <span>Delete 186</span>
          <span>0.9 GB</span>
        </span>
        <p className={styles.sNote}>
          iOS asks you to confirm. Deleted items stay in Recently Deleted in Photos for 30 days.
        </p>
        <span className={styles.sTextAction}>Keep all of these instead</span>
      </div>
    </>
  );
}

// ─── Discover ──────────────────────────────────────────────────────────────

const THEMES = [
  {
    name: 'Animals',
    tags: [
      { tone: 'sand', name: 'Dogs', count: '312' },
      { tone: 'rose', name: 'Cats', count: '48' },
      { tone: 'sky', name: 'Birds', count: '21' },
    ],
  },
  {
    name: 'Food and drink',
    tags: [
      { tone: 'sage', name: 'Coffee', count: '96' },
      { tone: 'lilac', name: 'Cake', count: '34' },
    ],
  },
  {
    name: 'Places',
    tags: [
      { tone: 'sky', name: 'Beach', count: '204' },
      { tone: 'sand', name: 'Mountains', count: '87' },
    ],
  },
];

function DiscoverScreen() {
  return (
    <>
      <ReviewHeader title="Discover" />
      <p className={styles.sLead}>Your photos, grouped by what’s in them</p>

      {THEMES.map((theme) => (
        <div key={theme.name}>
          <div className={styles.sThemeHead}>
            <p className={styles.sSectionTitle}>{theme.name}</p>
            <Icon name="chevronRight" size={12} stroke={2.2} />
          </div>
          <div className={styles.sTags}>
            {theme.tags.map((tag) => (
              <div key={tag.name} className={styles.sTag}>
                <span className={styles.sTagPrint} style={ph(tag.tone)} />
                <p className={styles.sTagName}>{tag.name}</p>
                <p className={styles.sTagCount}>{tag.count}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <p className={styles.sPrivacy}>
        Tags are worked out on this device by Apple. Nothing is uploaded.
      </p>
    </>
  );
}

// ─── Sort ──────────────────────────────────────────────────────────────────

const MONTHS = [
  { tone: 'rose', month: 'March 2024', count: '41 to sort' },
  { tone: 'sky', month: 'June 2023', count: '28 to sort' },
  { tone: 'sand', month: 'August 2022', count: '112 to sort' },
];

function SortScreen() {
  return (
    <>
      <p className={styles.sTabTitle}>Inbox</p>
      <p className={styles.sMeta}>Photos you haven’t sorted yet</p>

      <div className={styles.sInbox}>
        <p className={styles.sHeroFigure}>1,432</p>
        <p className={styles.sMeta}>photos not yet sorted into an album</p>
        <div className={styles.sInboxTrack}>
          <span data-fill="82" />
        </div>
        <p className={styles.sMeta}>6,518 sorted so far</p>
        <span className={styles.sPrimary}>Sort March 2024 · 41 photos</span>
      </div>

      <p className={styles.sSectionTitle}>By month</p>
      <div className={styles.sList}>
        {MONTHS.map((row) => (
          <div key={row.month} className={styles.sListRow}>
            <span className={styles.sListPrint} style={ph(row.tone)} />
            <div className={styles.sListText}>
              <p>{row.month}</p>
              <p>{row.count}</p>
            </div>
            <Icon name="chevronRight" size={12} stroke={2.2} />
          </div>
        ))}
      </div>

      <Dock active="Sort" staged="186" />
    </>
  );
}

export const SCREENS = [CleanScreen, DeckScreen, QueueScreen, DiscoverScreen, SortScreen];

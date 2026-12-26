import styles from './book.module.css';

// A book as the app draws it on its shelf, ported from the app's own cover
// (src/modules/library/components: BookCoverArt, ClothPattern, ClothRelief and
// LeatherRelief). Everything is in the app's points, on a cover 122 wide, the size on a
// large iPhone. The SVG scales by its viewBox and the lettering by container units, so
// the proportions hold at any width.
const W = 122;
const H = 187;

const FOIL = 'var(--foil)';
const DEEP = 'var(--cloth-deep)';
const CREAM = 'var(--on-cloth)';

// Each cloth has its own weave, so books differ by more than colour.
const TILE = 12;
const WEAVES = {
  moss: (
    <path
      d="M0 12a6 6 0 0 1 12 0M-6 6a6 6 0 0 1 12 0M6 6a6 6 0 0 1 12 0"
      fill="none"
      stroke={CREAM}
      strokeWidth="0.8"
    />
  ),
  plum: <path d="M0 0L12 12M12 0L0 12" stroke={CREAM} strokeWidth="0.8" />,
  slate: <path d="M0 0L12 12M12 0L0 12" stroke={CREAM} strokeWidth="0.8" />,
  terracotta: <circle cx="6" cy="6" r="1.2" fill={CREAM} />,
};

// [offset, colour, opacity]
function Stops({ of }) {
  return of.map(([offset, color, opacity], i) => (
    <stop key={i} offset={offset} stopColor={color} stopOpacity={opacity} />
  ));
}

/** A cloth binding: round spine, hinge, foil frame, page edge. */
function ClothRelief({ id }) {
  const frame = { x: 14, width: 104, height: 179, rx: 3, fill: 'none' };

  return (
    <>
      <defs>
        <linearGradient id={`${id}-hinge`}>
          <Stops
            of={[
              [0, DEEP, 0.5],
              [0.2, DEEP, 0.08],
              [0.34, DEEP, 0.14],
              [0.46, DEEP, 0.55],
              [0.54, DEEP, 0.3],
              [1, DEEP, 0],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" x2="0.5" y1="0" y2="1">
          <Stops
            of={[
              [0, CREAM, 0.1],
              [0.45, CREAM, 0],
              [0.45, DEEP, 0],
              [1, DEEP, 0.18],
            ]}
          />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sheen)`} />
      <rect width="22" height={H} fill={`url(#${id}-hinge)`} />
      <path d={`M11 0V${H}`} stroke={CREAM} strokeWidth="0.75" opacity="0.22" />
      <rect {...frame} y="3.25" stroke={DEEP} opacity="0.45" />
      <rect {...frame} y="4" stroke={FOIL} opacity="0.8" />
      <rect x={W - 1} width="1" height={H} fill={CREAM} opacity="0.6" />
    </>
  );
}

/** A frame whose corners are cut in by a quarter circle, as on old bindings. */
function frameLine(x1, y1, x2, y2, n) {
  const arc = (x, y) => `A${n} ${n} 0 0 0 ${x} ${y}`;

  return [
    `M${x1 + n} ${y1}H${x2 - n}`,
    arc(x2, y1 + n),
    `V${y2 - n}`,
    arc(x2 - n, y2),
    `H${x1 + n}`,
    arc(x1, y2 - n),
    `V${y1 + n}`,
    arc(x1 + n, y1),
    'Z',
  ].join('');
}

const GILT = 2.5;
const RIGHT = W - GILT;
const CORNER = 19;
const BANDS = [19, 54, 93.5, 133, 168];

/** A special edition: leather spine and corners, a double gilt frame, gilt page edges. */
function LeatherRelief({ id }) {
  const gilt = `url(#${id}-gilt)`;

  return (
    <>
      <defs>
        <linearGradient
          id={`${id}-gilt`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          x2={W}
          y1="0"
          y2={H}
        >
          <Stops
            of={[
              [0, FOIL, 1],
              [0.22, 'var(--foil-light)', 1],
              [0.42, FOIL, 1],
              [0.62, 'var(--foil-deep)', 1],
              [0.82, 'var(--foil-light)', 1],
              [1, FOIL, 1],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-spine`}>
          <Stops
            of={[
              [0, DEEP, 0.55],
              [0.35, CREAM, 0.16],
              [0.6, DEEP, 0.05],
              [1, DEEP, 0.6],
            ]}
          />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" x2="0.7" y1="0" y2="1">
          <Stops
            of={[
              [0, CREAM, 0.2],
              [0.4, CREAM, 0],
              [0.4, DEEP, 0],
              [1, DEEP, 0.3],
            ]}
          />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sheen)`} />
      <g fill={DEEP} opacity="0.36">
        <rect width="10" height={H} />
        <path d={`M${RIGHT - CORNER} 0H${RIGHT}V${CORNER}Z`} />
        <path d={`M${RIGHT - CORNER} ${H}H${RIGHT}V${H - CORNER}Z`} />
      </g>
      <rect width="10" height={H} fill={`url(#${id}-spine)`} />
      <rect x="11" width="2" height={H} fill={DEEP} opacity="0.35" />
      {BANDS.map((y) => (
        <g key={y}>
          <rect y={y - 1} width="10" height="5" fill={DEEP} opacity="0.45" />
          <rect y={y - 2} width="10" height="1" fill={gilt} />
          <rect y={y + 3} width="10" height="1" fill={gilt} />
        </g>
      ))}
      <rect x="9.5" width="1" height={H} fill={gilt} />
      <path
        d={`M${RIGHT - CORNER} 0L${RIGHT} ${CORNER}M${RIGHT - CORNER} ${H}L${RIGHT} ${H - CORNER}`}
        stroke={gilt}
        strokeWidth="1.25"
      />
      <path d={frameLine(14, 4, 115.5, 183, 8.5)} fill="none" stroke={gilt} strokeWidth="1.5" />
      <path
        d={frameLine(17, 7, 112.5, 180, 8.5)}
        fill="none"
        stroke={gilt}
        strokeWidth="0.6"
        opacity="0.75"
      />
      <rect x={RIGHT} width={GILT} height={H} fill={gilt} />
      <rect x={RIGHT - 0.75} width="0.75" height={H} fill={DEEP} opacity="0.5" />
    </>
  );
}

const RAYS = 48;

/** Short lines from one ring out to the other. Rounded, so server and client agree. */
function rays(center, from, to) {
  return Array.from({ length: RAYS }, (_, i) => {
    const angle = (i * 2 * Math.PI) / RAYS;
    const at = (r) =>
      `${(center + Math.cos(angle) * r).toFixed(2)} ${(center + Math.sin(angle) * r).toFixed(2)}`;

    return `M${at(from)}L${at(to)}`;
  }).join('');
}

/** The portrait in two foil rings, in a well pressed into the cloth. */
function Medallion({ art, leather }) {
  const size = leather ? 35 : 39;
  const outer = Math.round(size * 1.42);
  const inner = Math.round(size * 1.22);
  const c = outer / 2;

  return (
    <span className={styles.medallion} style={{ '--ring': outer, '--portrait': size }}>
      <svg viewBox={`0 0 ${outer} ${outer}`} aria-hidden="true">
        <circle cx={c} cy={c} r={c - 1} fill={DEEP} opacity="0.2" />
        {leather && (
          <path d={rays(c, inner / 2 + 1, c - 2)} stroke={FOIL} strokeWidth="0.8" opacity="0.8" />
        )}
        {[c - 1, inner / 2].map((r) => (
          <g key={r} fill="none">
            <circle cx={c} cy={c - 0.75} r={r} stroke={DEEP} opacity="0.45" />
            <circle cx={c} cy={c} r={r} stroke={FOIL} opacity="0.8" />
          </g>
        ))}
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/mystery-nook/cover-${art}.jpg`}
        alt=""
        width="120"
        height="120"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

export default function BookCover({ book }) {
  const { id, vol, title, sub, art, cloth, leather = false } = book;
  const uid = `book-${id}`;

  return (
    <article className={styles.book} role="listitem">
      <div
        className={`${styles.cover} ${leather ? styles.leather : ''}`}
        style={{ backgroundColor: `var(--cloth-${cloth})` }}
      >
        <svg className={styles.relief} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <pattern id={`${uid}-weave`} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
              {WEAVES[cloth]}
            </pattern>
          </defs>
          <rect width={W} height={H} fill={`url(#${uid}-weave)`} opacity="0.13" />
          {leather ? <LeatherRelief id={uid} /> : <ClothRelief id={uid} />}
        </svg>
        <span className={styles.grain} aria-hidden="true" />
        <div className={styles.body}>
          <span className={styles.stamp}>{vol}</span>
          <span className={styles.rule} aria-hidden="true" />
          <h3>{title}</h3>
          <Medallion art={art} leather={leather} />
          <span className={styles.rule} aria-hidden="true" />
          <p>{sub}</p>
        </div>
      </div>
    </article>
  );
}

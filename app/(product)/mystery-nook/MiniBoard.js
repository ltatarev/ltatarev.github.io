import { CASE as K } from './case';
import styles from './board.module.css';

// The small boards in the sections, and the pieces the playable board shares with
// them. No state here, so this file stays a server component and the small boards are
// plain HTML in the static page.

export const suspectById = (id) => K.suspects.find((s) => s.id === id);
export const furnitureAt = (r, c) => K.furniture.find((f) => f.r === r && f.c === c);

// Room borders are drawn on the top and left of a square only, so a wall between two
// rooms is one line and not two. The board's own frame closes the right and bottom.
export function edgeClasses(r, c) {
  const room = K.rooms[r][c];
  const out = [];
  if (r > 0) out.push(K.rooms[r - 1][c] !== room ? styles.wallT : styles.lineT);
  if (c > 0) out.push(K.rooms[r][c - 1] !== room ? styles.wallL : styles.lineL);
  return out;
}

// The room's name is printed once, on its first square in reading order.
export function firstOfRoom(r, c) {
  const room = K.rooms[r][c];
  for (let i = 0; i < K.size; i += 1) {
    for (let j = 0; j < K.size; j += 1) {
      if (K.rooms[i][j] === room) return i === r && j === c;
    }
  }
  return false;
}

// Class names of one square: its room colour and its walls. `extra` is anything else.
export function cellClass(r, c, ...extra) {
  return [styles.cell, styles[`room${K.rooms[r][c]}`], ...edgeClasses(r, c), ...extra]
    .filter(Boolean)
    .join(' ');
}

export function Scone() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="37" rx="19" ry="5.5" fill="#FFFDF8" stroke="#BFA57F" strokeWidth="1.5" />
      <path
        d="M11 31c-2-9 3-17 13-17s15 8 13 17c-4 3.5-22 3.5-26 0Z"
        fill="#E9B766"
        stroke="#8A5A12"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 26c6 3 18 3 24 0"
        fill="none"
        stroke="#8A5A12"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="19" cy="21" r="1.6" fill="#9A3A27" />
      <circle cx="27" cy="19" r="1.6" fill="#9A3A27" />
      <circle cx="30" cy="24" r="1.6" fill="#9A3A27" />
    </svg>
  );
}

// kind: 'clue' rings the garden, 'place' shows the solution with the rest crossed
// out, 'reveal' shows it with the culprit marked and the item lit.
export function MiniBoard({ kind, large = false, className }) {
  const cells = [];
  for (let r = 0; r < K.size; r += 1) {
    for (let c = 0; c < K.size; c += 1) {
      const f = furnitureAt(r, c);
      const who = Object.keys(K.solution).find(
        (id) => K.solution[id][0] === r && K.solution[id][1] === c,
      );
      const isItem = K.item.r === r && K.item.c === c;
      let cellExtra = null;
      let slotClass = styles.slot;
      let slotBody = null;

      if (kind === 'clue') {
        if (!f && K.rooms[r][c] === 'G') cellExtra = styles.isRing;
      } else if (who) {
        if (kind === 'reveal' && who === K.culprit) slotClass += ` ${styles.isCulprit}`;
        slotBody = <span className={styles.tok}>{suspectById(who).token}</span>;
      } else if (kind === 'reveal' && isItem) {
        slotClass += ` ${styles.item}`;
        cellExtra = styles.isLit;
        slotBody = <Scone />;
      } else if (!f && kind === 'place') {
        slotClass += ` ${styles.cross}`;
      }

      cells.push(
        <span key={`${r}-${c}`} className={cellClass(r, c, cellExtra)}>
          {f && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={styles.furn}
              src={`/mystery-nook/${f.object}.png`}
              alt=""
              loading="lazy"
              decoding="async"
            />
          )}
          <span className={slotClass}>{slotBody}</span>
        </span>,
      );
    }
  }
  const cls = [styles.mini, large && styles.miniLg, className].filter(Boolean).join(' ');
  return (
    <div className={cls} aria-hidden="true">
      {cells}
    </div>
  );
}

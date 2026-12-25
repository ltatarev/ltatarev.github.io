'use client';

import { useState } from 'react';
import { CASE as K, whyNot } from './case';
import { Scone, cellClass, firstOfRoom, furnitureAt, suspectById } from './MiniBoard';
import board from './board.module.css';
import styles from './landing.module.css';

// The case the visitor can play on the page: cozy-1-01 from the app. The first render
// is the start state (nothing placed, Mabel selected), so the clue and the board are in
// the static HTML for a reader or a crawler that never runs the script.

const START = { placed: {}, selected: 'mabel', ring: null };

const isSolved = (placed) =>
  K.suspects.every((s) => {
    const p = placed[s.id];
    return p && p[0] === K.solution[s.id][0] && p[1] === K.solution[s.id][1];
  });

const sameSquare = (p, r, c) => p && p[0] === r && p[1] === c;

export function PlayableCase() {
  const [game, setGame] = useState(START);
  const [message, setMessage] = useState({ text: '', tone: '' });
  // Roving tabindex: one square is a tab stop, the arrow keys move it.
  const [focusAt, setFocusAt] = useState([0, 0]);

  const { placed, selected, ring } = game;
  const done = isSolved(placed);
  const current = suspectById(selected);

  const say = (text, tone = '') => setMessage({ text, tone });

  function pick(id) {
    setGame((g) => ({ ...g, selected: id, ring: null }));
    say('');
  }

  function onCell(r, c, node) {
    if (done) return;
    const id = selected;
    const here = placed[id];

    // A second tap on the suspect's own square lifts them off the board.
    if (sameSquare(here, r, c)) {
      const rest = { ...placed };
      delete rest[id];
      setGame((g) => ({ ...g, placed: rest }));
      say(`${suspectById(id).name} is off the board.`);
      return;
    }
    // A tap on another suspect selects them.
    const other = Object.keys(placed).find((o) => o !== id && sameSquare(placed[o], r, c));
    if (other) {
      setGame((g) => ({ ...g, selected: other, ring: null }));
      say(`${suspectById(other).name} is selected. Tap their square again to lift them.`);
      return;
    }

    const rest = { ...placed };
    delete rest[id];
    const reason = whyNot(K, rest, id, r, c);
    if (reason) {
      say(reason, 'no');
      // Restart the shake by hand: the class is the same on a second wrong tap, so
      // React would not touch it and the animation would not play again.
      node.classList.remove(board.nope);
      void node.offsetWidth;
      node.classList.add(board.nope);
      return;
    }

    const next = { ...placed, [id]: [r, c] };
    if (isSolved(next)) {
      setGame((g) => ({ ...g, placed: next, ring: null }));
      say('Case solved.', 'yes');
      return;
    }
    const nextSuspect = K.suspects.find((s) => !next[s.id]);
    setGame((g) => ({
      ...g,
      placed: next,
      ring: null,
      selected: nextSuspect ? nextSuspect.id : g.selected,
    }));
    say(
      nextSuspect
        ? `${suspectById(id).name} is placed. Now ${nextSuspect.name}.`
        : 'Someone is out of place. Read the clues again.',
      nextSuspect ? '' : 'no',
    );
  }

  // Arrow keys move over the squares.
  function onCellKey(e, r, c) {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[
      e.key
    ];
    if (!d) return;
    e.preventDefault();
    const nr = Math.min(K.size - 1, Math.max(0, r + d[0]));
    const nc = Math.min(K.size - 1, Math.max(0, c + d[1]));
    setFocusAt([nr, nc]);
    e.currentTarget
      .closest('[role="grid"]')
      .querySelector(`[data-r="${nr}"][data-c="${nc}"]`)
      ?.focus();
  }

  function onPickerKey(e) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const ids = K.suspects.map((s) => s.id);
    const to = ids[(ids.indexOf(selected) + step + ids.length) % ids.length];
    setGame((g) => ({ ...g, selected: to, ring: null }));
    e.currentTarget.querySelector(`[data-id="${to}"]`)?.focus();
  }

  function hint() {
    const wrong = K.suspects.find((s) => {
      const p = placed[s.id];
      return p && !sameSquare(p, ...K.solution[s.id]);
    });
    if (wrong) {
      setGame((g) => ({ ...g, selected: wrong.id, ring: null }));
      say(
        `${wrong.name} is on the wrong square. Lift them off the board and read the clue again.`,
        'hint',
      );
    } else {
      const id = K.hintOrder.find((h) => !placed[h]);
      setGame((g) => ({ ...g, selected: id, ring: id }));
      say(K.hints[id], 'hint');
    }
  }

  function reset() {
    setGame(START);
    say('');
  }

  function squareLabel(r, c, who, f) {
    const room = K.roomNames[K.rooms[r][c]].toLowerCase();
    let what = f ? f.object : 'empty';
    if (who) what = suspectById(who).name;
    else if (done && K.item.r === r && K.item.c === c) what = 'the muffin';
    else if (!f && !done && Object.values(placed).some((p) => p[0] === r || p[1] === c)) {
      // Auto-cross: the row and column of a placed suspect are ruled out.
      what = 'crossed out';
    }
    return `Row ${r + 1}, column ${c + 1}, ${room}, ${what}`;
  }

  const idx = Array.from({ length: K.size }, (_, i) => i);
  const rows = idx.map((r) => {
    const cells = idx.map((c) => {
      const f = furnitureAt(r, c);
      const who = Object.keys(placed).find((id) => sameSquare(placed[id], r, c));
      const isItem = K.item.r === r && K.item.c === c;
      let slotClass = board.slot;
      let slotBody = null;
      if (who) {
        if (done && who === K.culprit) slotClass += ` ${board.isCulprit}`;
        slotBody = <span className={board.tok}>{suspectById(who).token}</span>;
      } else if (done && isItem) {
        slotClass += ` ${board.item}`;
        slotBody = <Scone />;
      } else if (!f && !done && Object.values(placed).some((p) => p[0] === r || p[1] === c)) {
        slotClass += ` ${board.cross}`;
      }
      const ringed = !!ring && !done && !f && suspectById(ring).fits(r, c, K);
      const lit = done && isItem;

      return (
        <button
          key={c}
          type="button"
          role="gridcell"
          data-r={r}
          data-c={c}
          className={cellClass(r, c, ringed && board.isRing, lit && board.isLit)}
          tabIndex={focusAt[0] === r && focusAt[1] === c ? 0 : -1}
          aria-label={squareLabel(r, c, who, f)}
          onClick={(e) => onCell(r, c, e.currentTarget)}
          onKeyDown={(e) => onCellKey(e, r, c)}
        >
          {firstOfRoom(r, c) && (
            <span className={board.roomLabel}>{K.roomNames[K.rooms[r][c]]}</span>
          )}
          {f && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={board.furn}
              src={`/mystery-nook/${f.object}.png`}
              alt=""
              loading="lazy"
              decoding="async"
            />
          )}
          <span className={slotClass}>{slotBody}</span>
        </button>
      );
    });
    return (
      <div key={r} className={board.row} role="row">
        {cells}
      </div>
    );
  });

  return (
    <div className={styles.play}>
      <div className={styles.boardCol}>
        <div
          className={board.board}
          role="grid"
          aria-label={`The house: ${K.size} rows and ${K.size} columns`}
        >
          {rows}
        </div>
        <p className={styles.boardRule}>
          One suspect in each row and each column. Furniture squares stay empty.
        </p>
      </div>

      <div className={styles.clueCol}>
        <div
          className={styles.picker}
          role="radiogroup"
          aria-label="Suspect"
          onKeyDown={onPickerKey}
        >
          {K.suspects.map((s) => {
            const on = s.id === selected;
            const isPlaced = !!placed[s.id];
            return (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={on ? 'true' : 'false'}
                tabIndex={on ? 0 : -1}
                data-id={s.id}
                className={`${styles.pick} ${isPlaced ? styles.isPlaced : ''}`}
                onClick={() => pick(s.id)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/mystery-nook/${s.id}.jpg`}
                  alt=""
                  width="56"
                  height="56"
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.pickName}>{s.name}</span>
                <span className={styles.pickState}>{isPlaced ? 'On the board' : 'To place'}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.clue} hidden={done}>
          <p className={styles.clueWho}>
            <span>{current.name}</span>
            <span>{current.role}</span>
          </p>
          <p className={styles.clueText}>
            {current.clue.map((part, i) =>
              typeof part === 'string' ? (
                part
              ) : (
                <button
                  key={i}
                  type="button"
                  className={styles.key}
                  aria-pressed={ring === current.id ? 'true' : 'false'}
                  title="Ring these squares on the board"
                  onClick={() =>
                    setGame((g) => ({ ...g, ring: g.ring === current.id ? null : current.id }))
                  }
                >
                  {part.key}
                </button>
              ),
            )}
          </p>
        </div>

        <p className={styles.status} role="status" aria-live="polite" data-tone={message.tone}>
          {message.text}
        </p>

        <div className={styles.reveal} hidden={!done}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mystery-nook/agnes.jpg"
            alt=""
            width="72"
            height="72"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3>Agnes took the muffin.</h3>
            <p>She was too shy to ask for a second one.</p>
            <p className={styles.revealRule}>
              The last free square holds the missing item. Whoever is alone with it in its room took
              it.
            </p>
          </div>
        </div>

        <div className={styles.tools}>
          <button type="button" className={styles.btnQuiet} hidden={done} onClick={hint}>
            Need a hint?
          </button>
          <button type="button" className={styles.btnQuiet} onClick={reset}>
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}

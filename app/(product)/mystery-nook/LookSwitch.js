'use client';

import { useState } from 'react';
import styles from './landing.module.css';

const LOOKS = [
  { id: 'paper', label: 'Paper' },
  { id: 'ink', label: 'Ink' },
  { id: 'hc', label: 'High contrast' },
];

// The one piece of the landing page that needs state: it re-themes the small board
// beside it. The board comes in as children from the server, so it stays plain HTML.
// The colours are board tokens set on the stage in landing.module.css.
export function LookSwitch({ children }) {
  const [look, setLook] = useState('paper');
  return (
    <div className={styles.wayDemo}>
      <div className={styles.seg} role="radiogroup" aria-label="Board look">
        {LOOKS.map((l) => (
          <button
            key={l.id}
            type="button"
            role="radio"
            aria-checked={look === l.id ? 'true' : 'false'}
            onClick={() => setLook(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>
      <div className={styles.lookStage} data-look={look}>
        {children}
      </div>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";

import { useSaved } from "./use-saved";
import styles from "./guides.module.css";

/** Numbered steps you can tick off. The ticks are kept in this browser. */
export function Checklist({ slug, steps }: { slug: string; steps: ReactNode[] }) {
  const { saved, toggle } = useSaved(`meemi-guide-steps:${slug}`);
  return (
    <ol className={styles.checklist}>
      {steps.map((step, index) => (
        <li key={index}>
          <label>
            <input type="checkbox" checked={saved.includes(String(index))} onChange={() => toggle(String(index))} />
            <span>{step}</span>
          </label>
        </li>
      ))}
    </ol>
  );
}

/** Tap once for every stitch, and see when the row is complete. */
export function StitchCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const left = target - count;
  const message =
    left > 0
      ? count === 0
        ? `This row needs ${target}`
        : `${left} more to go`
      : left === 0
        ? `That’s ${target}. Your row is done.`
        : "One too many. Check your last stitch.";

  return (
    <div className={styles.counter}>
      <h3>Count your stitches</h3>
      <output aria-live="polite">
        <span className={styles.count}>{count}</span>
        <span className={styles.message}>{message}</span>
      </output>
      <div className={styles.dots} aria-hidden>
        {Array.from({ length: target }, (_, index) => (
          <i key={index} data-on={index < count || undefined} />
        ))}
      </div>
      <div className={styles.counterButtons}>
        <button type="button" className="pl-focus" aria-label="Take one stitch away" onClick={() => setCount(Math.max(0, count - 1))}>
          –1
        </button>
        <button type="button" className="pl-focus" onClick={() => setCount(Math.min(target + 1, count + 1))}>
          +1 stitch
        </button>
        <button type="button" className="pl-focus" onClick={() => setCount(0)}>
          New row
        </button>
      </div>
    </div>
  );
}

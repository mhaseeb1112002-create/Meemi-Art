"use client";

import { useState } from "react";

import styles from "./guides.module.css";

const STITCHES = [
  { key: "sc", us: "Single crochet", uk: "Double crochet", line: "Firm. Toys and bags", height: 62 },
  { key: "hdc", us: "Half double crochet", uk: "Half treble", line: "Soft but solid. Hats", height: 112 },
  { key: "dc", us: "Double crochet", uk: "Treble", line: "Light and quick. Blankets", height: 172 },
] as const;

function Symbol({ kind, height }: { kind: (typeof STITCHES)[number]["key"]; height: number }) {
  return (
    <svg width="40" height={height} viewBox={`0 0 40 ${height}`} aria-hidden>
      {kind === "sc" ? (
        <path d="M8 20 32 52M32 20 8 52" />
      ) : (
        <path
          d={`M6 6H34M20 6V${height - 6}${kind === "dc" ? `M8 ${height * 0.62} 32 ${height * 0.42}` : ""}`}
        />
      )}
    </svg>
  );
}

/** The three basic stitches as chart symbols, drawn to their real order of height. */
export function StitchHeights({ current }: { current: string }) {
  const [names, setNames] = useState<"us" | "uk">("us");
  return (
    <div>
      <div className={styles.switch} role="group" aria-label="Stitch names">
        {(["us", "uk"] as const).map((key) => (
          <button key={key} type="button" className="pl-focus" aria-pressed={names === key} onClick={() => setNames(key)}>
            {key === "us" ? "US names" : "UK names"}
          </button>
        ))}
      </div>
      <ul className={styles.heights}>
        {STITCHES.map((stitch) => (
          <li key={stitch.key} data-current={stitch.key === current || undefined}>
            <span className={styles.symbols}>
              {[0, 1, 2].map((index) => (
                <Symbol key={index} kind={stitch.key} height={stitch.height} />
              ))}
            </span>
            <span className={styles.heightName}>{stitch[names]}</span>
            <span className={styles.heightLine}>{stitch.line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

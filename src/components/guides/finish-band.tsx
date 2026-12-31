"use client";

import Image from "next/image";
import Link from "next/link";

import { plumButtonClass } from "@/components/ui/plum-button";

import { FINISHED_KEY, useSaved } from "./use-saved";
import styles from "./guides.module.css";

/** Tick a guide off, and go on to the next one of the first five. */
export function FinishBand({ slug, next }: { slug: string; next: { href: string; name: string } | null }) {
  const { saved, toggle } = useSaved(FINISHED_KEY);
  const done = saved.includes(slug);
  return (
    <section className={styles.finish} aria-labelledby="finish">
      <Image src="/learn/guide-pages/meemi-celebrate.svg" alt="" width={130} height={130} unoptimized />
      <div>
        <h2 id="finish" className="pl-display">
          {done ? "Well done!" : "Did it work?"}
        </h2>
        <p>{done ? "This guide is ticked off on your Learn page." : "Tick this guide off, so you know where you are."}</p>
      </div>
      <div className={styles.finishButtons}>
        <button
          type="button"
          aria-pressed={done}
          className={plumButtonClass({ style: done ? "secondary" : "primary", size: "md" })}
          onClick={() => toggle(slug)}
        >
          {done ? "Undo" : "I can do this"}
        </button>
        {next && (
          <Link href={next.href} className={plumButtonClass({ style: "secondary", size: "md" })}>
            Next: {next.name}
          </Link>
        )}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { StitchGuide } from "@/lib/content/stitch-guides";

import styles from "./guides.module.css";

type Card = Pick<StitchGuide, "slug" | "name" | "short" | "line" | "group" | "picture">;

const TABS = ["All", "Basic", "Texture"] as const;

/** Every stitch as a picture. All of them are in the page; the tabs only hide some. */
export function StitchGrid({ guides }: { guides: Card[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const both = guides.some((guide) => guide.group === "Texture") && guides.some((guide) => guide.group === "Basic");
  return (
    <>
      {both && (
        <div className={styles.switch} role="group" aria-label="Show stitches">
          {TABS.map((name) => (
            <button key={name} type="button" className="pl-focus" aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <ul className={styles.stitches}>
        {guides.map((guide) => (
          <li key={guide.slug} hidden={tab !== "All" && guide.group !== tab}>
            <Link href={`/blog/${guide.slug}`} className="pl-focus">
              <span className={styles.stitchPicture}>
                <Image src={guide.picture} alt="" fill sizes="(min-width: 1024px) 18rem, 45vw" />
              </span>
              <span className={styles.stitchName}>
                <span className="pl-h3">{guide.name}</span>
                {guide.short && <span className={styles.short}>{guide.short}</span>}
              </span>
              <span className={styles.stitchLine}>{guide.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import { FINISHED_KEY, useSaved } from "./use-saved";
import styles from "./guides.module.css";

/** The first guides in order, on one strand of yarn. Finished ones are ticked. */
export function LearnPath({ steps }: { steps: { slug: string; name: string; line: string; picture: string }[] }) {
  const { saved } = useSaved(FINISHED_KEY);
  const done = steps.filter((step) => saved.includes(step.slug)).length;
  return (
    <>
      <p className={styles.progress}>
        <span aria-hidden>
          <i style={{ width: `${(done / steps.length) * 100}%` }} />
        </span>
        {done} of {steps.length} done
      </p>
      <ol className={styles.path} style={{ "--steps": steps.length } as React.CSSProperties}>
        {steps.map((step, index) => {
          const finished = saved.includes(step.slug);
          return (
            <li key={step.slug} data-done={finished || undefined}>
              <Link href={`/blog/${step.slug}`} className="pl-focus">
                <span className={styles.pathPicture}>
                  <Image src={step.picture} alt="" fill sizes="160px" />
                </span>
                <span className={styles.pathNumber}>
                  {finished ? <Check aria-label="Done" /> : index + 1}
                </span>
                <span className="pl-h3">{step.name}</span>
                <span className={styles.pathLine}>{step.line}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

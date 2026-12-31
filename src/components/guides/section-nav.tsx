"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./guides.module.css";

/** The sections of a guide, always one tap away while reading. */
export function SectionNav({ items }: { items: { id: string; heading: string }[] }) {
  const [current, setCurrent] = useState("");
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.getAttribute("aria-labelledby") ?? "");
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id)?.closest("section");
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  // Keep the current one in view inside its own row, without moving the page.
  useEffect(() => {
    const row = track.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && link) row.scrollTo({ left: link.offsetLeft - 24, behavior: "smooth" });
  }, [current]);

  return (
    <nav aria-label="On this page" className={styles.nav}>
      <div ref={track} className="no-scrollbar">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="pl-focus" aria-current={current === item.id ? "location" : undefined}>
            {item.heading}
          </a>
        ))}
      </div>
    </nav>
  );
}

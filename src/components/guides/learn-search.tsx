"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useId, useRef, useState } from "react";

import styles from "./guides.module.css";

export type SearchEntry = { href: string; title: string; line: string; words: string; picture: string };

const MAX = 5;

/** Finds a guide by the stitch, or by what went wrong. Everything is already on the page. */
export function LearnSearch({ entries, ideas }: { entries: SearchEntry[]; ideas: { label: string; search: string }[] }) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();

  const typed = text.toLowerCase().split(/\s+/).filter(Boolean);
  const found = typed.length
    ? entries
        .filter((entry) => {
          const all = `${entry.title} ${entry.line} ${entry.words}`.toLowerCase();
          return typed.every((word) => all.includes(word));
        })
        .slice(0, MAX)
    : [];
  const showing = open && typed.length > 0;

  return (
    <div
      className={styles.search}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className={styles.searchBox}>
        <Search aria-hidden />
        <input
          ref={input}
          type="search"
          value={text}
          autoComplete="off"
          aria-label="Search the guides"
          aria-controls={list}
          placeholder="What are you stuck on?"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setText(event.target.value);
            setOpen(true);
          }}
        />
      </div>
      <div id={list} className={styles.results} hidden={!showing} aria-live="polite">
        {showing &&
          (found.length > 0 ? (
            <ul>
              {found.map((entry) => (
                <li key={`${entry.href}${entry.title}`}>
                  <Link href={entry.href} className="pl-focus">
                    <Image src={entry.picture} alt="" width={60} height={46} unoptimized={entry.picture.endsWith(".svg")} />
                    <span>
                      <b>{entry.title}</b>
                      <span>{entry.line}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No guide for that yet. Try “edges”, “circle” or the name of a stitch.</p>
          ))}
      </div>
      {ideas.length > 0 && (
        <div className={styles.ideas}>
          {ideas.map((idea) => (
            <button
              key={idea.label}
              type="button"
              className="pl-focus"
              onClick={() => {
                setText(idea.search);
                setOpen(true);
                input.current?.focus();
              }}
            >
              {idea.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

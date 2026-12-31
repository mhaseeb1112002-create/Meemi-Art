"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import type { GuideMove } from "@/lib/content/stitch-guides";

import styles from "./guides.module.css";

export type PlayerStep = GuideMove & { title: string; text: ReactNode };

/**
 * The moves of a stitch beside a moving picture of them.
 *
 * Every move is a button and its text is in the page from the start. Choosing
 * one plays only that part of the clip, again and again. Until a move is chosen
 * the clip runs through all of them by itself, except for someone who asked
 * their device for less motion: they get still pictures until they press play.
 */
export function StepPlayer({
  heading,
  headingId,
  steps,
  clip,
  poster,
  alt,
  head,
  children,
}: {
  heading: string;
  headingId: string;
  steps: PlayerStep[];
  clip?: string;
  poster: string;
  alt: string;
  /** The page title and introduction, above the moves. */
  head: ReactNode;
  children?: ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const waiting = useRef(false);
  const [current, setCurrent] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);

  const step = steps[current];
  const still = step.picture;

  const play = useCallback(() => {
    void video.current?.play().catch(() => undefined);
  }, []);

  const show = useCallback(
    (index: number, byHand: boolean) => {
      const next = (index + steps.length) % steps.length;
      if (byHand) setChosen(true);
      setCurrent(next);
      const element = video.current;
      if (!element) return;
      if (steps[next].from === undefined) {
        element.pause();
        return;
      }
      element.currentTime = steps[next].from + 0.02;
      play();
    },
    [play, steps],
  );

  // Start by itself once, when the picture is on screen.
  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [play]);

  // At the end of a move: hold for a moment, then repeat it or go on.
  useEffect(() => {
    const element = video.current;
    if (!element || !playing || step.to === undefined) return;
    const end = step.to;
    let hold: number | undefined;
    const watch = window.setInterval(() => {
      if (waiting.current || element.currentTime < end - 0.05) return;
      waiting.current = true;
      element.pause();
      hold = window.setTimeout(
        () => {
          waiting.current = false;
          show(chosen ? current : current + 1, false);
        },
        chosen ? 900 : 500,
      );
    }, 50);
    return () => {
      window.clearInterval(watch);
      window.clearTimeout(hold);
      waiting.current = false;
    };
  }, [chosen, current, playing, show, step.to]);

  return (
    <div className={styles.player}>
      <div className={styles.playerText}>
        <div className={styles.playerHead}>{head}</div>
        <div className={styles.playerMoves}>
          <h2 id={headingId} className={styles.movesTitle}>
            {heading}
          </h2>
          <ol className={styles.moves}>
            {steps.map((move, index) => (
              <li key={index}>
                <button
                  type="button"
                  className="pl-focus"
                  aria-current={index === current ? "step" : undefined}
                  onClick={() => show(index, true)}
                >
                  <span className={styles.moveNumber} aria-hidden>
                    {index + 1}
                  </span>
                  <span>
                    {move.title && <b>{move.title}</b>}
                    <span>{move.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {children}
        </div>
      </div>

      <div className={styles.stage}>
        <div className={styles.stagePicture}>
          {clip ? (
            <video
              ref={video}
              src={clip}
              poster={poster}
              aria-label={alt}
              width={880}
              height={660}
              preload="metadata"
              muted
              playsInline
              onPlay={() => setPlaying(true)}
              onPause={() => {
                if (!waiting.current) setPlaying(false);
              }}
            />
          ) : (
            <Image src={poster} alt={alt} width={1200} height={800} priority sizes="(min-width: 1024px) 44rem, 100vw" />
          )}
          {still && (
            <Image
              key={still}
              src={still}
              alt=""
              fill
              sizes="(min-width: 1024px) 44rem, 100vw"
              className={styles.stageStill}
            />
          )}
          <p className={styles.stageTitle} aria-hidden>
            {step.title || `Step ${current + 1}`}
          </p>
          {step.label && <p className={styles.stageLabel}>{step.label}</p>}
        </div>
        <div className={styles.controls}>
          <button type="button" className="pl-focus" onClick={() => show(current - 1, true)}>
            Back
          </button>
          <button type="button" className={`pl-focus ${styles.primary}`} onClick={() => show(current + 1, true)}>
            {current === steps.length - 1 ? "Start again" : "Next move"}
          </button>
          {clip && !still && (
            <>
              <button
                type="button"
                className={`pl-focus ${styles.push}`}
                onClick={() => {
                  if (!playing) return play();
                  setPlaying(false);
                  video.current?.pause();
                }}
              >
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                className="pl-focus"
                aria-pressed={slow}
                onClick={() => {
                  if (video.current) video.current.playbackRate = slow ? 1 : 0.5;
                  setSlow(!slow);
                }}
              >
                Slow
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

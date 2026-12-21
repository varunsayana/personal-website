"use client";

import { useEffect, useRef, useState } from "react";

const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

export default function RevealText({ text, onScroll = false }: { text: string; onScroll?: boolean }) {
  const target = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(!onScroll);

  useEffect(() => {
    const element = target.current;
    if (!onScroll || !element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [onScroll]);
  const characters = Array.from(segmenter.segment(text));
  const step = Math.min(28, 900 / Math.max(characters.length, 1));

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={target} aria-hidden="true" data-reveal={visible ? "visible" : "waiting"}>
        {characters.map(({ segment, index }, position) => (
          <span
            key={index}
            className="header-letter"
            style={{ animationDelay: `calc(var(--header-delay, 0ms) + ${position * step}ms)` }}
          >
            {segment}
          </span>
        ))}
      </span>
    </>
  );
}

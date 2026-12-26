"use client";

import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { heroScenes } from "@/lib/content";

type Line = {
  text: string;
  role: "headline" | "body";
  gold?: boolean;
};

function sceneLines(index: number): Line[] {
  const scene = heroScenes[index];
  return [
    ...scene.headline.map((text, lineIndex) => ({
      text,
      role: "headline" as const,
      gold: lineIndex === scene.headline.length - 1,
    })),
    ...scene.body.map((text) => ({
      text,
      role: "body" as const,
    })),
  ];
}

function fullCounts(index: number) {
  return sceneLines(index).map((line) => line.text.length);
}

function wait(ms: number, signal: { cancelled: boolean; timer: number }) {
  return new Promise<void>((resolve) => {
    signal.timer = window.setTimeout(resolve, ms);
  });
}

export function HeroTypewriter() {
  const reduceMotion = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [visibleCounts, setVisibleCounts] = useState(() => fullCounts(0));
  const [activeLine, setActiveLine] = useState(() => sceneLines(0).length - 1);
  const [cursorOn, setCursorOn] = useState(true);

  const lines = useMemo(() => sceneLines(sceneIndex), [sceneIndex]);
  const fullHeadline = heroScenes[sceneIndex].headline.join(" ");
  const fullBody = heroScenes[sceneIndex].body.join(" ");

  useEffect(() => {
    if (reduceMotion) {
      const frame = requestAnimationFrame(() => {
        setSceneIndex(0);
        setVisibleCounts(fullCounts(0));
        setActiveLine(sceneLines(0).length - 1);
        setCursorOn(false);
      });
      return () => cancelAnimationFrame(frame);
    }

    const signal = { cancelled: false, timer: 0 };
    let currentScene = 0;
    let counts = fullCounts(0);

    const run = async () => {
      await wait(1800, signal);

      while (!signal.cancelled) {
        const currentLines = sceneLines(currentScene);

        for (let lineIndex = currentLines.length - 1; lineIndex >= 0; lineIndex -= 1) {
          setActiveLine(lineIndex);
          for (let count = counts[lineIndex]; count >= 0; count -= 1) {
            if (signal.cancelled) return;
            counts = counts.map((value, index) => (index === lineIndex ? count : value));
            setVisibleCounts([...counts]);
            await wait(16, signal);
          }
        }

        if (signal.cancelled) return;

        currentScene = (currentScene + 1) % heroScenes.length;
        const nextLines = sceneLines(currentScene);
        counts = nextLines.map(() => 0);
        setSceneIndex(currentScene);
        setVisibleCounts([...counts]);
        setActiveLine(0);

        for (let lineIndex = 0; lineIndex < nextLines.length; lineIndex += 1) {
          setActiveLine(lineIndex);
          for (let count = 1; count <= nextLines[lineIndex].text.length; count += 1) {
            if (signal.cancelled) return;
            counts = counts.map((value, index) =>
              index === lineIndex ? count : index < lineIndex ? nextLines[index].text.length : 0,
            );
            setVisibleCounts([...counts]);
            await wait(30, signal);
          }
          await wait(260, signal);
        }

        await wait(2600, signal);
      }
    };

    void run();

    return () => {
      signal.cancelled = true;
      window.clearTimeout(signal.timer);
    };
  }, [reduceMotion]);

  const headlineLines = lines.filter((line) => line.role === "headline");
  const bodyLines = lines.filter((line) => line.role === "body");

  return (
    <div className="mt-5">
      <h1 className="font-display min-h-[6.6rem] text-[1.7rem] leading-[1.12] text-navy sm:min-h-[8.4rem] sm:text-4xl lg:min-h-[10.4rem] lg:text-5xl">
        <span className="sr-only">{fullHeadline}</span>
        <span aria-hidden="true">
          {headlineLines.map((line, index) => {
            const count = visibleCounts[index] ?? 0;
            const showCaret = cursorOn && activeLine === index;
            return (
              <span
                key={`${sceneIndex}-h-${index}`}
                className={`block ${line.gold ? "shiny-text-gold" : "shiny-text"}`}
              >
                {line.text.slice(0, count)}
                {showCaret ? <span className="type-caret" /> : null}
                {count === 0 && !showCaret ? "\u00a0" : null}
              </span>
            );
          })}
        </span>
      </h1>
      <p className="mt-5 min-h-[6.75rem] text-base leading-7 text-muted sm:text-lg sm:leading-8">
        <span className="sr-only">{fullBody}</span>
        <span aria-hidden="true">
          {bodyLines.map((line, index) => {
            const lineIndex = headlineLines.length + index;
            const count = visibleCounts[lineIndex] ?? 0;
            const showCaret = cursorOn && activeLine === lineIndex;
            return (
              <span key={`${sceneIndex}-b-${index}`} className="shiny-text-body block">
                {line.text.slice(0, count)}
                {showCaret ? <span className="type-caret type-caret-body" /> : null}
                {count === 0 && !showCaret ? "\u00a0" : null}
              </span>
            );
          })}
        </span>
      </p>
    </div>
  );
}

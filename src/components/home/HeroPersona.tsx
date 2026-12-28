"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const personas = [
  {
    src: "/hero-persona-female.png",
    alt: "Smiling 3D businesswoman holding a laptop",
  },
  {
    src: "/hero-persona-female-2-diamond.png",
    alt: "Smiling 3D businesswoman holding a board with Prime Market Solutions",
  },
] as const;

export function HeroPersona() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % personas.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="hero-persona">
      <div className="hero-persona-glow" />
      <div className="hero-persona-stage">
        {personas.map((persona, personaIndex) => {
          const active = personaIndex === index;
          return (
            <Image
              key={persona.src}
              src={persona.src}
              alt={active ? persona.alt : ""}
              fill
              sizes="(max-width: 639px) 220px, (max-width: 1023px) 280px, 420px"
              preload={personaIndex === 0}
              fetchPriority={personaIndex === 0 ? "high" : "auto"}
              className={`hero-persona-image ${active ? "is-active" : ""}`}
              aria-hidden={!active}
            />
          );
        })}
      </div>
    </div>
  );
}

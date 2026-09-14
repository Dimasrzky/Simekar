"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const KELAS_ANIMASI = {
  "fade-in-up": "animate-fade-in-up",
  "flip-in": "animate-flip-in",
} as const;

export default function FadeIn({
  children,
  delayMs = 0,
  className,
  animasi = "fade-in-up",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  animasi?: "fade-in-up" | "flip-in";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [terlihat, setTerlihat] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTerlihat(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${terlihat ? KELAS_ANIMASI[animasi] : "opacity-0"} ${className ?? ""}`}
      style={terlihat ? { animationDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

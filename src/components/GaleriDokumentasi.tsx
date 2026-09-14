"use client";

import { useEffect, useRef } from "react";
import type { FotoDokumentasi } from "@/lib/data/padukuhan";

const JEDA_MS = 4000;
const KECEPATAN = 0.6;

export default function GaleriDokumentasi({ foto }: { foto: FotoDokumentasi[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const posisiRef = useRef(0);
  const jedaHinggaRef = useRef(0);

  useEffect(() => {
    let frameId: number;
    function langkah() {
      const el = scrollRef.current;
      if (el && performance.now() >= jedaHinggaRef.current) {
        const batas = el.scrollWidth / 2;
        if (batas > 0) {
          posisiRef.current = (posisiRef.current + KECEPATAN) % batas;
          el.scrollLeft = posisiRef.current;
        }
      }
      frameId = requestAnimationFrame(langkah);
    }
    frameId = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(frameId);
  }, []);

  function catatInteraksi() {
    const el = scrollRef.current;
    if (!el) return;
    jedaHinggaRef.current = performance.now() + JEDA_MS;
    posisiRef.current = el.scrollLeft;
  }

  const fotoGanda = [...foto, ...foto];

  return (
    <div
      ref={scrollRef}
      className="mb-6 flex gap-3 overflow-x-auto"
      onPointerDown={catatInteraksi}
      onWheel={catatInteraksi}
      onTouchMove={catatInteraksi}
    >
      {fotoGanda.map((f, i) => (
        <figure
          key={`${f.src}-${i}`}
          className="w-40 flex-none overflow-hidden rounded-xl border border-primary-200"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.src} alt={f.keterangan} className="aspect-square w-full object-cover" />
          {f.keterangan && (
            <figcaption className="truncate p-2 text-center text-xs text-zinc-600">
              {f.keterangan}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

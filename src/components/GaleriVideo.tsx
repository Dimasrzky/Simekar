import type { FotoDokumentasi } from "@/lib/data/padukuhan";

export default function GaleriVideo({ video }: { video: FotoDokumentasi[] }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {video.map((v) => (
        <figure key={v.src} className="overflow-hidden rounded-xl border border-primary-200">
          <video src={v.src} className="aspect-square w-full object-cover" controls />
          {v.keterangan && (
            <figcaption className="truncate p-2 text-center text-xs text-zinc-600">
              {v.keterangan}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

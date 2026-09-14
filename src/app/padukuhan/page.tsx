import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { padukuhanList } from "@/lib/data/padukuhan";

export default function PadukuhanListPage() {
  return (
    <div className="mx-auto min-w-0 max-w-5xl px-6 py-16">
      <h1 className="mb-8 text-3xl font-semibold text-white">
        Padukuhan di Kalurahan Girisekar
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {padukuhanList.map((p, i) => (
          <FadeIn key={p.slug} animasi="flip-in" delayMs={i * 100}>
            <Link
              href={`/padukuhan/${p.slug}`}
              className="block rounded-xl border border-primary-200 p-5 transition hover:border-primary-500 hover:shadow-sm"
            >
              <h2 className="text-lg font-medium text-primary-400 text-yellow">{p.nama}</h2>
              <p className="mt-2 text-sm text-zinc-200">
                {p.jumlahRt} RT / {p.jumlahRw} RW
              </p>
            </Link>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function PadukuhanListPage() {
  const supabase = await createClient();
  const { data: padukuhan } = await supabase
    .from("padukuhan")
    .select("slug, nama, jumlah_penduduk, jumlah_rt, jumlah_rw")
    .order("nama");

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="mb-8 text-3xl font-semibold text-primary-800">
        Padukuhan di Kalurahan Girisekar
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {padukuhan?.map((p) => (
          <Link
            key={p.slug}
            href={`/padukuhan/${p.slug}`}
            className="rounded-xl border border-primary-200 p-5 transition hover:border-primary-500 hover:shadow-sm"
          >
            <h2 className="text-lg font-medium text-primary-800">{p.nama}</h2>
            <p className="mt-2 text-sm text-zinc-600">
              {p.jumlah_penduduk} jiwa &middot; {p.jumlah_rt} RT / {p.jumlah_rw} RW
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

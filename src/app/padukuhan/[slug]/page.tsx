import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function PadukuhanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: padukuhan } = await supabase
    .from("padukuhan")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!padukuhan) notFound();

  const { data: potensi } = await supabase
    .from("potensi")
    .select("kategori, nama, deskripsi, foto_url")
    .eq("padukuhan_id", padukuhan.id);

  const kategoriLabel: Record<string, string> = {
    makanan: "Makanan Khas",
    kebudayaan: "Kebudayaan",
    destinasi: "Destinasi",
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-primary-800">
        Padukuhan {padukuhan.nama}
      </h1>

      {padukuhan.video_url && (
        <div className="mt-6 aspect-video overflow-hidden rounded-xl bg-black/5">
          <video className="h-full w-full" src={padukuhan.video_url} controls />
        </div>
      )}

      {padukuhan.deskripsi && (
        <p className="mt-6 text-zinc-700">{padukuhan.deskripsi}</p>
      )}

      {/* Statistik */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["Penduduk", padukuhan.jumlah_penduduk],
          ["KK", padukuhan.jumlah_kk],
          ["RT", padukuhan.jumlah_rt],
          ["RW", padukuhan.jumlah_rw],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-primary-50 p-4 text-center">
            <p className="text-2xl font-semibold text-primary-800">{value}</p>
            <p className="text-sm text-zinc-600">{label}</p>
          </div>
        ))}
      </div>

      {/* Maps animasi */}
      {padukuhan.maps_embed_url && (
        <div className="mt-8 aspect-video overflow-hidden rounded-xl">
          <iframe src={padukuhan.maps_embed_url} className="h-full w-full" loading="lazy" />
        </div>
      )}

      {/* Potensi: makanan, kebudayaan, destinasi */}
      {(["makanan", "kebudayaan", "destinasi"] as const).map((kategori) => {
        const items = potensi?.filter((p) => p.kategori === kategori) ?? [];
        if (items.length === 0) return null;
        return (
          <section key={kategori} className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-primary-800">
              {kategoriLabel[kategori]}
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {items.map((item) => (
                <div key={item.nama} className="rounded-xl border border-primary-200 p-4">
                  <p className="font-medium text-primary-800">{item.nama}</p>
                  {item.deskripsi && (
                    <p className="mt-1 text-sm text-zinc-600">{item.deskripsi}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

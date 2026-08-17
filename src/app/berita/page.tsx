import { createClient } from "@/lib/supabase/server";

export default async function BeritaPage() {
  const supabase = await createClient();
  const { data: berita } = await supabase
    .from("berita")
    .select("slug, judul, ringkasan, published_at")
    .order("published_at", { ascending: false });

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-8 text-3xl font-semibold text-primary-800">Berita Desa</h1>
      <div className="flex flex-col gap-6">
        {berita?.map((b) => (
          <article key={b.slug} className="rounded-xl border border-primary-200 p-5">
            <h2 className="text-lg font-medium text-primary-800">{b.judul}</h2>
            {b.ringkasan && <p className="mt-2 text-sm text-zinc-600">{b.ringkasan}</p>}
          </article>
        ))}
        {!berita?.length && (
          <p className="text-zinc-500">Belum ada berita yang dipublikasikan.</p>
        )}
      </div>
    </div>
  );
}

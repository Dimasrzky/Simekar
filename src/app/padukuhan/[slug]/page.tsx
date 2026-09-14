import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/FadeIn";
import GaleriDokumentasi from "@/components/GaleriDokumentasi";
import GaleriVideo from "@/components/GaleriVideo";
import { padukuhanList, type TabelProfil } from "@/lib/data/padukuhan";
import { isVideoSrc } from "@/lib/media";

function renderTeksTebal(teks: string) {
  return teks.split(/\*\*(.+?)\*\*/g).map((bagian, i) =>
    i % 2 === 1 ? <strong key={i}>{bagian}</strong> : bagian,
  );
}

function TabelSubjudul({ tabel }: { tabel: TabelProfil }) {
  return (
    <div className="mt-4 w-full max-w-full overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-amber-500">
            {tabel.kolom.map((kolom) => (
              <th
                key={kolom}
                className="border border-primary-200 px-4 py-2 text-center font-semibold text-primary-800"
              >
                {kolom}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tabel.baris.map((baris, i) => (
            <tr key={i}>
              {baris.map((sel, j) => (
                <td
                  key={j}
                  className="break-words border border-primary-200 px-4 py-2 text-primary"
                >
                  {sel}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function PadukuhanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const padukuhan = padukuhanList.find((p) => p.slug === slug);

  if (!padukuhan) {
    notFound();
  }

  const kategoriLabel: Record<string, string> = {
    makanan: "Makanan Khas",
    kebudayaan: "Kebudayaan",
    destinasi: "Destinasi",
  };

  const fotoDokumentasi = padukuhan.dokumentasi?.filter((d) => !isVideoSrc(d.src)) ?? [];
  const videoDokumentasi = padukuhan.dokumentasi?.filter((d) => isVideoSrc(d.src)) ?? [];

  return (
    <div className="mx-auto min-w-0 max-w-4xl overflow-x-hidden px-6 py-16">
      <FadeIn>
        <Link
          href="/padukuhan"
          className="mb-6 inline-flex items-center gap-1 text-sm text-primary-400 hover:text-primary-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Kembali ke Daftar Padukuhan
        </Link>
      </FadeIn>

      {fotoDokumentasi.length > 0 && (
        <FadeIn delayMs={100}>
          <GaleriDokumentasi foto={fotoDokumentasi} />
        </FadeIn>
      )}

      {videoDokumentasi.length > 0 && (
        <FadeIn delayMs={100}>
          <GaleriVideo video={videoDokumentasi} />
        </FadeIn>
      )}

      <FadeIn delayMs={150}>
        <h1 className="text-3xl font-semibold text-primary">
          Padukuhan {padukuhan.nama}
        </h1>
      </FadeIn>

      {padukuhan.videoUrl && (
        <FadeIn delayMs={200}>
          <div className="mt-6 aspect-video overflow-hidden rounded-xl bg-black/5">
            <video className="h-full w-full" src={padukuhan.videoUrl} controls />
          </div>
        </FadeIn>
      )}

      {padukuhan.deskripsi && (
        <FadeIn delayMs={200}>
          <p className="mt-6 text-zinc-600">{padukuhan.deskripsi}</p>
        </FadeIn>
      )}

      {/* Statistik */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["Luas Wilayah", `${padukuhan.luasWilayah} Ha`],
          ["KK", padukuhan.jumlahKk],
          ["RT", padukuhan.jumlahRt],
          ["RW", padukuhan.jumlahRw],
        ].map(([label, value], i) => (
          <FadeIn key={label} delayMs={i * 80}>
            <div className="rounded-xl bg-primary-50 p-4 text-center">
              <p className="text-2xl font-semibold text-primary-800">{value}</p>
              <p className="text-sm text-zinc-600">{label}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Maps animasi */}
      {padukuhan.mapsEmbedUrl && (
        <FadeIn>
          <div className="mt-8 aspect-video overflow-hidden rounded-xl">
            <iframe src={padukuhan.mapsEmbedUrl} className="h-full w-full" loading="lazy" />
          </div>
        </FadeIn>
      )}

      {/* Potensi: makanan, kebudayaan, destinasi */}
      {(["makanan", "kebudayaan", "destinasi"] as const).map((kategori) => {
        const items = padukuhan.potensi.filter((p) => p.kategori === kategori);
        if (items.length === 0) return null;
        return (
          <FadeIn key={kategori}>
            <section className="mt-10">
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
          </FadeIn>
        );
      })}

      {/* Subjudul profil dusun */}
      {padukuhan.profil.map((item) => (
        <FadeIn key={item.judul}>
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-semibold text-primary-300">{item.judul}</h2>
            {item.gambar && (
              <div className="overflow-hidden rounded-xl border border-primary-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.gambar} alt={item.judul} className="h-auto w-full" />
              </div>
            )}
            {item.isi && (
              <p className="whitespace-pre-line text-primary">{renderTeksTebal(item.isi)}</p>
            )}
            {item.tabel && <TabelSubjudul tabel={item.tabel} />}
            {item.isiSetelahTabel && (
              <p className="mt-4 whitespace-pre-line text-primary">
                {renderTeksTebal(item.isiSetelahTabel)}
              </p>
            )}
            {item.tabel2 && <TabelSubjudul tabel={item.tabel2} />}
            {item.isiSetelahTabel2 && (
              <p className="mt-4 whitespace-pre-line text-primary">
                {renderTeksTebal(item.isiSetelahTabel2)}
              </p>
            )}
          </section>
        </FadeIn>
      ))}
    </div>
  );
}

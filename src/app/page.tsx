export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero section: background video + judul & deskripsi sistem */}
      <section className="relative flex h-[80vh] min-h-[480px] items-center justify-center overflow-hidden text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/video/BG.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-primary-950/60" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">SIMEKAR</h1>
          <p className="mt-4 text-lg text-white/90">
            Sistem Informasi &amp; Profil Kalurahan Girisekar
            <br />
            data kependudukan, potensi, dan layanan informasi padukuhan dalam satu platform.
          </p>
        </div>
      </section>

      {/* Video singkat keseluruhan padukuhan */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16">
        <h2 className="mb-6 text-center text-2xl font-semibold text-primary-800">
          Mengenal Kalurahan Girisekar
        </h2>
        <div className="aspect-video overflow-hidden rounded-xl bg-black/5">
          <video className="h-full w-full" src="/videos/profil-kalurahan.mp4" controls />
        </div>
      </section>

      {/* Deskripsi desa */}
      <section className="bg-primary-50 px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-semibold text-primary-800">
            Tentang Kalurahan Girisekar
          </h2>
          <p className="text-zinc-700">
            Deskripsi umum kalurahan akan tampil di sini (diambil dari
            Supabase).
          </p>
        </div>
      </section>

      {/* Sambutan kepala kalurahan, dukuh, dan tokoh desa */}
      <section className="mx-auto w-full max-w-5xl px-6 py-16">
        <h2 className="mb-8 text-center text-2xl font-semibold text-primary-800">
          Sambutan
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {["Lurah Girisekar", "Dukuh", "Tokoh Desa"].map((jabatan) => (
            <div key={jabatan} className="rounded-xl border border-primary-200 p-5">
              <div className="mb-3 h-16 w-16 rounded-full bg-primary-200" />
              <p className="font-medium text-primary-800">{jabatan}</p>
              <p className="mt-2 text-sm text-zinc-600">
                Kutipan sambutan singkat akan tampil di sini.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

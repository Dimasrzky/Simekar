import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <div className="min-w-0 flex flex-col">
      {/* Hero section: background video + judul & deskripsi sistem */}
      <section className="relative flex h-[51vh] min-h-[320px] items-center justify-center overflow-hidden text-white sm:h-[80vh] sm:min-h-[480px]">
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
          <h1 className="animate-fade-in-up text-4xl font-bold sm:text-5xl">SIMEKAR</h1>
          <p
            className="mt-4 animate-fade-in-up text-lg text-white/90"
            style={{ animationDelay: "150ms" }}
          >
            Sistem Informasi &amp; Profil Kalurahan Girisekar
            <br />
            layanan informasi padukuhan dalam satu platform.
          </p>
        </div>
      </section>

      {/* Video singkat keseluruhan padukuhan */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16">
        <h2 className="mb-6 text-center text-2xl font-semibold text-primary-800">
          Mengenal Kalurahan Girisekar
        </h2>
        <div className="aspect-video overflow-hidden rounded-xl bg-black/5">
          <video className="h-full w-full" src="/video/latest.mp4" controls />
        </div>
      </section>

      {/* Deskripsi desa */}
      <section className="bg-primary-50 px-6 py-16">
        <FadeIn>
          <h2 className="mb-4 text-center text-2xl font-semibold text-primary-800">
            Tentang Kalurahan Girisekar
          </h2>
        </FadeIn>
        <FadeIn delayMs={150}>
          <p className="mx-auto max-w-3xl text-justify text-zinc-700">
            Desa Girisekar berada di Kecamatan Panggang, Kabupaten Gunungkidul, DIY. Kecamatan Panggang mempunyai cakupan wilayah yang cukup besar, maka oleh peraturan Pemerintah Daerah kecamatan ini dipecah menjadi 2 menjadi kecamatan Panggang dengan 6 desa dan kecamatan Purwosari dengan 5 desa. Demikian juga di kecamatan-kecamatan lain di Gunungkidul seperti kecamatan Paliyan yang dipecah menjadi Paliyan dan Saptosari, Nglipar dipecah menjadi Nglipar dan Gedangsari, Rongkop dipecah menjadi Rongkop dan Girisubo, dan Tepus yang dipecah menjadi Tepus dan Tanjungsari.
          </p>
        </FadeIn>
        <FadeIn delayMs={300}>
          <p className="mx-auto mt-4 max-w-3xl text-justify text-zinc-700">
            Desa Girisekar awalnya bernama kelurahan Sawah. Nama Girisekar merupakan pemberian dari Pemerintah Daerah. Seluruh desa di Kecamatan Panggang diberi nama dengan awalan Giri, seperti Girimulyo, Giripurwo, Girisekar, dsb. Nama tersebut dimungkinkan karena letaknya di daerah pegunungan sehingga disebut Giri. Namun dari beberapa sumber tokoh masyarakat yang diwawancara tidak ada yang mengetahui secara pasti sejarah Desa Girisekar.
          </p>
        </FadeIn>
      </section>
    </div>
  );
}

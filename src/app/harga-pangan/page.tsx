import { createClient } from "@/lib/supabase/server";

export default async function HargaPanganPage() {
  const supabase = await createClient();
  const { data: komoditas } = await supabase
    .from("komoditas")
    .select("id, nama, kategori, satuan")
    .order("nama");

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-2 text-3xl font-semibold text-primary-800">
        Harga Pangan &amp; Peternakan
      </h1>
      <p className="mb-8 text-zinc-600">
        Harga aktual dan prediksi harga komoditas, beserta info toko/lapak
        penjual terdekat.
      </p>
      <div className="overflow-hidden rounded-xl border border-primary-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-50">
            <tr>
              <th className="px-4 py-3 text-primary-800">Komoditas</th>
              <th className="px-4 py-3 text-primary-800">Kategori</th>
              <th className="px-4 py-3 text-primary-800">Satuan</th>
            </tr>
          </thead>
          <tbody>
            {komoditas?.map((k) => (
              <tr key={k.id} className="border-t border-primary-100">
                <td className="px-4 py-3">{k.nama}</td>
                <td className="px-4 py-3 capitalize">{k.kategori}</td>
                <td className="px-4 py-3">{k.satuan}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!komoditas?.length && (
          <p className="p-4 text-zinc-500">Belum ada data komoditas.</p>
        )}
      </div>
    </div>
  );
}

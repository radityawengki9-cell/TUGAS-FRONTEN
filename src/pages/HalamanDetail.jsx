import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { ALAMAT_API } from "../alamat";
import { useFavorit } from "../favoritcontext";

function HalamanDetail() {
  const { id } = useParams();
  const {daftarFavorit, ubahFavorit} = useFavorit();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("memuat");

  
  useEffect(() => {
    async function ambilItem() {
      try {
        const response = await fetch(
          `${ALAMAT_API}/${id}`
        );

        if (response.status === 404) {
          setStatus("tidak-ada");
          return;
        }
// Status 404 dibedakan dari gagal agar pengguna tahu barang memang tidak tersedia.
        if (!response.ok) {
          throw new Error();
        }

        const data = await response.json();

        setItem(data);
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }

    ambilItem();
  }, [id]);
  // [id] digunakan agar data diambil ulang saat pengguna membuka barang yang berbeda.

  let isi;

  if (status === "memuat") {
    isi = <p>Sedang memuat...</p>;
  } else if (status === "gagal") {
    isi = <p>Gagal mengambil data.</p>;
  } else if (status === "tidak-ada") {
    isi = <p>Barang tidak ditemukan.</p>;
  } else {

    const sudahFavorit = item && daftarFavorit.includes(item.id);
    const teksTombol = sudahFavorit
    ? "Hapus dari Favorit"
    : "Tambah ke Favorit";
    isi = (
  <article className="max-w-2xl p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
    <h1 className="text-2xl font-bold mb-2">
      {item.nama}
    </h1>

    <p className="text-gray-500 mb-4">
      {item.kasus}
    </p>

    <p className="text-xl font-bold text-green-700 mb-4">
      Rp{item.harga.toLocaleString("id-ID")} /ton
    </p>
    
    <p className="text-blue-500 mb-4 font-semibold">
        {item.kategori}
    </p>

    <h2 className="font-semibold mb-2">
      Deskripsi
    </h2>

    <p className="text-gray-700">
      {item.deskripsi || "Belum ada deskripsi."}
    </p>

    <button
     onClick={() => ubahFavorit(item.id)}
     className={`mt-6 px-4 py-2 rounded-lg text-white ${
        sudahFavorit
      ? "bg-red-600 hover:bg-red-700"
      : "bg-green-700 hover:bg-green-800"}`} >
    {teksTombol}
    </button>
  </article>
    );
  }

  return (
    <div>
      <Link
  to="/"
  className="inline-block mb-4 text-green-700 font-bold hover:underline"
>
  ← Kembali 
</Link>

      {isi}
    </div>
  );
}

export default HalamanDetail;
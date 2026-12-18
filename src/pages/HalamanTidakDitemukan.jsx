import { Link } from "react-router";

function HalamanTidakDitemukan() {
  return (
    <section className="text-center py-10">
      <h1 className="text-3xl font-bold text-red-600">
        404
      </h1>

      <p className="mt-2">
        Halaman yang Anda cari tidak ditemukan.
      </p>

      <Link
        to="/"
        className="inline-block mt-4 px-4 py-2 bg-green-700 text-white rounded-lg"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}

export default HalamanTidakDitemukan;
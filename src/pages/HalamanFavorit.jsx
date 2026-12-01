import { useState, useEffect } from "react";
import { ALAMAT_API } from "../alamat";
import { useFavorit } from "../favoritcontext";
import Kartu from "../component/kartu";

function HalamanFavorit() {
  const { daftarFavorit, ubahFavorit} = useFavorit();

  const [daftarItem, setDaftarItem] = useState([]);
  const [status, setStatus] = useState("memuat");

  useEffect(() => {
    async function ambilData() {
      try {
        const response = await fetch(ALAMAT_API);

        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }

        const data = await response.json();

        setDaftarItem(data);
        setStatus("berhasil");
      } catch (error) {
        setStatus("gagal");
      }
    }

    ambilData();
  }, []);

 console.log("daftarFavorit", daftarFavorit);



const barangFavorit = daftarItem.filter((item) =>
  daftarFavorit.includes(item.id)
);
  



  let isi;

  if (status === "memuat") {
    isi = <p>Sedang memuat data...</p>;
  } else if (status === "gagal") {
    isi = <p className="text-red-500">Gagal memuat data.</p>;
  } else if (barangFavorit.length === 0) {
    isi = <p>Belum ada barang favorit.</p>;
  } else {
    isi = (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {barangFavorit.map((item) => (
          <Kartu
            key={item.id}
            item={item}
            onHapus={() => ubahFavorit(item.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">
        Barang Favorit
      </h2>

      {isi}
    </section>
  );
}

export default HalamanFavorit;
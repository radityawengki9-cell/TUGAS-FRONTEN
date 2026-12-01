import { createContext, useContext, useState } from "react";

const FavoritContext = createContext(null);

export function FavoritProvider({ children }) {
  const [daftarFavorit, setDaftarFavorit] = useState([]);
// Yang disimpan hanya id agar data barang tetap mengikuti isi server terbaru.
  function ubahFavorit(id) {
    if (daftarFavorit.includes(id)) {
      setDaftarFavorit(
        daftarFavorit.filter((itemId) => itemId !== id)
      );
    } else {
      setDaftarFavorit([
        ...daftarFavorit,
        id,
      ]);
    }
  }

  return (
    <FavoritContext
      value={{
        daftarFavorit,
        ubahFavorit,
      }}
    >
      {children}
    </FavoritContext>
  );
}

export function useFavorit() {
  return useContext(FavoritContext);
}
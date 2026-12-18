import { Link } from "react-router";
import { useFavorit } from "../favoritcontext";
// Link dipakai supaya perpindahan halaman tidak me-refresh aplikasi React.

function Navbar() {
  const { daftarFavorit } = useFavorit();


  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-green-500 text-white">
      <Link to="/" className="text-xl font-bold">
        Ekspor Impor
      </Link>

      <div className="flex gap-4">
        <Link to="/">Barang</Link>

        <Link to="/favorit">
          Favorit({daftarFavorit.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
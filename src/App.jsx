import { Routes, Route } from "react-router";
import Navbar from "./component/navbar";
import Halamanitem from "./pages/Halamanitem";
import HalamanFavorit from "./pages/Halamanfavorit";
import HalamanDetail from "./pages/HalamanDetail";
import HalamanTidakDitemukan from "./pages/Halamantidakditemukan";


function App() {



return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
    <header>
        <Navbar />
    </header>

      

      <main className="max-w-5xl mx-auto px-6 py-10">
         <Routes>
          <Route path="/" element ={<Halamanitem/>}/>

          <Route path="/barang/:id" element={<HalamanDetail/>}/>

          <Route path="/Favorit" element={<HalamanFavorit/>}/>

          <Route path="*" element={<HalamanTidakDitemukan />}/>

         </Routes>
      </main>

      
        <footer className="px-6 py-6 text-center text-sm text-gray-500 border-t border-gray-200 mt-10">
             <p>Komoditas Impor dan Ekspor</p>
        </footer>
      
    </div>
);
}
export default App;
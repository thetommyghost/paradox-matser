import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import New from "./pages/New";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Category from "./pages/Category";
import Lamps from "./pages/products/lamps";
import Animals from "./pages/products/Animals";
import Music from "./pages/products/Music";
import Posters from "./pages/products/Posters";
import LampDetails from "./pages/products/LampDetails";
import AnimalDetails from "./pages/products/AnimalDetails";
import MusicDetails from "./pages/products/MusicDetails";
import PosterDetails from "./pages/products/PosterDetails";




export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* المحتوى تحت الناف */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/new" element={<New />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<Category />} />
          <Route path="/products/lamps" element={<Lamps />} />
          <Route path="/products/lamps/:id" element={<LampDetails />} />
          <Route path="/products/animals" element={<Animals />} />
          <Route path="/products/animals/:id" element={<AnimalDetails />} />
          <Route path="/products/music" element={<Music />} />
          <Route path="/products/music/:id" element={<MusicDetails />} />
          <Route path="/products/posters" element={<Posters />} />
          <Route path="/products/posters/:id" element={<PosterDetails />} />


      
          

          

        </Routes>
      </div>
    </div>
  );
}

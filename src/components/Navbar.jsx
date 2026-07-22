import { useState } from "react";
import { Menu, Search, Heart, User } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md text-white">
        <div className="flex items-center justify-between px-10 py-4">
         
          <div className="flex items-center gap-6 text-sm">
            <button
              onClick={() => setMenuOpen(true)}
              className="flex items-center gap-2"
            >
              <Menu size={18} />
              <span>Menu</span>
            </button>

            <div className="flex items-center gap-2 cursor-pointer">
              <Search size={18} />
              <span>Search</span>
            </div>
          </div>

          
          <h1 className="text-lg md:text-xl tracking-[0.3em] font-serif text-center">
            LUXURY WORLD
          </h1>

          
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#contact"
              className="cursor-pointer hidden md:block hover:text-[#d8cbb8] transition"
            >
              Call Us
            </a>

            <Heart size={18} className="cursor-pointer" />
            <User size={18} className="cursor-pointer" />
          </div>
        </div>
      </nav>

      
      <div
        className={`fixed top-0 left-0 h-full w-[300px] bg-black z-50 transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } transition duration-300`}
      >
        <div className="p-6 text-white">
          <button onClick={() => setMenuOpen(false)} className="mb-8 text-xl">
            ✕
          </button>

          <ul className="space-y-6 uppercase">
            <li>Handbags</li>
            <li>Women</li>
            <li>Men</li>
            <li>Children</li>
            <li>Travel</li>
            <li>Perfume</li>
            <li>Crochet</li>
            <li>Shoes</li>
          </ul>
        </div>
      </div>

      
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}
    </>
  );
}

export default Navbar;

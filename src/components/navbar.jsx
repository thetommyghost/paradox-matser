import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/LOGO.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    [
      "whitespace-nowrap uppercase font-bold text-sm tracking-wide",
      "px-3 py-2 rounded-lg",
      "transition",
      "hover:bg-gray-100",
      isActive ? "text-black" : "text-gray-700",
    ].join(" ");

  const dropdownLink =
    "block px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition";

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="h-16 grid grid-cols-3 items-center ">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Paradox Logo"
              className="w-10 h-10 rounded-xl object-contain bg-white border border-gray-200 p-1"
            />
            <span className="font-extrabold uppercase tracking-widest text-black">
              Paradox
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>

            {/* Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={[
                  "uppercase font-bold text-sm tracking-wide",
                  "px-3 py-2 rounded-lg",
                  "text-gray-700 hover:text-black hover:bg-gray-100 transition",
                  "flex items-center gap-1",
                ].join(" ")}
              >
                Products
                <span className="whitespace-nowrap inline-block transition-transform duration-200 group-hover:rotate-180">
                  ▾
                </span>
              </button>

              {/* hover bridge */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50">
                <div
                  className={[
                    "w-56 rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden",
                    "opacity-0 translate-y-2 pointer-events-none",
                    "transition duration-200",
                    "group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto",
                  ].join(" ")}
                >
                  <NavLink to="/products/lamps" className={dropdownLink}>
                    Lamps
                  </NavLink>
                  <div className="h-px bg-gray-200" />
                  <NavLink to="/products/animals" className={dropdownLink}>
                    Dog / Bears / Lions
                  </NavLink>
                  <div className="h-px bg-gray-200" />
                  <NavLink to="/products/music" className={dropdownLink}>
                    Music
                  </NavLink>
                  <div className="h-px bg-gray-200" />
                  <NavLink to="/products/posters" className={dropdownLink}>
                    Posters
                  </NavLink>
                </div>
              </div>
            </div>

            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>
            <NavLink to="/new" className={linkClass}>
              New
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Mobile Button */}
          <button
            className="md:hidden inline-flex items-center justify-center h-10 w-10 ml-auto rounded-xl border border-gray-200 text-black hover:bg-gray-100 transition"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={[
            "md:hidden overflow-hidden transition-all duration-300",
            open ? "max-h-[520px] pb-4" : "max-h-0",
          ].join(" ")}
        >
          <div className="pt-2">
            <NavLink to="/" className={mobileItemClass} onClick={() => setOpen(false)}>
              Home
            </NavLink>

            {/* Mobile Products (simple list) */}
            <div className="mt-2 rounded-2xl border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 font-extrabold uppercase text-xs tracking-widest text-gray-600 bg-gray-50">
                Products
              </div>
              <NavLink
                to="/products/lamps"
                className={mobileSubItemClass}
                onClick={() => setOpen(false)}
              >
                Lamps
              </NavLink>
              <NavLink
                to="/products/animals"
                className={mobileSubItemClass}
                onClick={() => setOpen(false)}
              >
                Dog / Bears / Lions
              </NavLink>
              <NavLink
                to="/products/music"
                className={mobileSubItemClass}
                onClick={() => setOpen(false)}
              >
                Music
              </NavLink>
              <NavLink
                to="/products/posters"
                className={mobileSubItemClass}
                onClick={() => setOpen(false)}
              >
                Posters
              </NavLink>
            </div>

            <div className="mt-2">
              <NavLink to="/about" className={mobileItemClass} onClick={() => setOpen(false)}>
                About Us
              </NavLink>
              <NavLink to="/new" className={mobileItemClass} onClick={() => setOpen(false)}>
                New
              </NavLink>
              <NavLink to="/contact" className={mobileItemClass} onClick={() => setOpen(false)}>
                Contact Us
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* Tailwind-only classes (as strings) */
const mobileItemClass = ({ isActive }) =>
  [
    "block w-full mt-2",
    "px-4 py-3 rounded-xl",
    "border border-gray-200",
    "font-bold uppercase text-sm tracking-wide",
    "transition",
    isActive ? "bg-black text-white border-black" : "bg-white text-black hover:bg-gray-100",
  ].join(" ");

const mobileSubItemClass = ({ isActive }) =>
  [
    "block w-full px-4 py-3 text-sm font-semibold transition",
    isActive ? "bg-black text-white" : "bg-white text-gray-800 hover:bg-gray-100",
  ].join(" ");

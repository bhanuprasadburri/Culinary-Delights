import { Link, useLocation } from "wouter";
import { useState } from "react";
import { ShoppingCart, Menu, X, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/store/cartStore";

const links = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Order Food", to: "/order" },
  { label: "Book Table", to: "/reservation" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const count = useCart((s) => s.count());

  return (
    <header className="sticky top-0 z-50 bg-[#1f2b33]/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0">
            <img
              src="https://img.freepik.com/premium-vector/food-logo-design_863867-638.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white font-bold text-lg tracking-wide group-hover:text-amber-400 transition-colors flex items-center gap-1">
            <UtensilsCrossed className="w-4 h-4 text-amber-400" />
            CULINARY DELIGHTS
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                location === l.to
                  ? "bg-amber-400/20 text-amber-400"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/order"
            className="relative ml-3 p-2 text-gray-300 hover:text-white transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-[#1f2b33] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </Link>
          <Link to="/login" className="ml-2 px-4 py-1.5 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] text-sm font-bold rounded-full transition-colors">
            Login
          </Link>
        </nav>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-3">
          <Link to="/order" className="relative p-2 text-gray-300">
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-[#1f2b33] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="text-white p-1"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1f2b33] border-t border-white/10 px-4 pb-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block py-2.5 text-sm font-medium border-b border-white/5 ${
                location === l.to ? "text-amber-400" : "text-gray-300"
              }`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/login"
            className="block mt-3 text-center px-4 py-2 bg-amber-400 text-[#1f2b33] font-bold rounded-full text-sm"
            onClick={() => setOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}

import { Link, useLocation } from "wouter";
import { useState } from "react";
import { ShoppingCart, Menu, X, UtensilsCrossed, User, LogOut } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { useUser } from "@/store/userStore";

const links = [
  { label: "Home", to: "/" },
  { label: "Order & Menu", to: "/order" },
  { label: "Book Table", to: "/reservation" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const count = useCart((s) => s.count());
  const { isLoggedIn, user, logout } = useUser();

  const isActive = (to: string) =>
    to === "/" ? location === "/" : location.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-[#1a2530]/97 backdrop-blur-md border-b border-white/8 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 shadow-md">
            <img
              src="https://img.freepik.com/premium-vector/food-logo-design_863867-638.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-white font-extrabold text-base tracking-wider group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <UtensilsCrossed className="w-3.5 h-3.5 text-amber-400" />
              CULINARY DELIGHTS
            </span>
            <span className="text-[10px] text-amber-400/70 tracking-widest font-medium block -mt-0.5">TASTE • PASSION • QUALITY</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive(l.to)
                  ? "bg-amber-400/15 text-amber-400 border border-amber-400/20"
                  : "text-gray-300 hover:text-white hover:bg-white/8"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-2">
          <Link
            to="/order"
            className="relative p-2.5 text-gray-300 hover:text-amber-400 transition-colors rounded-lg hover:bg-white/8"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-amber-400 text-[#1a2530] text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-extrabold px-1">
                {count}
              </span>
            )}
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-2 ml-1">
              <Link
                to="/profile"
                className="flex items-center gap-2 px-3 py-1.5 bg-white/8 hover:bg-white/15 border border-white/15 rounded-full transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-[#1a2530] text-xs font-extrabold flex-shrink-0">
                  {user.name.charAt(0).toUpperCase() || "U"}
                </div>
                <span className="text-white text-sm font-medium max-w-[80px] truncate">
                  {user.name.split(" ")[0] || "Profile"}
                </span>
              </Link>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors rounded-lg hover:bg-white/8"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/profile"
                className="p-2.5 text-gray-300 hover:text-amber-400 transition-colors rounded-lg hover:bg-white/8"
              >
                <User className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="ml-1 px-5 py-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-sm font-bold rounded-full transition-all shadow-md"
              >
                Login
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link to="/order" className="relative p-2 text-gray-300">
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-amber-400 text-[#1a2530] text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-extrabold px-1">
                {count}
              </span>
            )}
          </Link>
          <Link to="/profile" className="p-2 text-gray-300">
            {isLoggedIn ? (
              <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-[#1a2530] text-xs font-extrabold">
                {user.name.charAt(0).toUpperCase() || "U"}
              </div>
            ) : (
              <User className="w-5 h-5" />
            )}
          </Link>
          <button onClick={() => setOpen(!open)} className="text-white p-1.5">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#1a2530] border-t border-white/10 px-4 py-2 pb-4 space-y-0.5">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`flex items-center py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "text-amber-400 bg-amber-400/10"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-2 flex gap-2">
            {isLoggedIn ? (
              <button
                onClick={() => { logout(); setOpen(false); }}
                className="flex-1 text-center py-2.5 border border-red-400/40 text-red-400 font-bold rounded-full text-sm"
              >
                Sign Out
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 bg-amber-400 text-[#1a2530] font-bold rounded-full text-sm">
                  Login
                </Link>
                <Link to="/signup" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 border border-amber-400 text-amber-400 font-bold rounded-full text-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

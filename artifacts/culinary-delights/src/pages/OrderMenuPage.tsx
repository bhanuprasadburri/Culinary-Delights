import { useState, useRef, useEffect } from "react";
import { categories, menuItems } from "@/data/menuData";
import { useCart } from "@/store/cartStore";
import {
  Search, Trash2, ShoppingBag, Star, Leaf, Plus, Minus,
  ChevronRight, X, SlidersHorizontal
} from "lucide-react";
import { Link } from "wouter";

type Filter = "all" | "veg" | "nonveg";

export default function OrderMenuPage() {
  const [activeCategory, setActiveCategory] = useState("vegstarters");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [cartOpen, setCartOpen] = useState(false);
  const { items, addItem, removeItem, total, count, clearCart } = useCart();
  const cartRef = useRef<HTMLDivElement>(null);

  const filtered = menuItems.filter((m) => {
    const matchCat = m.category === activeCategory;
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ? true : filter === "veg" ? m.veg === true : m.veg !== true;
    return matchCat && matchSearch && matchFilter;
  });

  const cartItem = (name: string) => items.find((i) => i.name === name);

  // Close cart on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setCartOpen(false);
      }
    };
    if (cartOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [cartOpen]);

  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {/* Page header */}
      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Browse & Order</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Our Menu</h1>
            <p className="text-gray-300 text-sm mt-1">Pick your favourites and add to cart instantly</p>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold px-5 py-2.5 rounded-full transition-all shadow-lg text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            View Cart
            {count() > 0 && (
              <span className="bg-[#1a2530] text-amber-400 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center ml-1">
                {count()}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-3 lg:sticky lg:top-20">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Categories</p>
            <ul className="space-y-0.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2.5 transition-all duration-200 ${
                      activeCategory === cat.id
                        ? "bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white shadow-sm"
                        : "text-gray-600 hover:bg-amber-50 hover:text-amber-700"
                    }`}
                  >
                    <span className="text-base">{cat.icon}</span>
                    <span className="leading-snug">{cat.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Search + Filter bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search dishes in this category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white shadow-sm"
              />
            </div>
            <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
              <SlidersHorizontal className="w-4 h-4 text-gray-400 ml-2" />
              {(["all", "veg", "nonveg"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    filter === f
                      ? f === "veg"
                        ? "bg-green-500 text-white"
                        : f === "nonveg"
                        ? "bg-red-500 text-white"
                        : "bg-[#1a2530] text-white"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {f === "all" ? "All" : f === "veg" ? "🌿 Veg" : "🍗 Non-Veg"}
                </button>
              ))}
            </div>
          </div>

          {/* Category heading */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">{categories.find((c) => c.id === activeCategory)?.icon}</span>
            <h2 className="text-lg font-bold text-[#1a2530]">
              {categories.find((c) => c.id === activeCategory)?.label}
            </h2>
            <span className="ml-auto text-xs text-gray-400">{filtered.length} items</span>
          </div>

          {/* Items grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <span className="text-5xl block mb-3">🍽️</span>
              <p className="font-semibold">No items found</p>
              <p className="text-sm mt-1">Try adjusting your search or filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((item) => {
                const inCart = cartItem(item.name);
                return (
                  <div
                    key={item.name}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className="relative overflow-hidden h-44">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.veg !== undefined && (
                        <span
                          className={`absolute top-2 left-2 text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shadow ${
                            item.veg ? "bg-green-500" : "bg-red-500"
                          }`}
                        >
                          {item.veg ? <Leaf className="w-2.5 h-2.5" /> : "🍖"}
                          {item.veg ? "Veg" : "Non-Veg"}
                        </span>
                      )}
                      <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-white text-[10px] font-bold">{item.rating}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-[#1a2530] text-sm leading-tight">{item.name}</h4>
                      {item.description && (
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{item.description}</p>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <div>
                          <p className="text-lg font-extrabold text-[#1a2530]">₹{item.price}</p>
                        </div>
                        {inCart ? (
                          <div className="flex items-center gap-2 bg-[#1a2530] rounded-full px-1 py-1">
                            <button
                              onClick={() => removeItem(item.name)}
                              className="w-7 h-7 rounded-full bg-white/10 hover:bg-red-500/20 text-white flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white text-xs font-bold w-4 text-center">{inCart.qty}</span>
                            <button
                              onClick={() => addItem(item.name, item.price)}
                              className="w-7 h-7 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1a2530] flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => { addItem(item.name, item.price); setCartOpen(true); setTimeout(() => setCartOpen(false), 1500); }}
                            className="flex items-center gap-1 px-4 py-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-xs font-bold rounded-full transition-all shadow-sm hover:shadow-md"
                          >
                            <Plus className="w-3 h-3" /> Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div ref={cartRef} className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col">
            {/* Cart header */}
            <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg">Your Cart</h3>
                {count() > 0 && (
                  <span className="bg-amber-400 text-[#1a2530] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {count()}
                  </span>
                )}
              </div>
              <button onClick={() => setCartOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <ShoppingBag className="w-14 h-14 mx-auto mb-3 opacity-20" />
                  <p className="font-semibold">Your cart is empty</p>
                  <p className="text-sm mt-1">Add dishes from the menu</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#1a2530] truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">₹{item.price} × {item.qty}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#1a2530]">₹{item.price * item.qty}</span>
                      <button
                        onClick={() => removeItem(item.name)}
                        className="w-6 h-6 rounded-full bg-red-100 hover:bg-red-500 text-red-500 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-5 space-y-3 bg-white">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Subtotal</span>
                  <span className="font-bold text-[#1a2530] text-lg">₹{total()}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Delivery fee</span>
                  <span className="text-green-500 font-semibold">{total() >= 499 ? "Free" : "₹49"}</span>
                </div>
                {total() < 499 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-700">
                    Add ₹{499 - total()} more for free delivery!
                  </div>
                )}
                <div className="flex justify-between items-center font-extrabold text-[#1a2530] pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-xl">₹{total() >= 499 ? total() : total() + 49}</span>
                </div>
                <Link
                  to="/payment"
                  onClick={() => setCartOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all shadow-md text-sm"
                >
                  Proceed to Checkout <ChevronRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full py-2.5 text-xs text-gray-400 hover:text-red-500 transition-colors text-center"
                >
                  Clear cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

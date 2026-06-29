import { useState } from "react";
import { categories, menuItems } from "@/data/menuData";
import { menuImgSrc } from "@/utils/imgSrc";
import { useCart } from "@/store/cartStore";
import { useUser } from "@/store/userStore";
import {
  Search, Trash2, ShoppingBag, Star, Leaf, Plus, Minus,
  ChevronRight, Heart
} from "lucide-react";
import { Link } from "wouter";
import AuthGuard from "@/components/AuthGuard";

export default function OrderMenuPage() {
  const urlCat = new URLSearchParams(window.location.search).get("cat") ?? "vegstarters";
  const [activeCategory, setActiveCategory] = useState(urlCat);
  const [search, setSearch] = useState("");
  const [showAuthGuard, setShowAuthGuard] = useState(false);
  const { items, addItem, removeItem, total, count, clearCart } = useCart();
  const { isLoggedIn, toggleFavourite, isFavourite } = useUser();

  const filtered = menuItems.filter((m) => {
    const matchCat = m.category === activeCategory;
    const matchSearch = search
      ? m.name.toLowerCase().includes(search.toLowerCase())
      : true;
    return matchCat && matchSearch;
  });

  const cartItem = (name: string) => items.find((i) => i.name === name);

  const handleAdd = (name: string, price: number) => {
    if (!isLoggedIn) { setShowAuthGuard(true); return; }
    addItem(name, price);
  };

  const handleFav = (item: typeof menuItems[0]) => {
    if (!isLoggedIn) { setShowAuthGuard(true); return; }
    toggleFavourite({ name: item.name, price: item.price, img: item.img, category: item.category });
  };

  const deliveryFee = total() >= 499 ? 0 : 49;
  const grandTotal = total() + deliveryFee;

  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {showAuthGuard && (
        <AuthGuard
          onClose={() => setShowAuthGuard(false)}
          message="Please login or sign up to add items to your cart and place orders."
        />
      )}

      {/* Page header */}
      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Browse & Order</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Our Menu</h1>
          <p className="text-gray-300 text-sm mt-1">Pick your favourites and add to cart instantly</p>
        </div>
      </div>

      {/* Horizontal Category Bar */}
      <div className="bg-white shadow-sm border-b border-gray-100 sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearch(""); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap flex-shrink-0 transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-[#1a2530] text-white shadow-sm"
                    : "bg-gray-50 text-gray-600 hover:bg-amber-50 hover:text-amber-700 border border-gray-200"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Search bar only */}
          <div className="mb-5">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder={`Search in ${categories.find((c) => c.id === activeCategory)?.label}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Category heading */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">{categories.find((c) => c.id === activeCategory)?.icon}</span>
            <h2 className="text-lg font-bold text-[#1a2530]">
              {categories.find((c) => c.id === activeCategory)?.label}
            </h2>
            <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{filtered.length} items</span>
          </div>

          {/* Items grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <span className="text-5xl block mb-3">🍽️</span>
              <p className="font-semibold">No items found</p>
              <p className="text-sm mt-1">Try a different search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((item) => {
                const inCart = cartItem(item.name);
                const fav = isFavourite(item.name);
                return (
                  <div
                    key={item.name}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className="relative overflow-hidden h-44">
                      <img
                        src={menuImgSrc(item.img)}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                      {/* Veg / non-veg badge */}
                      {item.veg !== undefined && (
                        <span className={`absolute top-2 left-2 text-white text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shadow ${item.veg ? "bg-green-500" : "bg-red-500"}`}>
                          {item.veg ? <Leaf className="w-2.5 h-2.5" /> : "🍖"}
                          {item.veg ? "Veg" : "Non-Veg"}
                        </span>
                      )}

                      {/* Rating */}
                      <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-0.5">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-white text-[10px] font-bold">{item.rating}</span>
                      </div>

                      {/* Favourite button */}
                      <button
                        onClick={() => handleFav(item)}
                        className={`absolute bottom-2 right-2 w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all ${
                          fav ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-500"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
                      </button>
                    </div>

                    <div className="p-4">
                      <h4 className="font-bold text-[#1a2530] text-sm leading-tight">{item.name}</h4>
                      {item.description && (
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">{item.description}</p>
                      )}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                tag === "Non-Veg"
                                  ? "bg-red-100 text-red-600"
                                  : tag === "Veg"
                                  ? "bg-green-100 text-green-700"
                                  : tag === "Beverage"
                                  ? "bg-blue-100 text-blue-600"
                                  : tag === "Dessert"
                                  ? "bg-pink-100 text-pink-600"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-lg font-extrabold text-[#1a2530]">₹{item.price}</p>
                        {inCart ? (
                          <div className="flex items-center gap-2 bg-[#1a2530] rounded-full px-1 py-1">
                            <button
                              onClick={() => removeItem(item.name)}
                              className="w-7 h-7 rounded-full bg-white/10 hover:bg-red-500/30 text-white flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white text-xs font-bold w-4 text-center">{inCart.qty}</span>
                            <button
                              onClick={() => handleAdd(item.name, item.price)}
                              className="w-7 h-7 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1a2530] flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAdd(item.name, item.price)}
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

        {/* Cart panel — always visible on right */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-36 overflow-hidden">
            {/* Cart header */}
            <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] p-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h3 className="text-white font-bold">Your Cart</h3>
              {count() > 0 && (
                <span className="ml-auto bg-amber-400 text-[#1a2530] text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center">
                  {count()}
                </span>
              )}
            </div>

            {/* Items list */}
            <div className="max-h-80 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-2 opacity-20" />
                  <p className="text-sm font-semibold">Cart is empty</p>
                  <p className="text-xs mt-1">Add dishes to get started</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.name} className="flex items-start gap-2.5 p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-xs text-[#1a2530] leading-snug">{item.name}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">₹{item.price} × {item.qty}</p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="font-bold text-xs text-[#1a2530]">₹{item.price * item.qty}</span>
                      <button
                        onClick={() => removeItem(item.name)}
                        className="w-5 h-5 rounded-full bg-red-100 hover:bg-red-500 text-red-400 hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-4 space-y-3">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Subtotal</span><span className="font-semibold text-[#1a2530]">₹{total()}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-green-600 font-semibold" : "font-semibold text-[#1a2530]"}>
                    {deliveryFee === 0 ? "Free 🎉" : `₹${deliveryFee}`}
                  </span>
                </div>
                {total() < 499 && (
                  <div className="bg-amber-50 border border-amber-100 rounded-lg px-3 py-1.5 text-[11px] text-amber-700">
                    Add ₹{499 - total()} more for free delivery!
                  </div>
                )}
                <div className="flex justify-between font-extrabold text-[#1a2530] pt-2 border-t border-gray-100 text-sm">
                  <span>Total</span>
                  <span className="text-amber-500">₹{grandTotal}</span>
                </div>
                <Link
                  to="/payment"
                  className="flex items-center justify-center gap-1.5 w-full py-3 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all shadow-md text-sm"
                >
                  Checkout <ChevronRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-xs text-gray-400 hover:text-red-500 transition-colors"
                >
                  Clear cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile floating cart (small screens) */}
      {count() > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-30 lg:hidden">
          <Link
            to="/payment"
            className="flex items-center justify-between bg-[#1a2530] text-white px-5 py-3.5 rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold">{count()} items</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-amber-400">₹{grandTotal}</span>
              <span className="text-xs bg-amber-400 text-[#1a2530] font-bold px-3 py-1 rounded-full">Checkout →</span>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { categories, menuItems } from "@/data/menuData";
import { useCart } from "@/store/cartStore";
import { Minus, Plus, Trash2, ShoppingBag, Star, Leaf } from "lucide-react";
import { Link } from "wouter";

export default function OrderPage() {
  const [active, setActive] = useState("vegstarters");
  const [search, setSearch] = useState("");
  const { items, addItem, removeItem, total, count } = useCart();

  const filtered = menuItems.filter(
    (m) =>
      m.category === active &&
      m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fdf8f2]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-1">Order Online</p>
          <h1 className="text-4xl font-extrabold text-[#1f2b33]">Select Your Items</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Menu */}
          <div className="flex-1">
            {/* Search */}
            <input
              type="search"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full mb-4 px-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
            />

            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors border ${
                    active === cat.id
                      ? "bg-[#1f2b33] text-white border-transparent"
                      : "bg-white text-gray-600 border-border hover:border-amber-400"
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.length === 0 ? (
                <p className="col-span-2 text-muted-foreground text-sm text-center py-10">No items found.</p>
              ) : (
                filtered.map((item) => {
                  const inCart = items.find((i) => i.name === item.name);
                  return (
                    <div
                      key={item.name}
                      className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden flex group hover:shadow-md transition-shadow"
                    >
                      <div className="relative w-28 flex-shrink-0">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {item.veg && (
                          <span className="absolute top-1 left-1 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                            <Leaf className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <div className="p-3 flex-1 flex flex-col">
                        <h4 className="font-bold text-sm text-[#1f2b33]">{item.name}</h4>
                        {item.description && (
                          <p className="text-xs text-muted-foreground leading-snug mt-0.5 line-clamp-1">{item.description}</p>
                        )}
                        <div className="flex items-center gap-1 text-xs text-amber-400 mt-1">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span className="text-muted-foreground">{item.rating}</span>
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-2">
                          <span className="font-extrabold text-[#1f2b33]">₹{item.price}</span>
                          {inCart ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => removeItem(item.name)}
                                className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold text-[#2b7a78] w-4 text-center">{inCart.qty}</span>
                              <button
                                onClick={() => addItem(item.name, item.price)}
                                className="w-6 h-6 rounded-full bg-[#2b7a78] text-white flex items-center justify-center hover:bg-[#205f5d] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => addItem(item.name, item.price)}
                              className="px-3 py-1 bg-[#2b7a78] hover:bg-[#205f5d] text-white text-xs font-semibold rounded-full transition-colors"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: Cart */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-border shadow-sm p-5 sticky top-20">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-[#1f2b33]">Your Cart ({count()})</h3>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Your cart is empty</p>
                  <p className="text-xs mt-1">Add items to get started!</p>
                </div>
              ) : (
                <>
                  <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <li key={item.name} className="flex items-center justify-between text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[#1f2b33] truncate">{item.name}</p>
                          <p className="text-xs text-muted-foreground">₹{item.price} × {item.qty}</p>
                        </div>
                        <div className="flex items-center gap-2 ml-3">
                          <span className="font-semibold text-[#1f2b33]">₹{item.price * item.qty}</span>
                          <button
                            onClick={() => removeItem(item.name)}
                            className="text-red-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex justify-between font-bold text-[#1f2b33] text-base">
                      <span>Total</span>
                      <span>₹{total()}</span>
                    </div>
                    <Link
                      to="/payment"
                      className="block mt-4 w-full py-3 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold text-center rounded-full transition-colors text-sm shadow-sm"
                    >
                      Proceed to Pay 🎉
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

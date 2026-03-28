import { useState } from "react";
import { categories, menuItems } from "@/data/menuData";
import { Star, Leaf } from "lucide-react";
import { useCart } from "@/store/cartStore";
import { Link } from "wouter";

export default function MenuPage() {
  const [active, setActive] = useState("vegstarters");
  const addItem = useCart((s) => s.addItem);

  const filtered = menuItems.filter((m) => m.category === active);

  return (
    <div className="min-h-screen bg-[#fdf8f2]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-1">Explore Our</p>
          <h1 className="text-4xl font-extrabold text-[#1f2b33]">Food Menu</h1>
          <p className="text-muted-foreground mt-2">Browse by category and discover dishes crafted with love.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-52 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-border p-3 sticky top-20">
              <h3 className="font-bold text-[#1f2b33] mb-3 px-2">Categories</h3>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setActive(cat.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 transition-colors ${
                        active === cat.id
                          ? "bg-[#1f2b33] text-white"
                          : "hover:bg-amber-50 text-gray-600"
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Menu Grid */}
          <section className="flex-1">
            <h2 className="text-lg font-bold text-[#1f2b33] mb-4">
              {categories.find((c) => c.id === active)?.icon}{" "}
              {categories.find((c) => c.id === active)?.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.name}
                  className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow group"
                >
                  <div className="relative overflow-hidden h-40">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {item.veg && (
                      <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Leaf className="w-3 h-3" /> Veg
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-[#1f2b33] text-sm mb-1">{item.name}</h4>
                    {item.description && (
                      <p className="text-xs text-muted-foreground mb-2 leading-snug">{item.description}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div>
                        <p className="font-extrabold text-[#1f2b33]">₹{item.price}</p>
                        <div className="flex items-center gap-1 text-amber-400 text-xs mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span className="text-muted-foreground">{item.rating}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => addItem(item.name, item.price)}
                        className="px-4 py-1.5 bg-[#2b7a78] hover:bg-[#205f5d] text-white text-xs font-semibold rounded-full transition-colors"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                to="/order"
                className="inline-block px-8 py-3 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full transition-colors shadow-md"
              >
                Go to Order Page 🛒
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

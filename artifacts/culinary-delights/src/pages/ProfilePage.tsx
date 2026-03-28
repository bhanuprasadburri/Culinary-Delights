import { useState } from "react";
import { Link } from "wouter";
import {
  User, Mail, Phone, MapPin, Edit3, Save, X, ShoppingBag,
  CalendarDays, Heart, LogOut, Camera, Shield, Bell, CreditCard,
  Package, UtensilsCrossed
} from "lucide-react";
import { useUser } from "@/store/userStore";

type Tab = "overview" | "orders" | "reservations" | "favourites" | "settings";

export default function ProfilePage() {
  const { isLoggedIn, user, updateProfile, logout, orders, reservations, favourites, toggleFavourite } = useUser();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [notif, setNotif] = useState(true);

  const openEdit = () => {
    setEditForm({ ...user });
    setEditing(true);
  };

  const saveProfile = () => {
    updateProfile({ ...editForm });
    setEditing(false);
  };

  const displayName = isLoggedIn ? user.name || "User" : "Guest";
  const displayEmail = isLoggedIn ? user.email : "";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <User className="w-4 h-4" /> },
    { id: "orders", label: "My Orders", icon: <ShoppingBag className="w-4 h-4" /> },
    { id: "reservations", label: "Reservations", icon: <CalendarDays className="w-4 h-4" /> },
    { id: "favourites", label: "Favourites", icon: <Heart className="w-4 h-4" /> },
    { id: "settings", label: "Settings", icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {/* Profile header */}
      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 rounded-full border-4 border-amber-400 overflow-hidden bg-amber-100 flex items-center justify-center shadow-xl">
              <span className="text-4xl font-extrabold text-amber-500">{avatarLetter}</span>
            </div>
            {isLoggedIn && (
              <button onClick={openEdit} className="absolute bottom-0 right-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center border-2 border-[#1a2530] hover:bg-amber-300 transition-colors">
                <Camera className="w-3.5 h-3.5 text-[#1a2530]" />
              </button>
            )}
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-extrabold">{displayName}</h1>
            {displayEmail && <p className="text-gray-400 text-sm mt-0.5">{displayEmail}</p>}
            {!isLoggedIn && (
              <p className="text-gray-400 text-sm mt-0.5">You're browsing as a guest</p>
            )}
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {isLoggedIn ? (
                <span className="bg-amber-400/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-400/30">
                  ⭐ Member
                </span>
              ) : (
                <Link to="/login" className="bg-amber-400 text-[#1a2530] text-xs font-bold px-4 py-1.5 rounded-full hover:bg-amber-300 transition-colors">
                  Login / Sign Up
                </Link>
              )}
            </div>
          </div>

          {isLoggedIn && (
            <div className="sm:ml-auto">
              <button
                onClick={openEdit}
                className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-full transition-colors border border-white/20"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto border-t border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id ? "border-amber-400 text-amber-400" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {t.icon} {t.label}
              {t.id === "orders" && orders.length > 0 && (
                <span className="bg-amber-400 text-[#1a2530] text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">{orders.length}</span>
              )}
              {t.id === "reservations" && reservations.length > 0 && (
                <span className="bg-amber-400 text-[#1a2530] text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">{reservations.length}</span>
              )}
              {t.id === "favourites" && favourites.length > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">{favourites.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-extrabold text-[#1a2530] mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-amber-500" /> Personal Information
              </h2>
              {!isLoggedIn ? (
                <div className="text-center py-8 text-gray-400">
                  <UtensilsCrossed className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p className="font-semibold text-sm">Not logged in</p>
                  <p className="text-xs mt-1 mb-4">Login to view your profile details</p>
                  <Link to="/login" className="text-xs bg-amber-400 text-[#1a2530] font-bold px-5 py-2 rounded-full">Login</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {[
                    { icon: <User className="w-4 h-4 text-gray-400" />, label: "Name", val: user.name || "—" },
                    { icon: <Mail className="w-4 h-4 text-gray-400" />, label: "Email", val: user.email || "—" },
                    { icon: <Phone className="w-4 h-4 text-gray-400" />, label: "Phone", val: user.phone || "—" },
                    { icon: <MapPin className="w-4 h-4 text-gray-400" />, label: "Address", val: user.address || "—" },
                  ].map((f) => (
                    <div key={f.label} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="mt-0.5">{f.icon}</div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium">{f.label}</p>
                        <p className="text-sm text-[#1a2530] font-semibold mt-0.5">{f.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick stats */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <ShoppingBag className="w-5 h-5 text-blue-500" />, num: orders.length, label: "Total Orders", bg: "bg-blue-50" },
                  { icon: <CalendarDays className="w-5 h-5 text-purple-500" />, num: reservations.length, label: "Reservations", bg: "bg-purple-50" },
                  { icon: <Heart className="w-5 h-5 text-red-500" />, num: favourites.length, label: "Favourites", bg: "bg-red-50" },
                  {
                    icon: <CreditCard className="w-5 h-5 text-green-500" />,
                    num: orders.length > 0 ? `₹${orders.reduce((s, o) => s + o.total, 0)}` : "₹0",
                    label: "Total Spent",
                    bg: "bg-green-50"
                  },
                ].map((s) => (
                  <div key={s.label} className={`${s.bg} rounded-2xl p-5 border border-gray-100`}>
                    {s.icon}
                    <p className="text-2xl font-extrabold text-[#1a2530] mt-2">{s.num}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {orders.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <h3 className="font-bold text-[#1a2530] mb-3 text-sm">Latest Order</h3>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-sm text-[#1a2530]">{orders[0].id}</p>
                      <p className="text-xs text-gray-400 mt-0.5 max-w-[160px] truncate">{orders[0].items.map((i) => i.name).join(", ")}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{orders[0].date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-amber-500">₹{orders[0].total}</p>
                      <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-semibold">{orders[0].status}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center text-gray-400">
                  <Package className="w-10 h-10 mx-auto mb-2 opacity-20" />
                  <p className="text-sm font-semibold">No orders yet</p>
                  <Link to="/order" className="text-xs text-amber-500 hover:underline mt-1 block">Start ordering →</Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <h2 className="font-extrabold text-[#1a2530] text-xl">Order History</h2>
            {orders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <ShoppingBag className="w-16 h-16 mx-auto mb-3 opacity-20" />
                <p className="font-bold text-lg text-gray-500">No orders placed yet</p>
                <p className="text-sm mt-1 mb-5">Place your first order and it'll show up here!</p>
                <Link to="/order" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-[#1a2530] font-bold rounded-full hover:bg-amber-300 transition-colors">
                  Browse Menu →
                </Link>
              </div>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-[#1a2530]">{o.id}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{o.date} • {o.payMethod}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${o.status === "Delivered" ? "bg-green-100 text-green-600" : "bg-amber-100 text-amber-600"}`}>
                        {o.status}
                      </span>
                      <p className="font-extrabold text-[#1a2530] mt-1">₹{o.total}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {o.items.map((item) => (
                      <span key={item.name} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{item.name} ×{item.qty}</span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Link to="/order" className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-xs font-bold rounded-xl text-center transition-colors">Reorder</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Reservations */}
        {activeTab === "reservations" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-[#1a2530] text-xl">My Reservations</h2>
              <Link to="/reservation" className="text-xs bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold px-4 py-2 rounded-full transition-colors">
                + New Booking
              </Link>
            </div>
            {reservations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <CalendarDays className="w-16 h-16 mx-auto mb-3 opacity-20" />
                <p className="font-bold text-lg text-gray-500">No reservations yet</p>
                <p className="text-sm mt-1 mb-5">Book a table and your reservation will appear here.</p>
                <Link to="/reservation" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-[#1a2530] font-bold rounded-full hover:bg-amber-300 transition-colors">
                  Book a Table →
                </Link>
              </div>
            ) : (
              reservations.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <CalendarDays className="w-6 h-6 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-[#1a2530]">{r.id}</p>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${r.status === "Upcoming" ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"}`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{r.date} • {r.time} • {r.adults} adult{r.adults > 1 ? "s" : ""}{r.children > 0 ? ` & ${r.children} children` : ""}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{r.tableLabel} • {r.payMethod} • ₹{r.total}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Favourites */}
        {activeTab === "favourites" && (
          <div>
            <h2 className="font-extrabold text-[#1a2530] text-xl mb-5">My Favourites</h2>
            {favourites.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center text-gray-400">
                <Heart className="w-16 h-16 mx-auto mb-3 opacity-20" />
                <p className="font-bold text-lg text-gray-500">No favourites yet</p>
                <p className="text-sm mt-1 mb-5">Tap the ♡ heart on any dish to save it here.</p>
                <Link to="/order" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 text-[#1a2530] font-bold rounded-full hover:bg-amber-300 transition-colors">
                  Explore Menu →
                </Link>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {favourites.map((f) => (
                  <div key={f.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={f.img} alt={f.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"; }}
                      />
                      <button
                        onClick={() => toggleFavourite(f)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                      </button>
                    </div>
                    <div className="p-3">
                      <p className="font-bold text-sm text-[#1a2530]">{f.name}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="font-extrabold text-[#1a2530]">₹{f.price}</p>
                        <Link to="/order" className="text-xs bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold px-3 py-1.5 rounded-full transition-colors">
                          Order
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="space-y-5 max-w-lg">
            <h2 className="font-extrabold text-[#1a2530] text-xl">Account Settings</h2>
            {[
              { icon: <Bell className="w-5 h-5 text-amber-500" />, title: "Notifications", desc: "Order updates, offers & promotions", toggle: true },
              { icon: <Shield className="w-5 h-5 text-blue-500" />, title: "Privacy & Security", desc: "Manage password and security settings" },
              { icon: <CreditCard className="w-5 h-5 text-green-500" />, title: "Saved Payment Methods", desc: "Manage your cards and UPI IDs" },
              { icon: <MapPin className="w-5 h-5 text-red-500" />, title: "Saved Addresses", desc: "Manage delivery addresses" },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">{s.icon}</div>
                  <div>
                    <p className="font-semibold text-[#1a2530] text-sm">{s.title}</p>
                    <p className="text-xs text-gray-400">{s.desc}</p>
                  </div>
                </div>
                {s.toggle ? (
                  <button
                    onClick={() => setNotif(!notif)}
                    className={`w-11 h-6 rounded-full relative transition-colors ${notif ? "bg-amber-400" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notif ? "right-1" : "left-1"}`} />
                  </button>
                ) : (
                  <span className="text-gray-300 text-lg">›</span>
                )}
              </div>
            ))}

            {isLoggedIn && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-red-500" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-red-700 text-sm">Sign Out</p>
                  <p className="text-xs text-red-400">You'll need to login again</p>
                </div>
                <button
                  onClick={logout}
                  className="text-xs text-red-600 font-bold border border-red-300 px-4 py-2 rounded-xl hover:bg-red-100 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-extrabold text-[#1a2530] text-lg">Edit Profile</h3>
              <button onClick={() => setEditing(false)} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { id: "name", label: "Full Name", type: "text" },
                { id: "email", label: "Email", type: "email" },
                { id: "phone", label: "Phone", type: "tel" },
                { id: "address", label: "Address", type: "text" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                  <input
                    type={f.type}
                    value={editForm[f.id as keyof typeof editForm]}
                    onChange={(e) => setEditForm({ ...editForm, [f.id]: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setEditing(false)} className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-colors text-sm">
                Cancel
              </button>
              <button onClick={saveProfile} className="flex-1 flex items-center justify-center gap-2 py-3 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all text-sm">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

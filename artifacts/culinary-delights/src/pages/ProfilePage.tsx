import { useState } from "react";
import { Link } from "wouter";
import {
  User, Mail, Phone, MapPin, Edit3, Save, X, ShoppingBag,
  CalendarDays, Heart, LogOut, Camera, Shield, Bell, CreditCard
} from "lucide-react";

const orderHistory = [
  { id: "#CD1042", date: "25 Mar 2026", items: ["Chicken Biryani", "Paneer Tikka", "Gulab Jamun"], total: 570, status: "Delivered" },
  { id: "#CD1038", date: "20 Mar 2026", items: ["Mutton Biryani", "Cheese Balls", "Cappuccino"], total: 660, status: "Delivered" },
  { id: "#CD1031", date: "14 Mar 2026", items: ["Veg Biryani", "Gobi Manchurian", "Lemonade"], total: 500, status: "Delivered" },
];

const reservationHistory = [
  { id: "#TB501", date: "28 Mar 2026", time: "8:00 PM", guests: "4 adults", table: "Rooftop Table", status: "Upcoming" },
  { id: "#TB498", date: "10 Mar 2026", time: "7:30 PM", guests: "2 adults", table: "Window Seat", status: "Completed" },
];

const favourites = [
  { name: "Mutton Biryani", price: 360, img: "https://www.fremontbiryani.com/images/R0NMv9NSMKqyb1R9t9H0pMb61e6wvxh1Ca9U7IJu.jpg" },
  { name: "Chicken Tikka", price: 280, img: "https://5.imimg.com/data5/AH/VS/GLADMIN-59821295/chicken-tikka.png" },
  { name: "Cheesecake", price: 180, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400" },
  { name: "Masala Tea", price: 80, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400" },
];

type Tab = "overview" | "orders" | "reservations" | "favourites" | "settings";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Bhanu Prakash",
    email: "bhanu@example.com",
    phone: "9876543210",
    address: "123 MG Road, Hyderabad, Telangana - 500001",
  });
  const [editForm, setEditForm] = useState({ ...profile });

  const saveProfile = () => {
    setProfile({ ...editForm });
    setEditing(false);
  };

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
              <span className="text-4xl font-extrabold text-amber-500">
                {profile.name.charAt(0)}
              </span>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center border-2 border-[#1a2530] hover:bg-amber-300 transition-colors">
              <Camera className="w-3.5 h-3.5 text-[#1a2530]" />
            </button>
          </div>
          {/* Info */}
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-extrabold">{profile.name}</h1>
            <p className="text-gray-400 text-sm mt-1">{profile.email}</p>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="bg-amber-400/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-400/30">
                ⭐ Gold Member
              </span>
              <span className="text-xs text-gray-400">Member since Jan 2024</span>
            </div>
          </div>
          <div className="sm:ml-auto flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-full transition-colors border border-white/20"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit Profile
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto pb-0 border-t border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id
                  ? "border-amber-400 text-amber-400"
                  : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal info card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="font-extrabold text-[#1a2530] mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-amber-500" /> Personal Information
              </h2>
              <div className="space-y-3">
                {[
                  { icon: <User className="w-4 h-4 text-gray-400" />, label: "Name", val: profile.name },
                  { icon: <Mail className="w-4 h-4 text-gray-400" />, label: "Email", val: profile.email },
                  { icon: <Phone className="w-4 h-4 text-gray-400" />, label: "Phone", val: profile.phone },
                  { icon: <MapPin className="w-4 h-4 text-gray-400" />, label: "Address", val: profile.address },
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
            </div>

            {/* Quick stats */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <ShoppingBag className="w-5 h-5 text-blue-500" />, num: orderHistory.length, label: "Total Orders", bg: "bg-blue-50" },
                  { icon: <CalendarDays className="w-5 h-5 text-purple-500" />, num: reservationHistory.length, label: "Reservations", bg: "bg-purple-50" },
                  { icon: <Heart className="w-5 h-5 text-red-500" />, num: favourites.length, label: "Favourites", bg: "bg-red-50" },
                  { icon: <CreditCard className="w-5 h-5 text-green-500" />, num: "₹1,730", label: "Total Spent", bg: "bg-green-50" },
                ].map((s) => (
                  <div key={s.label} className={`${s.bg} rounded-2xl p-5 border border-gray-100`}>
                    {s.icon}
                    <p className="text-2xl font-extrabold text-[#1a2530] mt-2">{s.num}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent order */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-bold text-[#1a2530] mb-3 text-sm">Latest Order</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-[#1a2530]">{orderHistory[0].id}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{orderHistory[0].items.join(", ")}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-amber-500">₹{orderHistory[0].total}</p>
                    <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-semibold">{orderHistory[0].status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <h2 className="font-extrabold text-[#1a2530] text-xl">Order History</h2>
            {orderHistory.map((o) => (
              <div key={o.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-[#1a2530]">{o.id}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{o.date}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${o.status === "Delivered" ? "bg-green-100 text-green-600" : "bg-amber-100 text-amber-600"}`}>
                      {o.status}
                    </span>
                    <p className="font-extrabold text-[#1a2530] mt-1">₹{o.total}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {o.items.map((item) => (
                    <span key={item} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{item}</span>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 py-2 border border-gray-200 text-gray-500 text-xs font-semibold rounded-xl hover:border-amber-300 transition-colors">View Invoice</button>
                  <Link to="/order" className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-xs font-bold rounded-xl text-center transition-colors">Reorder</Link>
                </div>
              </div>
            ))}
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
            {reservationHistory.map((r) => (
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
                  <p className="text-sm text-gray-500 mt-1">{r.date} • {r.time} • {r.guests}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{r.table}</p>
                </div>
                {r.status === "Upcoming" && (
                  <button className="text-xs text-red-500 hover:text-red-700 font-semibold border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors">
                    Cancel
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Favourites */}
        {activeTab === "favourites" && (
          <div>
            <h2 className="font-extrabold text-[#1a2530] text-xl mb-5">My Favourites</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {favourites.map((f) => (
                <div key={f.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
                  <div className="relative h-36 overflow-hidden">
                    <img src={f.img} alt={f.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <button className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center">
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
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="space-y-5 max-w-lg">
            <h2 className="font-extrabold text-[#1a2530] text-xl">Account Settings</h2>
            {[
              { icon: <Bell className="w-5 h-5 text-amber-500" />, title: "Notifications", desc: "Order updates, offers & promotions", action: "toggle" },
              { icon: <Shield className="w-5 h-5 text-blue-500" />, title: "Privacy & Security", desc: "Manage password and security settings", action: "arrow" },
              { icon: <CreditCard className="w-5 h-5 text-green-500" />, title: "Saved Payment Methods", desc: "Manage your cards and UPI IDs", action: "arrow" },
              { icon: <MapPin className="w-5 h-5 text-red-500" />, title: "Saved Addresses", desc: "Manage delivery addresses", action: "arrow" },
            ].map((s) => (
              <div key={s.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">{s.icon}</div>
                  <div>
                    <p className="font-semibold text-[#1a2530] text-sm">{s.title}</p>
                    <p className="text-xs text-gray-400">{s.desc}</p>
                  </div>
                </div>
                {s.action === "toggle" ? (
                  <div className="w-11 h-6 bg-amber-400 rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
                  </div>
                ) : (
                  <span className="text-gray-300">›</span>
                )}
              </div>
            ))}

            <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-500" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-red-700 text-sm">Sign Out</p>
                <p className="text-xs text-red-400">You'll need to login again</p>
              </div>
              <Link to="/login" className="text-xs text-red-600 font-bold border border-red-300 px-4 py-2 rounded-xl hover:bg-red-100 transition-colors">
                Sign Out
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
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

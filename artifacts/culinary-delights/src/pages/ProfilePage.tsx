import { useState } from "react";
import { Link } from "wouter";
import { menuImgSrc } from "@/utils/imgSrc";
import {
  User, Mail, Phone, MapPin, Edit3, Save, X, ShoppingBag,
  CalendarDays, Heart, LogOut, Camera, Shield, Bell, CreditCard,
  Package, UtensilsCrossed, Lock, Eye, EyeOff,
  ChevronRight, ArrowLeft, CheckCircle2, Smartphone, Activity,
  AlertTriangle, Trash2, Info, Key,
} from "lucide-react";
import { useUser } from "@/store/userStore";

type Tab = "overview" | "orders" | "reservations" | "favourites" | "settings";
type SettingPanel = "none" | "privacy" | "payments" | "addresses";

export default function ProfilePage() {
  const {
    isLoggedIn, user, updateProfile, logout,
    orders, reservations, favourites,
    toggleFavourite, clearOrders, clearReservations,
  } = useUser();

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [notif, setNotif] = useState(true);
  const [settingPanel, setSettingPanel] = useState<SettingPanel>("none");

  // Privacy panel state
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [privacyForm, setPrivacyForm] = useState({ oldPw: "", newPw: "", confirmPw: "", email: user.email || "", phone: user.phone || "" });
  const [privacySaved, setPrivacySaved] = useState<string | null>(null);
  const [twoFA, setTwoFA] = useState(false);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [rememberDevices, setRememberDevices] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [dataSharing, setDataSharing] = useState(false);
  const [biometricAuth, setBiometricAuth] = useState(false);
  const [orderNotif, setOrderNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showLogoutAllConfirm, setShowLogoutAllConfirm] = useState(false);

  const openEdit = () => {
    setEditForm({ ...user });
    setEditing(true);
  };

  const saveProfile = () => {
    updateProfile({ ...editForm });
    setEditing(false);
  };

  const handlePrivacySave = () => {
    if (privacyForm.newPw !== privacyForm.confirmPw) {
      alert("New passwords do not match.");
      return;
    }
    setPrivacySaved("Password updated successfully!");
    setPrivacyForm((f) => ({ ...f, oldPw: "", newPw: "", confirmPw: "" }));
    setTimeout(() => setPrivacySaved(null), 3000);
  };

  const handleEmailSave = () => {
    updateProfile({ ...user, email: privacyForm.email });
    setPrivacySaved("Email updated successfully!");
    setTimeout(() => setPrivacySaved(null), 3000);
  };

  const handlePhoneSave = () => {
    updateProfile({ ...user, phone: privacyForm.phone });
    setPrivacySaved("Mobile number updated successfully!");
    setTimeout(() => setPrivacySaved(null), 3000);
  };

  const handleClearOrders = () => {
    if (confirm("Clear all order history? This cannot be undone.")) clearOrders();
  };
  const handleClearReservations = () => {
    if (confirm("Clear all reservation history? This cannot be undone.")) clearReservations();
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

  const statusStyle = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-100 text-green-700";
      case "Preparing": return "bg-amber-100 text-amber-700";
      case "Out for Delivery": return "bg-blue-100 text-blue-700";
      case "Cancelled": return "bg-red-100 text-red-600";
      case "Confirmed": return "bg-green-100 text-green-700";
      case "Upcoming": return "bg-blue-100 text-blue-600";
      case "Pending": return "bg-yellow-100 text-yellow-700";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {/* Profile header */}
      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center gap-6">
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
            {!isLoggedIn && <p className="text-gray-400 text-sm mt-0.5">You're browsing as a guest</p>}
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
              onClick={() => { setActiveTab(t.id); setSettingPanel("none"); }}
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

        {/* ── Overview ── */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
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
                    { icon: <MapPin className="w-4 h-4 text-gray-400" />, label: "Address", val: user.address || "Narasaraopeta, Andhra Pradesh, India" },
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
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${statusStyle(orders[0].status)}`}>{orders[0].status}</span>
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

        {/* ── Orders ── */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-[#1a2530] text-xl">Order History</h2>
              {orders.length > 0 && (
                <button
                  onClick={handleClearOrders}
                  className="flex items-center gap-1.5 text-xs text-red-500 border border-red-200 bg-red-50 hover:bg-red-100 font-semibold px-3 py-2 rounded-xl transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear History
                </button>
              )}
            </div>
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
              [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((o) => (
                <div key={o.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-[#1a2530] text-sm">{o.id}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{o.date}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{o.payMethod}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${statusStyle(o.status)}`}>
                        {o.status}
                      </span>
                      <p className="font-extrabold text-[#1a2530] mt-1">₹{o.total}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {o.items.map((item) => (
                      <span key={item.name} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{item.name} ×{item.qty}</span>
                    ))}
                  </div>
                  {o.deliveryAddress && (
                    <div className="flex items-start gap-1.5 text-xs text-gray-400 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span>{o.deliveryAddress}</span>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Link to="/order" className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-xs font-bold rounded-xl text-center transition-colors">Reorder</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Reservations ── */}
        {activeTab === "reservations" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-[#1a2530] text-xl">My Reservations</h2>
              <div className="flex items-center gap-2">
                {reservations.length > 0 && (
                  <button
                    onClick={handleClearReservations}
                    className="flex items-center gap-1.5 text-xs text-red-500 border border-red-200 bg-red-50 hover:bg-red-100 font-semibold px-3 py-2 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All
                  </button>
                )}
                <Link to="/reservation" className="text-xs bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold px-4 py-2 rounded-full transition-colors">
                  + New Booking
                </Link>
              </div>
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
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-[#1a2530] text-sm">Culinary Delights</p>
                      <span className="text-xs text-gray-400">·</span>
                      <p className="text-xs text-gray-400">{r.id}</p>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${statusStyle(r.status)}`}>
                        {r.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5">
                      <p className="text-sm text-gray-600 flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5 text-gray-400" />{r.date}</p>
                      <p className="text-sm text-gray-600">{r.time}</p>
                      <p className="text-sm text-gray-600 flex items-center gap-1"><User className="w-3.5 h-3.5 text-gray-400" />{r.adults} guest{r.adults !== 1 ? "s" : ""}{r.children > 0 ? ` + ${r.children} child` : ""}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{r.tableLabel} · {r.payMethod} · ₹{r.total}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Favourites ── */}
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
                        src={menuImgSrc(f.img)} alt={f.name}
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

        {/* ── Settings ── */}
        {activeTab === "settings" && settingPanel === "none" && (
          <div className="space-y-5 max-w-lg">
            <h2 className="font-extrabold text-[#1a2530] text-xl">Account Settings</h2>
            {[
              {
                icon: <Bell className="w-5 h-5 text-amber-500" />,
                title: "Notifications",
                desc: "Order updates, offers & promotions",
                toggle: true,
                panel: "none" as SettingPanel,
              },
              {
                icon: <Shield className="w-5 h-5 text-blue-500" />,
                title: "Privacy & Security",
                desc: "Password, email, 2FA & account security",
                panel: "privacy" as SettingPanel,
              },
              {
                icon: <CreditCard className="w-5 h-5 text-green-500" />,
                title: "Saved Payment Methods",
                desc: "Manage your cards and UPI IDs",
                panel: "payments" as SettingPanel,
              },
              {
                icon: <MapPin className="w-5 h-5 text-red-500" />,
                title: "Saved Addresses",
                desc: "View your delivery address",
                panel: "addresses" as SettingPanel,
              },
            ].map((s) => (
              <div
                key={s.title}
                className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between ${s.panel !== "none" ? "cursor-pointer hover:border-amber-200 hover:shadow-md transition-all" : ""}`}
                onClick={() => s.panel !== "none" && setSettingPanel(s.panel)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">{s.icon}</div>
                  <div>
                    <p className="font-semibold text-[#1a2530] text-sm">{s.title}</p>
                    <p className="text-xs text-gray-400">{s.desc}</p>
                  </div>
                </div>
                {s.toggle ? (
                  <button
                    onClick={(e) => { e.stopPropagation(); setNotif(!notif); }}
                    className={`w-11 h-6 rounded-full relative transition-colors ${notif ? "bg-amber-400" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notif ? "right-1" : "left-1"}`} />
                  </button>
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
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

        {/* ── Privacy & Security Panel ── */}
        {activeTab === "settings" && settingPanel === "privacy" && (
          <div className="max-w-2xl space-y-5">
            <button
              onClick={() => setSettingPanel("none")}
              className="flex items-center gap-2 text-sm font-semibold text-[#1a2530] hover:text-amber-600 transition-colors mb-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Settings
            </button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="font-extrabold text-[#1a2530] text-xl">Privacy & Security</h2>
                <p className="text-xs text-gray-400">Manage your account security and privacy preferences</p>
              </div>
            </div>

            {privacySaved && (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" /> {privacySaved}
              </div>
            )}

            {/* Change Password */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h3 className="font-bold text-[#1a2530] flex items-center gap-2 text-sm"><Lock className="w-4 h-4 text-blue-500" /> Change Password</h3>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Password</label>
                <div className="relative">
                  <input type={showOldPw ? "text" : "password"} value={privacyForm.oldPw}
                    onChange={(e) => setPrivacyForm({ ...privacyForm, oldPw: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
                  <button type="button" onClick={() => setShowOldPw(!showOldPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showOldPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Password</label>
                <div className="relative">
                  <input type={showNewPw ? "text" : "password"} value={privacyForm.newPw}
                    onChange={(e) => setPrivacyForm({ ...privacyForm, newPw: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
                  <button type="button" onClick={() => setShowNewPw(!showNewPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm New Password</label>
                <div className="relative">
                  <input type={showConfirmPw ? "text" : "password"} value={privacyForm.confirmPw}
                    onChange={(e) => setPrivacyForm({ ...privacyForm, confirmPw: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
                  <button type="button" onClick={() => setShowConfirmPw(!showConfirmPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showConfirmPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button onClick={handlePrivacySave} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-sm">
                Update Password
              </button>
            </div>

            {/* Update Email */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h3 className="font-bold text-[#1a2530] flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-blue-500" /> Update Email</h3>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Email Address</label>
                <input type="email" value={privacyForm.email}
                  onChange={(e) => setPrivacyForm({ ...privacyForm, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <button onClick={handleEmailSave} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-sm">
                Update Email
              </button>
            </div>

            {/* Update Mobile */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
              <h3 className="font-bold text-[#1a2530] flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-blue-500" /> Update Mobile Number</h3>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                <input type="tel" value={privacyForm.phone}
                  onChange={(e) => setPrivacyForm({ ...privacyForm, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <button onClick={handlePhoneSave} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-sm">
                Update Mobile
              </button>
            </div>

            {/* Two-Factor Authentication */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-[#1a2530] flex items-center gap-2 text-sm"><Key className="w-4 h-4 text-blue-500" /> Two-Factor Authentication</h3>
                <button
                  onClick={() => setTwoFA(!twoFA)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${twoFA ? "bg-blue-500" : "bg-gray-200"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${twoFA ? "right-1" : "left-1"}`} />
                </button>
              </div>
              <p className="text-xs text-gray-500">Add an extra layer of security to your account. When enabled, you'll need to enter a verification code in addition to your password when signing in.</p>
              {twoFA && (
                <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-blue-700">2FA setup via authenticator app coming soon. You'll receive a verification link at your registered email.</p>
                </div>
              )}
            </div>

            {/* Security Settings */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Shield className="w-4 h-4 text-blue-500" /> Security Settings</h3>
              {[
                { label: "Login Alerts", desc: "Get notified of new logins via email", val: loginAlerts, set: setLoginAlerts },
                { label: "Remember Devices", desc: "Stay logged in on trusted devices", val: rememberDevices, set: setRememberDevices },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#1a2530]">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => item.set(!item.val)}
                    className={`w-10 h-5 rounded-full relative transition-colors ${item.val ? "bg-amber-400" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${item.val ? "right-0.5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>

            {/* Login Activity */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Activity className="w-4 h-4 text-blue-500" /> Login Activity</h3>
              {[
                { device: "Chrome on Windows", location: "Narasaraopeta, AP", time: "Today, 10:32 AM", current: true },
                { device: "Safari on iPhone", location: "Narasaraopeta, AP", time: "Yesterday, 8:15 PM", current: false },
              ].map((session, i) => (
                <div key={i} className="flex items-start justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mt-0.5">
                      <Smartphone className="w-4 h-4 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a2530]">{session.device}</p>
                      <p className="text-xs text-gray-400">{session.location} · {session.time}</p>
                    </div>
                  </div>
                  {session.current ? (
                    <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">Current</span>
                  ) : (
                    <button className="text-xs text-red-500 hover:text-red-700 font-semibold">Revoke</button>
                  )}
                </div>
              ))}
            </div>

            {/* Device Management */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Smartphone className="w-4 h-4 text-blue-500" /> Device Management</h3>
              <p className="text-xs text-gray-500 mb-3">Manage devices that have access to your account. Removing a device will sign it out immediately.</p>
              {[
                { name: "This Device", desc: "Chrome · Windows · Narasaraopeta", trusted: true },
                { name: "iPhone 13", desc: "Safari · iOS · Last active yesterday", trusted: true },
              ].map((device, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-sm font-semibold text-[#1a2530]">{device.name}</p>
                      <p className="text-xs text-gray-400">{device.desc}</p>
                    </div>
                  </div>
                  {device.trusted && i === 0 ? (
                    <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">Current</span>
                  ) : (
                    <button className="text-xs text-red-500 hover:text-red-700 font-semibold">Remove</button>
                  )}
                </div>
              ))}
            </div>

            {/* Biometric Authentication */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-[#1a2530] flex items-center gap-2 text-sm">
                  <span className="text-base">🔏</span> Biometric Authentication
                </h3>
                <button
                  onClick={() => setBiometricAuth(!biometricAuth)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${biometricAuth ? "bg-blue-500" : "bg-gray-200"}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${biometricAuth ? "right-1" : "left-1"}`} />
                </button>
              </div>
              <p className="text-xs text-gray-500">Use fingerprint or face recognition to sign in faster and more securely on supported devices.</p>
              {biometricAuth && (
                <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-start gap-2">
                  <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-blue-700">Biometric setup requires a supported device. Open the app on your mobile to configure fingerprint or Face ID.</p>
                </div>
              )}
            </div>

            {/* Notification Permissions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Bell className="w-4 h-4 text-blue-500" /> Notification Permissions</h3>
              {[
                { label: "Order Updates", desc: "Notifications for order status changes", val: orderNotif, set: setOrderNotif },
                { label: "Promotions & Offers", desc: "Special deals and seasonal discounts", val: promoNotif, set: setPromoNotif },
                { label: "Marketing Emails", desc: "Receive offers and promotions by email", val: marketingEmails, set: setMarketingEmails },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#1a2530]">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => item.set(!item.val)}
                    className={`w-10 h-5 rounded-full relative transition-colors ${item.val ? "bg-amber-400" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${item.val ? "right-0.5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>

            {/* Privacy Preferences */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Shield className="w-4 h-4 text-blue-500" /> Privacy Preferences</h3>
              {[
                { label: "Data Sharing", desc: "Share usage data to improve our service", val: dataSharing, set: setDataSharing },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#1a2530]">{item.label}</p>
                    <p className="text-xs text-gray-400">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => item.set(!item.val)}
                    className={`w-10 h-5 rounded-full relative transition-colors ${item.val ? "bg-amber-400" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${item.val ? "right-0.5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>

            {/* Data & Account Management */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#1a2530] mb-4 flex items-center gap-2 text-sm"><Info className="w-4 h-4 text-blue-500" /> Data & Account Management</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <div>
                    <p className="text-sm font-semibold text-[#1a2530]">Download My Data</p>
                    <p className="text-xs text-gray-400">Export a copy of your account data</p>
                  </div>
                  <button className="text-xs text-blue-600 font-bold border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors">
                    Request
                  </button>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-semibold text-[#1a2530]">Clear Search History</p>
                    <p className="text-xs text-gray-400">Remove your saved search history</p>
                  </div>
                  <button className="text-xs text-blue-600 font-bold border border-blue-200 px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors">
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Logout from All Devices */}
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <LogOut className="w-5 h-5 text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-orange-700 text-sm">Logout from All Devices</p>
                <p className="text-xs text-orange-400">This will sign you out of all active sessions everywhere.</p>
              </div>
              <button
                onClick={() => setShowLogoutAllConfirm(true)}
                className="text-xs text-orange-600 font-bold border border-orange-300 px-3 py-2 rounded-xl hover:bg-orange-100 transition-colors whitespace-nowrap"
              >
                Logout All
              </button>
            </div>

            {/* Account Security Tips */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
              <h3 className="font-bold text-blue-800 flex items-center gap-2 text-sm mb-3"><Info className="w-4 h-4" /> Account Security Tips</h3>
              <ul className="space-y-2">
                {[
                  "Use a strong password with at least 12 characters, including uppercase, numbers, and symbols.",
                  "Never share your password or OTP with anyone, including Culinary Delights support.",
                  "Enable Two-Factor Authentication for an extra layer of protection.",
                  "Review your login activity regularly and revoke sessions you don't recognise.",
                  "Keep your registered email and mobile number up to date.",
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-blue-700">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-blue-500" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Delete Account */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="font-bold text-red-700 text-sm">Delete Account</p>
                    <p className="text-xs text-red-400 mt-0.5">Permanently delete your account and all associated data. This action cannot be undone.</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-xs text-red-600 font-bold border border-red-300 px-3 py-2 rounded-xl hover:bg-red-100 transition-colors whitespace-nowrap ml-3"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Saved Payment Methods Panel ── */}
        {activeTab === "settings" && settingPanel === "payments" && (
          <div className="max-w-lg space-y-5">
            <button
              onClick={() => setSettingPanel("none")}
              className="flex items-center gap-2 text-sm font-semibold text-[#1a2530] hover:text-amber-600 transition-colors mb-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Settings
            </button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="font-extrabold text-[#1a2530] text-xl">Saved Payment Methods</h2>
                <p className="text-xs text-gray-400">Your saved cards and UPI IDs</p>
              </div>
            </div>

            {/* Saved payment methods — realistic mock data */}
            <div className="space-y-3">
              {[
                {
                  type: "Visa Debit",
                  last4: "4582",
                  expiry: "08/27",
                  holder: "Primary Debit Card",
                  color: "from-blue-700 to-blue-500",
                  icon: "💳",
                  badge: "Default",
                },
                {
                  type: "MasterCard Credit",
                  last4: "9134",
                  expiry: "03/26",
                  holder: "Credit Card",
                  color: "from-[#1a2530] to-[#2b4a42]",
                  icon: "💳",
                  badge: null,
                },
              ].map((card) => (
                <div key={card.last4} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-9 bg-gradient-to-r ${card.color} rounded-lg flex items-center justify-center shadow-md`}>
                      <CreditCard className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[#1a2530] text-sm">{card.holder}</p>
                        {card.badge && (
                          <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">{card.badge}</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{card.type} · •••• {card.last4} · Expires {card.expiry}</p>
                    </div>
                  </div>
                  <button className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                    Remove
                  </button>
                </div>
              ))}

              {/* UPI & Wallets */}
              {[
                { name: "UPI ID", detail: "user@okicici", icon: "📱", color: "bg-purple-100" },
                { name: "Google Pay", detail: "Linked to account", icon: "🟢", color: "bg-green-50" },
                { name: "PhonePe", detail: "Linked to account", icon: "🟣", color: "bg-indigo-50" },
                { name: "Paytm Wallet", detail: "Balance: ₹250", icon: "💙", color: "bg-blue-50" },
              ].map((w) => (
                <div key={w.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${w.color} rounded-xl flex items-center justify-center text-xl`}>
                      {w.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2530] text-sm">{w.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{w.detail}</p>
                    </div>
                  </div>
                  <button className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors">
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start gap-3">
              <Shield className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-700">Your payment information is encrypted and stored securely. We never store your full card details.</p>
            </div>
          </div>
        )}

        {/* ── Saved Addresses Panel ── */}
        {activeTab === "settings" && settingPanel === "addresses" && (
          <div className="max-w-lg space-y-5">
            <button
              onClick={() => setSettingPanel("none")}
              className="flex items-center gap-2 text-sm font-semibold text-[#1a2530] hover:text-amber-600 transition-colors mb-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Settings
            </button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h2 className="font-extrabold text-[#1a2530] text-xl">Saved Addresses</h2>
                <p className="text-xs text-gray-400">Your default delivery address</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full">Home</span>
                <span className="bg-green-100 text-green-600 text-xs font-semibold px-2 py-0.5 rounded-full">Default</span>
              </div>
              <p className="text-sm text-gray-700 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                Narasaraopeta, Andhra Pradesh, India
              </p>
            </div>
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

      {/* Logout All Devices Confirmation Modal */}
      {showLogoutAllConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm">
            <div className="flex flex-col items-center text-center mb-5">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                <LogOut className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="font-extrabold text-[#1a2530] text-lg">Logout from All Devices?</h3>
              <p className="text-sm text-gray-500 mt-2">
                This will sign you out of all active sessions on every device, including this one. You'll need to log in again.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutAllConfirm(false)}
                className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowLogoutAllConfirm(false); logout(); }}
                className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full transition-colors text-sm"
              >
                Logout All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm">
            <div className="flex flex-col items-center text-center mb-5">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-3">
                <AlertTriangle className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-extrabold text-[#1a2530] text-lg">Delete Account?</h3>
              <p className="text-sm text-gray-500 mt-2">
                This will permanently delete your account, order history, reservations, and all saved data. This action <strong>cannot be undone</strong>.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => { setShowDeleteConfirm(false); logout(); }}
                className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-colors text-sm"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

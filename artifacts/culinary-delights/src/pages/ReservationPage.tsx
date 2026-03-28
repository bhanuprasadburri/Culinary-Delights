import { useState } from "react";
import { useLocation } from "wouter";
import { CalendarDays, Clock, Users, CheckCircle2, Star, ArrowRight, ChefHat, Wine, Utensils } from "lucide-react";

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM",
];

const tableTypes = [
  { id: "window", label: "Window Seat", icon: "🪟", desc: "Scenic views, romantic setting", extra: 0 },
  { id: "private", label: "Private Booth", icon: "🛋️", desc: "Cozy & intimate, perfect for dates", extra: 100 },
  { id: "open", label: "Open Hall", icon: "🏛️", desc: "Lively atmosphere, great for groups", extra: 0 },
  { id: "rooftop", label: "Rooftop Table", icon: "🌅", desc: "Open sky dining experience", extra: 200 },
];

export default function ReservationPage() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    date: "", time: "", adults: 2, children: 0,
    tableType: "open", occasion: "", requests: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [payMethod, setPayMethod] = useState("UPI");

  const selectedTable = tableTypes.find((t) => t.id === form.tableType)!;
  const adultCost = Math.ceil(form.adults / 2) * 250;
  const childCost = Math.ceil(form.children / 2) * 150;
  const total = adultCost + childCost + (selectedTable?.extra || 0);

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "10-digit phone required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!form.date) e.date = "Date is required";
    else if (new Date(form.date) < new Date(new Date().toDateString())) e.date = "Select a future date";
    if (!form.time) e.time = "Please select a time slot";
    if (form.adults < 1) e.adults = "At least 1 adult";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleConfirm = () => {
    localStorage.setItem("tableBooking", JSON.stringify({ ...form, payMethod, total }));
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f7f3ee] to-[#eef5f4] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#1a2530] mb-2">Table Confirmed!</h2>
          <p className="text-gray-500 mb-5">
            Hi <strong>{form.name}</strong>, your {selectedTable.label} for{" "}
            {form.adults} adult{form.adults > 1 ? "s" : ""}
            {form.children > 0 ? ` & ${form.children} children` : ""} is reserved.
          </p>
          <div className="bg-gradient-to-br from-[#1a2530] to-[#2b4a42] rounded-2xl p-5 text-left text-sm text-white space-y-2 mb-6">
            <div className="flex justify-between"><span className="text-gray-400">Date</span><span className="font-semibold">{form.date}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Time</span><span className="font-semibold">{form.time}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Table</span><span className="font-semibold">{selectedTable.icon} {selectedTable.label}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Payment</span><span className="font-semibold">{payMethod}</span></div>
            <div className="flex justify-between border-t border-white/20 pt-2 mt-2">
              <span className="text-gray-300 font-semibold">Amount Paid</span>
              <span className="font-extrabold text-amber-400 text-base">₹{total}</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mb-6">Confirmation sent to {form.email}</p>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div
        className="relative h-56 flex items-end pb-8 px-4"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Reserve Your Experience</p>
          <h1 className="text-4xl font-extrabold text-white">Book a Table</h1>
          <p className="text-gray-300 text-sm mt-1">Luxury dining awaits — secure your seat today</p>
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6 overflow-x-auto text-xs text-gray-500 font-medium">
          {[
            { icon: <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />, text: "4.9★ Rated Experience" },
            { icon: <ChefHat className="w-3.5 h-3.5 text-[#2b4a42]" />, text: "Award-Winning Chefs" },
            { icon: <Wine className="w-3.5 h-3.5 text-[#2b4a42]" />, text: "Premium Beverages" },
            { icon: <Utensils className="w-3.5 h-3.5 text-[#2b4a42]" />, text: "Multi-Cuisine Menu" },
          ].map((b) => (
            <span key={b.text} className="flex items-center gap-1.5 flex-shrink-0">
              {b.icon} {b.text}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[
            { n: 1, label: "Your Details" },
            { n: 2, label: "Date & Table" },
            { n: 3, label: "Confirm & Pay" },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 ${step >= s.n ? "text-[#1a2530]" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold border-2 transition-all ${
                    step > s.n
                      ? "bg-green-500 border-green-500 text-white"
                      : step === s.n
                      ? "bg-amber-400 border-amber-400 text-[#1a2530]"
                      : "bg-white border-gray-200 text-gray-400"
                  }`}
                >
                  {step > s.n ? "✓" : s.n}
                </div>
                <span className="text-sm font-semibold hidden sm:block">{s.label}</span>
              </div>
              {i < 2 && <div className={`w-12 sm:w-24 h-0.5 ${step > s.n ? "bg-green-400" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Form */}
          <div className="md:col-span-2">
            {/* Step 1 */}
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="font-extrabold text-[#1a2530] text-xl mb-5">Personal Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                    <input
                      type="text" placeholder="e.g. Rahul Sharma"
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email" placeholder="you@email.com"
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.email ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                      <input
                        type="tel" placeholder="10-digit mobile"
                        value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.phone ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Occasion (Optional)</label>
                    <select
                      value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 text-gray-600"
                    >
                      <option value="">Select occasion</option>
                      {["Birthday", "Anniversary", "Date Night", "Business Lunch", "Family Gathering", "Celebration"].map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleNext}
                  className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 bg-[#1a2530] hover:bg-black text-white font-bold rounded-full transition-colors"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="font-extrabold text-[#1a2530] text-xl mb-5">Date, Time & Table</h2>
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                        <CalendarDays className="w-4 h-4 text-amber-500" /> Date
                      </label>
                      <input
                        type="date" value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.date ? "border-red-400" : "border-gray-200"}`}
                      />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-amber-500" /> Guests
                      </label>
                      <div className="flex gap-3">
                        <div className="flex-1">
                          <input
                            type="number" min={1} max={20} value={form.adults}
                            onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })}
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                          <p className="text-[10px] text-gray-400 mt-0.5 text-center">Adults</p>
                        </div>
                        <div className="flex-1">
                          <input
                            type="number" min={0} max={10} value={form.children}
                            onChange={(e) => setForm({ ...form, children: Number(e.target.value) })}
                            className="w-full px-3 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                          <p className="text-[10px] text-gray-400 mt-0.5 text-center">Children</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-500" /> Select Time Slot
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((t) => (
                        <button
                          key={t} type="button"
                          onClick={() => setForm({ ...form, time: t })}
                          className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                            form.time === t
                              ? "bg-amber-400 border-amber-400 text-[#1a2530] shadow-sm"
                              : "bg-white border-gray-200 text-gray-600 hover:border-amber-300"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                  </div>

                  {/* Table types */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Choose Your Table</label>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {tableTypes.map((t) => (
                        <button
                          key={t.id} type="button"
                          onClick={() => setForm({ ...form, tableType: t.id })}
                          className={`p-4 rounded-xl border-2 text-left transition-all ${
                            form.tableType === t.id
                              ? "border-amber-400 bg-amber-50"
                              : "border-gray-200 hover:border-amber-200 bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xl">{t.icon}</span>
                            {t.extra > 0 && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-semibold">+₹{t.extra}</span>}
                          </div>
                          <p className="font-bold text-sm text-[#1a2530]">{t.label}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special requests */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Special Requests (Optional)</label>
                    <textarea
                      rows={2} placeholder="Allergies, dietary needs, decorations, etc."
                      value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
                    />
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3.5 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#1a2530] hover:bg-black text-white font-bold rounded-full transition-colors"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="font-extrabold text-[#1a2530] text-xl mb-5">Confirm & Pay</h2>

                {/* Summary */}
                <div className="bg-gradient-to-br from-[#1a2530] to-[#2b4a42] rounded-2xl p-5 text-white mb-5 text-sm">
                  <p className="font-extrabold text-base mb-3 text-amber-400">Booking Summary</p>
                  <div className="grid grid-cols-2 gap-y-2">
                    {[
                      ["Guest", form.name],
                      ["Date", form.date],
                      ["Time", form.time],
                      ["Adults", form.adults],
                      ["Children", form.children],
                      ["Table", `${selectedTable.icon} ${selectedTable.label}`],
                      form.occasion ? ["Occasion", form.occasion] : null,
                    ].filter(Boolean).map(([k, v]) => (
                      <div key={String(k)} className="contents">
                        <span className="text-gray-400">{k}</span>
                        <span className="font-semibold">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment method */}
                <h3 className="font-bold text-[#1a2530] mb-3">Payment Method</h3>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {["UPI", "Credit/Debit Card", "Net Banking", "Pay at Restaurant"].map((pm) => (
                    <label
                      key={pm}
                      className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer text-sm transition-all ${
                        payMethod === pm
                          ? "border-amber-400 bg-amber-50 text-[#1a2530] font-semibold"
                          : "border-gray-200 text-gray-600 hover:border-amber-200"
                      }`}
                    >
                      <input
                        type="radio" name="pay" value={pm}
                        checked={payMethod === pm} onChange={() => setPayMethod(pm)}
                        className="accent-amber-400"
                      />
                      {pm}
                    </label>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3.5 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="flex-1 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all shadow-md"
                  >
                    Pay ₹{total} & Confirm
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar summary */}
          <div className="hidden md:block">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-20">
              <h3 className="font-bold text-[#1a2530] mb-4">Price Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Adults ({form.adults} × ₹125)</span>
                  <span>₹{adultCost}</span>
                </div>
                {form.children > 0 && (
                  <div className="flex justify-between text-gray-500">
                    <span>Children ({form.children} × ₹75)</span>
                    <span>₹{childCost}</span>
                  </div>
                )}
                {selectedTable?.extra > 0 && (
                  <div className="flex justify-between text-gray-500">
                    <span>Table upgrade</span>
                    <span>₹{selectedTable.extra}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 pt-2 flex justify-between font-extrabold text-[#1a2530]">
                  <span>Total (advance)</span>
                  <span className="text-lg text-amber-500">₹{total}</span>
                </div>
              </div>
              <div className="mt-5 space-y-2 text-xs text-gray-400">
                <p>✅ Free cancellation up to 4 hours before</p>
                <p>✅ Confirmation by email & SMS</p>
                <p>✅ Advance amount credited on next visit if cancelled</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

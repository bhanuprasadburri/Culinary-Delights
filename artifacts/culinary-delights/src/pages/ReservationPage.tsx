import { useState } from "react";
import { useLocation } from "wouter";
import { CalendarDays, Clock, Users, CheckCircle2 } from "lucide-react";

export default function ReservationPage() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "", adults: 2, children: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [payMethod, setPayMethod] = useState("UPI");

  const adultCost = Math.ceil(form.adults / 2) * 250;
  const childCost = Math.ceil(form.children / 2) * 150;
  const total = adultCost + childCost;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "10-digit number required";
    if (!form.date) e.date = "Date is required";
    else if (new Date(form.date) < new Date(new Date().toDateString())) e.date = "Date must be today or later";
    if (!form.time) e.time = "Time is required";
    if (form.adults < 1) e.adults = "At least 1 adult required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    localStorage.setItem("tableBooking", JSON.stringify({ ...form, payMethod, total }));
    setSuccess(true);
  };

  if (success) {
    const booking = form;
    return (
      <div className="min-h-screen bg-[#fdf8f2] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-[#1f2b33] mb-2">Table Booked!</h2>
          <p className="text-muted-foreground mb-4">
            Hi <strong>{booking.name}</strong>, your table for {booking.adults} adult{booking.adults > 1 ? "s" : ""}
            {booking.children > 0 ? ` and ${booking.children} children` : ""} on{" "}
            <strong>{booking.date}</strong> at <strong>{booking.time}</strong> is confirmed.
          </p>
          <div className="bg-amber-50 rounded-xl p-4 text-left mb-6 text-sm">
            <div className="flex justify-between mb-1">
              <span className="text-muted-foreground">Payment</span>
              <span className="font-semibold">{payMethod}</span>
            </div>
            <div className="flex justify-between font-bold text-[#1f2b33]">
              <span>Amount Paid</span>
              <span>₹{total}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-6">We'll confirm via email at {booking.email}</p>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen relative flex flex-col"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center text-white mb-8">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-1">Reserve Your Seat</p>
          <h1 className="text-4xl font-extrabold">Book a Table</h1>
          <p className="text-gray-300 mt-2 text-sm">We'll confirm your booking by email or phone.</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 w-full max-w-xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name + Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-white text-sm font-medium mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form] as string}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    className={`w-full px-4 py-2.5 bg-white/20 text-white placeholder-white/50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors[f.id] ? "border-red-400" : "border-white/30"}`}
                  />
                  {errors[f.id] && <p className="text-red-300 text-xs mt-1">{errors[f.id]}</p>}
                </div>
              ))}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-white text-sm font-medium mb-1">Phone</label>
              <input
                type="tel"
                placeholder="10-digit number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={`w-full px-4 py-2.5 bg-white/20 text-white placeholder-white/50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.phone ? "border-red-400" : "border-white/30"}`}
              />
              {errors.phone && <p className="text-red-300 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Date + Time */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white text-sm font-medium mb-1 flex items-center gap-1">
                  <CalendarDays className="w-3.5 h-3.5" /> Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={`w-full px-4 py-2.5 bg-white/20 text-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.date ? "border-red-400" : "border-white/30"}`}
                />
                {errors.date && <p className="text-red-300 text-xs mt-1">{errors.date}</p>}
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Time
                </label>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className={`w-full px-4 py-2.5 bg-white/20 text-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors.time ? "border-red-400" : "border-white/30"}`}
                />
                {errors.time && <p className="text-red-300 text-xs mt-1">{errors.time}</p>}
              </div>
            </div>

            {/* Adults + Children */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { id: "adults", label: "Adults" },
                { id: "children", label: "Children" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-white text-sm font-medium mb-1 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {f.label}
                  </label>
                  <input
                    type="number"
                    min={f.id === "adults" ? 1 : 0}
                    max={20}
                    value={form[f.id as keyof typeof form] as number}
                    onChange={(e) => setForm({ ...form, [f.id]: Number(e.target.value) })}
                    className={`w-full px-4 py-2.5 bg-white/20 text-white border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors[f.id] ? "border-red-400" : "border-white/30"}`}
                  />
                  {errors[f.id] && <p className="text-red-300 text-xs mt-1">{errors[f.id]}</p>}
                </div>
              ))}
            </div>

            {/* Advance Payment Info */}
            <div className="bg-amber-400/20 border border-amber-400/40 rounded-xl p-4 text-white text-sm">
              <p className="font-semibold mb-2">Advance Booking Fee</p>
              <div className="flex justify-between"><span>Adults (₹250 per 2)</span><span>₹{adultCost}</span></div>
              {form.children > 0 && <div className="flex justify-between"><span>Children (₹150 per 2)</span><span>₹{childCost}</span></div>}
              <div className="flex justify-between font-bold mt-2 border-t border-amber-400/30 pt-2">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-white text-sm font-medium mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                {["UPI", "Credit / Debit Card", "Net Banking", "Pay at Restaurant"].map((pm) => (
                  <label
                    key={pm}
                    className={`flex items-center gap-2 px-3 py-2.5 border rounded-xl cursor-pointer text-sm transition-colors ${
                      payMethod === pm
                        ? "border-amber-400 bg-amber-400/20 text-amber-400 font-semibold"
                        : "border-white/30 text-white/70 hover:border-white/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payMethod"
                      value={pm}
                      checked={payMethod === pm}
                      onChange={() => setPayMethod(pm)}
                      className="accent-amber-400"
                    />
                    {pm}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full transition-colors shadow-lg text-sm"
            >
              Confirm & Reserve Table ₹{total}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useCart } from "@/store/cartStore";
import { useLocation } from "wouter";
import { CreditCard, Smartphone, Building2, Banknote, Trash2, CheckCircle2 } from "lucide-react";

const payMethods = [
  { id: "UPI", label: "UPI", icon: <Smartphone className="w-4 h-4" /> },
  { id: "Card", label: "Credit / Debit Card", icon: <CreditCard className="w-4 h-4" /> },
  { id: "NetBanking", label: "Net Banking", icon: <Building2 className="w-4 h-4" /> },
  { id: "COD", label: "Cash on Delivery", icon: <Banknote className="w-4 h-4" /> },
];

export default function PaymentPage() {
  const { items, removeItem, total, clearCart } = useCart();
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [payMethod, setPayMethod] = useState("UPI");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Address is required";
    if (items.length === 0) e.cart = "Your cart is empty";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#fdf8f2] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-[#1f2b33] mb-2">Order Placed!</h2>
          <p className="text-muted-foreground mb-1">
            Thank you, <strong>{form.name}</strong>!
          </p>
          <p className="text-muted-foreground text-sm mb-6">
            Your order is confirmed via <strong>{payMethod}</strong>. We'll deliver to you soon!
          </p>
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
    <div className="min-h-screen bg-[#fdf8f2]">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-1">Checkout</p>
          <h1 className="text-3xl font-extrabold text-[#1f2b33]">Order Summary & Payment</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Order summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="font-bold text-[#1f2b33] text-lg mb-4 border-b border-border pb-3">Your Order</h2>

            {errors.cart && <p className="text-red-500 text-sm mb-3">{errors.cart}</p>}

            {items.length === 0 ? (
              <p className="text-muted-foreground text-sm text-center py-6">No items in cart. <a href="/order" className="text-amber-500 hover:underline">Add items</a></p>
            ) : (
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#1f2b33]">{item.name}</p>
                      <p className="text-xs text-muted-foreground">₹{item.price} × {item.qty}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-[#1f2b33]">₹{item.price * item.qty}</span>
                      <button onClick={() => removeItem(item.name)} className="text-red-400 hover:text-red-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="mt-5 pt-4 border-t border-dashed border-border flex justify-between font-extrabold text-[#1f2b33] text-lg">
                <span>Total</span>
                <span>₹{total()}</span>
              </div>
            )}
          </div>

          {/* Delivery & Payment */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <h2 className="font-bold text-[#1f2b33] text-lg mb-4 border-b border-border pb-3">Delivery Details</h2>

            <div className="space-y-4">
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
                { id: "phone", label: "Phone Number", type: "tel", placeholder: "10-digit mobile number" },
                { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-sm font-medium text-[#1f2b33] mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors[f.id] ? "border-red-400" : "border-border"}`}
                  />
                  {errors[f.id] && <p className="text-red-500 text-xs mt-1">{errors[f.id]}</p>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-[#1f2b33] mb-1">Delivery Address</label>
                <textarea
                  rows={3}
                  placeholder="Street, City, PIN code"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none ${errors.address ? "border-red-400" : "border-border"}`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            </div>

            <h3 className="font-bold text-[#1f2b33] mt-5 mb-3">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {payMethods.map((pm) => (
                <label
                  key={pm.id}
                  className={`flex items-center gap-2 p-3 border rounded-xl cursor-pointer text-sm transition-colors ${
                    payMethod === pm.id
                      ? "border-amber-400 bg-amber-50 font-semibold text-[#1f2b33]"
                      : "border-border text-gray-600 hover:border-amber-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="pay"
                    value={pm.id}
                    checked={payMethod === pm.id}
                    onChange={() => setPayMethod(pm.id)}
                    className="accent-amber-400"
                  />
                  {pm.icon}
                  {pm.label}
                </label>
              ))}
            </div>

            <button
              onClick={handlePay}
              className="mt-6 w-full py-3.5 bg-[#1f2b33] hover:bg-black text-white font-bold rounded-full transition-colors text-sm"
            >
              Proceed to Pay ₹{total()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

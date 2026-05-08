import { useState, useEffect } from "react";
import { useCart } from "@/store/cartStore";
import { useUser } from "@/store/userStore";
import { useLocation, Link } from "wouter";
import {
  CreditCard, Smartphone, Building2, Banknote,
  Trash2, CheckCircle2, ShieldCheck, Truck, Clock, Tag, ChevronDown, ChevronUp
} from "lucide-react";
import AuthGuard from "@/components/AuthGuard";

const payMethods = [
  { id: "UPI", label: "UPI", desc: "PhonePe, GPay, Paytm", icon: <Smartphone className="w-5 h-5 text-purple-500" /> },
  { id: "Card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay", icon: <CreditCard className="w-5 h-5 text-blue-500" /> },
  { id: "NetBanking", label: "Net Banking", desc: "All major banks", icon: <Building2 className="w-5 h-5 text-green-500" /> },
  { id: "COD", label: "Cash on Delivery", desc: "Pay at door", icon: <Banknote className="w-5 h-5 text-amber-500" /> },
];

export default function PaymentPage() {
  const { items, deleteItem, total, clearCart } = useCart();
  const { isLoggedIn, user, addOrder } = useUser();
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const [payMethod, setPayMethod] = useState("UPI");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [confirmedMethod, setConfirmedMethod] = useState("");
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [orderExpanded, setOrderExpanded] = useState(true);
  const [showAuthGuard, setShowAuthGuard] = useState(false);

  // Pre-fill with logged in user details
  useEffect(() => {
    if (isLoggedIn) {
      setForm((f) => ({
        name: f.name || user.name,
        phone: f.phone || user.phone,
        email: f.email || user.email,
        address: f.address || user.address,
      }));
    }
  }, [isLoggedIn, user]);

  const deliveryFee = total() >= 499 ? 0 : 49;
  const gst = Math.round(total() * 0.05);
  const grandTotal = total() + deliveryFee + gst - discount;

  const applyCoupon = () => {
    const codes: Record<string, number> = { FIRST10: 50, WELCOME20: 100, FOODIE15: 75 };
    if (codes[coupon.toUpperCase()]) {
      setDiscount(codes[coupon.toUpperCase()]);
    } else {
      alert("Invalid coupon code. Try: FIRST10, WELCOME20, FOODIE15");
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit number";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Delivery address is required";
    if (items.length === 0) e.cart = "Your cart is empty";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (!isLoggedIn) { setShowAuthGuard(true); return; }
    if (!validate()) return;
    const now = new Date();
    const orderId = `#CD${Math.floor(Math.random() * 9000) + 1000}`;
    const finalTotal = grandTotal;
    addOrder({
      id: orderId,
      date: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      items: items.map((i) => ({ name: i.name, price: i.price, qty: i.qty })),
      total: finalTotal,
      payMethod,
      deliveryAddress: form.address,
      status: "Delivered",
    });
    setConfirmedTotal(finalTotal);
    setConfirmedMethod(payMethod);
    clearCart();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f7f3ee] to-[#eef5f4] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 relative">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
            <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping" />
          </div>
          <h2 className="text-3xl font-extrabold text-[#1a2530] mb-2">Order Confirmed! 🎉</h2>
          <p className="text-gray-500 mb-5">
            Thank you, <strong className="text-[#1a2530]">{form.name}</strong>!<br />
            Your delicious order is on its way.
          </p>
          <div className="bg-gradient-to-br from-[#1a2530] to-[#2b4a42] rounded-2xl p-5 text-left text-sm text-white space-y-2 mb-6">
            <div className="flex justify-between"><span className="text-gray-400">Order Total</span><span className="font-extrabold text-amber-400 text-base">₹{confirmedTotal}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Payment</span><span className="font-semibold">{confirmedMethod}</span></div>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-green-600 bg-green-50 rounded-full py-2 px-4 mb-6">
            <Clock className="w-3.5 h-3.5" />
            Estimated delivery: 25–35 minutes
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/")} className="flex-1 px-5 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all">
              Back to Home
            </button>
            <Link to="/profile" className="flex-1 px-5 py-3.5 border-2 border-gray-200 text-gray-600 font-bold rounded-full hover:border-gray-300 transition-all text-center">
              My Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {showAuthGuard && (
        <AuthGuard
          onClose={() => setShowAuthGuard(false)}
          message="Please login or sign up to place your order."
        />
      )}

      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42] text-white py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Secure Checkout</p>
          <h1 className="text-3xl font-extrabold">Complete Your Order</h1>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
            <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
            <span>256-bit SSL encrypted payment</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-5 gap-6">
        {/* Delivery form */}
        <div className="md:col-span-3 space-y-5">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Truck className="w-5 h-5 text-amber-500" />
              <h2 className="font-extrabold text-[#1a2530] text-lg">Delivery Details</h2>
            </div>
            <div className="space-y-4">
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                { id: "phone", label: "Mobile Number", type: "tel", placeholder: "10-digit number" },
                { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                  <input
                    type={f.type} placeholder={f.placeholder}
                    value={form[f.id as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 ${errors[f.id] ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                  />
                  {errors[f.id] && <p className="text-red-500 text-xs mt-1">{errors[f.id]}</p>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Delivery Address</label>
                <textarea
                  rows={3} placeholder="House no., Street, Area, City, PIN"
                  value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none ${errors.address ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-5">
              <CreditCard className="w-5 h-5 text-amber-500" />
              <h2 className="font-extrabold text-[#1a2530] text-lg">Payment Method</h2>
            </div>
            <div className="space-y-2">
              {payMethods.map((pm) => (
                <label
                  key={pm.id}
                  className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    payMethod === pm.id ? "border-amber-400 bg-amber-50" : "border-gray-100 hover:border-amber-200 bg-gray-50"
                  }`}
                >
                  <input type="radio" name="pay" value={pm.id} checked={payMethod === pm.id} onChange={() => setPayMethod(pm.id)} className="accent-amber-400" />
                  <div className="flex items-center gap-3 flex-1">
                    {pm.icon}
                    <div>
                      <p className="text-sm font-semibold text-[#1a2530]">{pm.label}</p>
                      <p className="text-xs text-gray-400">{pm.desc}</p>
                    </div>
                  </div>
                  {payMethod === pm.id && <span className="w-4 h-4 rounded-full bg-amber-400 flex-shrink-0" />}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-20">
            {/* Items */}
            <div className="p-5 border-b border-gray-100">
              <button className="flex items-center justify-between w-full" onClick={() => setOrderExpanded(!orderExpanded)}>
                <span className="font-extrabold text-[#1a2530]">Your Order ({items.length} items)</span>
                {orderExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {errors.cart && <p className="text-red-500 text-xs mt-2">{errors.cart}</p>}
              {orderExpanded && (
                <div className="mt-3 space-y-3 max-h-56 overflow-y-auto pr-1">
                  {items.length === 0 ? (
                    <div className="text-center py-4 text-gray-400 text-sm">
                      Cart is empty.{" "}
                      <Link to="/order" className="text-amber-500 hover:underline">Add items</Link>
                    </div>
                  ) : (
                    items.map((item) => (
                      <div key={item.name} className="flex items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#1a2530] truncate">{item.name}</p>
                          <p className="text-xs text-gray-400">₹{item.price} × {item.qty}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-[#1a2530]">₹{item.price * item.qty}</span>
                          <button onClick={() => deleteItem(item.name)} className="text-red-400 hover:text-red-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="p-5 border-b border-gray-100">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text" placeholder="Coupon code"
                    value={coupon} onChange={(e) => setCoupon(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <button onClick={applyCoupon} className="px-4 py-2.5 bg-[#1a2530] text-white text-xs font-bold rounded-xl hover:bg-black transition-colors">Apply</button>
              </div>
              {discount > 0 && <p className="text-xs text-green-600 font-semibold mt-2">🎉 ₹{discount} discount applied!</p>}
              <p className="text-xs text-gray-400 mt-1">Try: FIRST10, WELCOME20, FOODIE15</p>
            </div>

            {/* Price breakdown */}
            <div className="p-5 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{total()}</span></div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery</span>
                <span className={deliveryFee === 0 ? "text-green-500 font-semibold" : ""}>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-gray-500"><span>GST (5%)</span><span>₹{gst}</span></div>
              {discount > 0 && <div className="flex justify-between text-green-600 font-semibold"><span>Discount</span><span>-₹{discount}</span></div>}
              {total() < 499 && (
                <div className="bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-700">
                  Add ₹{499 - total()} more for free delivery
                </div>
              )}
              <div className="flex justify-between font-extrabold text-[#1a2530] text-base pt-2 border-t border-gray-100">
                <span>Grand Total</span>
                <span className="text-amber-500">₹{grandTotal}</span>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={handlePay}
                className="w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#1a2530] font-extrabold rounded-full transition-all shadow-md text-sm flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Pay Securely ₹{grandTotal}
              </button>
              <p className="text-center text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3" /> 100% secure & encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

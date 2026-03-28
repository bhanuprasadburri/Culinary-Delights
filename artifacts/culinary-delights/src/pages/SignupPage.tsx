import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, UtensilsCrossed, Mail, Lock, User, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { useUser } from "@/store/userStore";

export default function SignupPage() {
  const [, navigate] = useLocation();
  const login = useUser((s) => s.login);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit number";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login({ name: form.name, email: form.email, phone: form.phone, address: "" });
      setLoading(false);
      navigate("/");
    }, 800);
  };

  const fields = [
    { id: "name", label: "Full Name", type: "text", placeholder: "Your full name", icon: <User className="w-4 h-4 text-gray-400" /> },
    { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com", icon: <Mail className="w-4 h-4 text-gray-400" /> },
    { id: "phone", label: "Mobile Number (Optional)", type: "tel", placeholder: "10-digit number", icon: <Phone className="w-4 h-4 text-gray-400" /> },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-5/12 relative flex-col items-center justify-center text-white p-12"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2530]/92 to-[#2b4a42]/85" />
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mx-auto mb-6">
            <UtensilsCrossed className="w-10 h-10 text-amber-400" />
          </div>
          <h2 className="text-3xl font-extrabold mb-2">Join Us Today</h2>
          <p className="text-amber-400 font-semibold mb-8">It's free & takes 30 seconds</p>
          <div className="space-y-3 text-left max-w-xs mx-auto">
            {["Free home delivery on first order", "Exclusive member discounts", "Easy table reservations", "Track orders in real-time", "Earn loyalty rewards"].map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-gray-200">
                <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 bg-[#f7f3ee] overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="lg:hidden text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-3">
              <UtensilsCrossed className="w-7 h-7 text-amber-500" />
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#1a2530]">Create Account</h2>
              <p className="text-gray-500 text-sm mt-1">Start your culinary journey today</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {fields.map((f) => (
                <div key={f.id}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2">{f.icon}</div>
                    <input
                      type={f.type} placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${errors[f.id] ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                  </div>
                  {errors[f.id] && <p className="text-red-500 text-xs mt-1.5">⚠ {errors[f.id]}</p>}
                </div>
              ))}

              {/* Password fields */}
              {[
                { id: "password", label: "Password", placeholder: "At least 6 characters" },
                { id: "confirm", label: "Confirm Password", placeholder: "Re-enter your password" },
              ].map((f) => (
                <div key={f.id}>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPass ? "text" : "password"} placeholder={f.placeholder}
                      value={form[f.id as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                      className={`w-full pl-10 pr-12 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-colors ${errors[f.id] ? "border-red-400 bg-red-50" : "border-gray-200"}`}
                    />
                    {f.id === "password" && (
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    )}
                  </div>
                  {errors[f.id] && <p className="text-red-500 text-xs mt-1.5">⚠ {errors[f.id]}</p>}
                </div>
              ))}

              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="accent-amber-400 w-4 h-4 mt-0.5 flex-shrink-0" required />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I agree to the{" "}
                  <span className="text-amber-600 font-medium hover:underline cursor-pointer">Terms of Service</span>
                  {" "}and{" "}
                  <span className="text-amber-600 font-medium hover:underline cursor-pointer">Privacy Policy</span>
                </span>
              </label>

              <button
                type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#1a2530] font-extrabold rounded-full transition-all shadow-md disabled:opacity-60 text-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  <>Create My Account <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-5">
              Already have an account?{" "}
              <Link to="/login" className="text-amber-600 font-bold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

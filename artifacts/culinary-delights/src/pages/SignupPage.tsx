import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, UtensilsCrossed } from "lucide-react";

export default function SignupPage() {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-3">
            <UtensilsCrossed className="w-7 h-7 text-amber-500" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#1f2b33]">Create Account</h1>
          <p className="text-muted-foreground text-sm mt-1">Join Culinary Delights today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
            { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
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

          {[
            { id: "password", label: "Password", placeholder: "At least 6 characters" },
            { id: "confirm", label: "Confirm Password", placeholder: "Re-enter your password" },
          ].map((f) => (
            <div key={f.id}>
              <label className="block text-sm font-medium text-[#1f2b33] mb-1">{f.label}</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder={f.placeholder}
                  value={form[f.id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 pr-10 ${errors[f.id] ? "border-red-400" : "border-border"}`}
                />
                {f.id === "password" && (
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                )}
              </div>
              {errors[f.id] && <p className="text-red-500 text-xs mt-1">{errors[f.id]}</p>}
            </div>
          ))}

          <button
            type="submit"
            className="w-full py-3 bg-[#2b7a78] hover:bg-[#205f5d] text-white font-bold rounded-full transition-colors text-sm"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-amber-600 font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

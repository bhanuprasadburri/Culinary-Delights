import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  const contacts = [
    { icon: <Phone className="w-5 h-5 text-amber-500" />, title: "Phone", detail: "+91 98765 43210", sub: "Mon–Sat, 10 AM – 8 PM" },
    { icon: <Mail className="w-5 h-5 text-amber-500" />, title: "Email", detail: "hello@culinarydelights.in", sub: "We reply within 24 hours" },
    { icon: <MapPin className="w-5 h-5 text-amber-500" />, title: "Address", detail: "123 Spice Street, Foodville", sub: "Near City Central Mall" },
    { icon: <Clock className="w-5 h-5 text-amber-500" />, title: "Hours", detail: "Mon–Sun: 10 AM – 10 PM", sub: "Kitchen closes at 9:30 PM" },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8f2]">
      {/* Hero Banner */}
      <div
        className="relative h-48 flex items-center justify-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-1">Get in Touch</p>
          <h1 className="text-3xl font-extrabold">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contacts.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl border border-border shadow-sm p-5 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                {c.icon}
              </div>
              <div>
                <p className="font-bold text-[#1f2b33]">{c.title}</p>
                <p className="text-sm text-[#1f2b33]">{c.detail}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form + Map */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-8">
            <h2 className="text-xl font-bold text-[#1f2b33] mb-5">Send Us a Message</h2>

            {sent ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h3 className="font-bold text-[#1f2b33] text-lg">Message Sent!</h3>
                <p className="text-muted-foreground text-sm mt-2">Thank you, {form.name}! We'll get back to you shortly.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-5 px-6 py-2.5 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full text-sm transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "Full name" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                  { id: "subject", label: "Subject", type: "text", placeholder: "How can we help?" },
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
                  <label className="block text-sm font-medium text-[#1f2b33] mb-1">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none ${errors.message ? "border-red-400" : "border-border"}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#1f2b33] hover:bg-black text-white font-bold rounded-full transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-sm border border-border h-full min-h-[400px]">
            <iframe
              title="Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.3059353029!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

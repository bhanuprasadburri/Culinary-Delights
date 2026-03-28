import { Link } from "wouter";
import { UtensilsCrossed, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1f2b33] text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <UtensilsCrossed className="w-5 h-5 text-amber-400" />
            <span className="text-white font-bold text-lg">CULINARY DELIGHTS</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Your one-stop destination for delicious cuisines, table bookings, and online food delivery.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "Menu", to: "/menu" },
              { label: "Order Food", to: "/order" },
              { label: "Book a Table", to: "/reservation" },
              { label: "Contact Us", to: "/contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-amber-400 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <span>123 Spice Street, Foodville, India</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>hello@culinarydelights.in</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Opening Hours</h4>
          <ul className="space-y-1 text-sm">
            <li className="flex justify-between">
              <span>Mon – Fri</span>
              <span className="text-amber-400">11 AM – 10 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span>
              <span className="text-amber-400">10 AM – 11 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-amber-400">10 AM – 9 PM</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} CULINARY DELIGHTS. All rights reserved.
      </div>
    </footer>
  );
}

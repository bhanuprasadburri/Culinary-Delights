import { Link } from "wouter";
import { Star, Clock, Truck, ShieldCheck, ChevronRight } from "lucide-react";

const heroImg = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80";
const galleryImgs = [
  { src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500", alt: "Fresh food" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", alt: "Biryani" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500", alt: "Pizza" },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500", alt: "Burger" },
  { src: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500", alt: "Dessert" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500", alt: "Coffee" },
];

const features = [
  { icon: <Clock className="w-7 h-7 text-amber-500" />, title: "Fast Delivery", desc: "Delivered to your door in 30 mins or less" },
  { icon: <ShieldCheck className="w-7 h-7 text-amber-500" />, title: "Hygienic Kitchen", desc: "Cooked in certified hygienic kitchens" },
  { icon: <Star className="w-7 h-7 text-amber-500" />, title: "Top Rated", desc: "4.8★ rated by over 10,000 happy customers" },
  { icon: <Truck className="w-7 h-7 text-amber-500" />, title: "Free Delivery", desc: "Free delivery on orders above ₹499" },
];

const specials = [
  { name: "Mutton Biryani", price: 360, img: "https://www.fremontbiryani.com/images/R0NMv9NSMKqyb1R9t9H0pMb61e6wvxh1Ca9U7IJu.jpg", badge: "Chef's Pick" },
  { name: "Paneer Tikka", price: 220, img: "https://suhana.com/cdn/shop/articles/paneer-tikka-2-1.png?v=1709544706", badge: "Bestseller" },
  { name: "Hyderabadi Biryani", price: 350, img: "https://zaikabites.com/wp-content/uploads/2025/07/unnamed-58-e1753324997126.png", badge: "Popular" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative h-[92vh] flex items-center justify-center text-white overflow-hidden"
        style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3">Welcome to</p>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-5 leading-tight drop-shadow-xl">
            Culinary<br />
            <span className="text-amber-400">Delights</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-xl mx-auto mb-8 leading-relaxed">
            Discover amazing dishes, reserve tables, and order your favourite meals — all in one place.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/order"
              className="px-8 py-3.5 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full shadow-lg transition-all text-sm md:text-base flex items-center gap-2"
            >
              Order Now <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/reservation"
              className="px-8 py-3.5 border-2 border-white text-white hover:bg-white hover:text-[#1f2b33] font-bold rounded-full transition-all text-sm md:text-base"
            >
              Book a Table
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 text-xs animate-bounce">
          <span>Scroll</span>
          <span>↓</span>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl border border-border hover:shadow-md transition-shadow bg-card">
              <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="font-bold text-[#1f2b33]">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Today's Specials */}
      <section className="py-16 bg-[#fdf8f2]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 font-semibold text-sm uppercase tracking-widest mb-2">Hand-picked for you</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2b33]">Today's Specials</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {specials.map((s) => (
              <div key={s.name} className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer">
                <img
                  src={s.img}
                  alt={s.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="bg-amber-400 text-[#1f2b33] text-xs font-bold px-3 py-1 rounded-full">{s.badge}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-white font-bold text-lg">{s.name}</p>
                    <p className="text-amber-400 font-semibold">₹{s.price}</p>
                  </div>
                  <Link
                    to="/order"
                    className="bg-amber-400 hover:bg-amber-500 text-[#1f2b33] text-xs font-bold px-3 py-2 rounded-full transition-colors"
                  >
                    Order
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/menu"
              className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:underline"
            >
              View full menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-amber-500 font-semibold text-sm uppercase tracking-widest mb-2">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1f2b33] mb-5">About Culinary Delights</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Culinary Delights is your one-stop destination for exploring delicious cuisines, booking restaurant tables,
              and ordering food online. We connect food lovers with the best restaurant to deliver taste, quality, and
              happiness at your doorstep.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              With a team of passionate chefs and warm-hearted staff, we craft every dish with love and serve every
              guest with a smile. Whether you're dining in or ordering online, we ensure every experience is
              unforgettable.
            </p>
            <div className="flex gap-8 mt-4">
              {[["10K+", "Happy Customers"], ["50+", "Menu Items"], ["4.8★", "Average Rating"]].map(([num, label]) => (
                <div key={label} className="text-center">
                  <p className="text-2xl font-extrabold text-amber-500">{num}</p>
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {galleryImgs.slice(0, 4).map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                className="w-full h-36 object-cover rounded-xl shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-[#1f2b33]/80" />
        <div className="relative z-10 max-w-xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready for a Memorable Meal?</h2>
          <p className="text-gray-300 mb-8">Reserve your table now or explore our menu and order from home.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/reservation" className="px-8 py-3 bg-amber-400 hover:bg-amber-500 text-[#1f2b33] font-bold rounded-full transition-colors">
              Reserve a Table
            </Link>
            <Link to="/order" className="px-8 py-3 border-2 border-white hover:bg-white hover:text-[#1f2b33] font-bold rounded-full transition-all">
              Order Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

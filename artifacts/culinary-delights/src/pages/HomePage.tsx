import { Link } from "wouter";
import { Star, Clock, Truck, ShieldCheck, ChevronRight, Leaf, ChefHat, Award } from "lucide-react";
import { menuImgSrc } from "@/utils/imgSrc";

const heroImg = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80";

const features = [
  { icon: <Clock className="w-6 h-6 text-amber-500" />, title: "Fast Delivery", desc: "Delivered in 30 mins or less" },
  { icon: <ShieldCheck className="w-6 h-6 text-amber-500" />, title: "Hygienic Kitchen", desc: "Certified clean & safe" },
  { icon: <Star className="w-6 h-6 text-amber-500 fill-amber-500" />, title: "4.9★ Rated", desc: "10,000+ happy customers" },
  { icon: <Truck className="w-6 h-6 text-amber-500" />, title: "Free Delivery", desc: "On orders above ₹499" },
];

const specials = [
  { name: "Mutton Biryani", price: 360, img: "https://eastindianrecipes.net/wp-content/uploads/2020/12/Mutton-Biryani-recipe-Dum-1-683x1024.jpg", badge: "Chef's Pick", tag: "🔥 Most Ordered" },
  { name: "Paneer Tikka", price: 220, img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700&q=85", badge: "Bestseller", tag: "🌿 Veg Special" },
  { name: "Chicken Dum Biryani", price: 300, img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2012/10/chicken-dum-biryani-recipe-14.jpg", badge: "Popular", tag: "⭐ Award Winning" },
];

const categories = [
  { icon: "🥬", name: "Veg Starters", id: "vegstarters", color: "bg-green-50 border-green-100" },
  { icon: "🍗", name: "Non-Veg Starters", id: "nonvegstarters", color: "bg-red-50 border-red-100" },
  { icon: "🍚", name: "Biryanis", id: "vegbiryani", color: "bg-amber-50 border-amber-100" },
  { icon: "🍔", name: "Fast Food", id: "fastfoods", color: "bg-orange-50 border-orange-100" },
  { icon: "☕", name: "Beverages", id: "coffee", color: "bg-brown-50 border-brown-100" },
  { icon: "🍮", name: "Desserts", id: "desserts", color: "bg-pink-50 border-pink-100" },
];

const testimonials = [
  { name: "Ananya Reddy", review: "Best biryani in the city! The mutton biryani is absolutely divine.", rating: 5, avatar: "A" },
  { name: "Kiran Mehta", review: "Great food, quick delivery and amazing customer service. Highly recommended!", rating: 5, avatar: "K" },
  { name: "Priya Singh", review: "The rooftop table booking experience was romantic and the food was outstanding.", rating: 5, avatar: "P" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative h-[88vh] flex items-center justify-center text-white overflow-hidden"
        style={{ backgroundImage: `url(${heroImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-amber-300 uppercase">
            <ChefHat className="w-3.5 h-3.5" /> Authentic Flavours Since 2008
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-5 leading-tight drop-shadow-xl">
            Culinary<br />
            <span className="text-amber-400">Delights</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-xl mx-auto mb-8 leading-relaxed">
            Authentic Indian cuisine — crafted with love, delivered fresh, or savoured at our restaurant.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/order"
              className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-extrabold rounded-full shadow-xl transition-all hover:shadow-amber-400/30 hover:scale-105 text-sm sm:text-base flex items-center gap-2"
            >
              Order Now <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/reservation"
              className="px-8 py-3.5 border-2 border-white/70 text-white hover:bg-white hover:text-[#1a2530] font-extrabold rounded-full transition-all text-sm sm:text-base backdrop-blur-sm"
            >
              Book a Table
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 mt-10 text-xs text-white/70">
            {["4.9★ on Google", "10K+ Orders", "Free Delivery ₹499+"].map((t) => (
              <span key={t} className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-amber-400" />{t}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/40 text-xs flex flex-col items-center gap-1">
          <span>Scroll</span><span>↓</span>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center text-center gap-2 p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">{f.icon}</div>
              <h3 className="font-bold text-[#1a2530] text-sm">{f.title}</h3>
              <p className="text-xs text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category quick-access */}
      <section className="py-12 bg-[#f7f3ee]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-1">What Are You Craving?</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a2530]">Browse by Category</h2>
            </div>
            <Link to="/order" className="text-amber-600 text-xs font-semibold hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/order`}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border ${c.color} hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer`}
              >
                <span className="text-3xl">{c.icon}</span>
                <span className="text-xs font-semibold text-[#1a2530] text-center leading-tight">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Specials */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 font-bold text-xs uppercase tracking-widest mb-2">Hand-Picked For You</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a2530]">Today's Specials</h2>
            <p className="text-gray-500 text-sm mt-2">Our chefs' top picks for the day</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {specials.map((s) => (
              <div key={s.name} className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer">
                <img
                  src={menuImgSrc(s.img)} alt={s.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="bg-amber-400 text-[#1a2530] text-xs font-extrabold px-3 py-1 rounded-full">{s.badge}</span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">{s.tag}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-white font-extrabold text-lg leading-tight">{s.name}</p>
                    <p className="text-amber-400 font-bold">₹{s.price}</p>
                  </div>
                  <Link
                    to="/order"
                    className="bg-amber-400 hover:bg-amber-300 text-[#1a2530] text-xs font-extrabold px-4 py-2 rounded-full transition-colors shadow-lg"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-amber-400 text-amber-600 font-bold rounded-full hover:bg-amber-400 hover:text-[#1a2530] transition-all"
            >
              View Full Menu <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-14 bg-[#f7f3ee]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-3">
            {[
              "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/chicken-biryani-recipe.jpg",
              "https://pipingpotcurry.com/wp-content/uploads/2022/10/Tandoori-Mushroom-Tikka-Air-Fryer-indian-recipe-Piping-Pot-Curry-720x720.jpg",
              "https://eastindianrecipes.net/wp-content/uploads/2020/12/Mutton-Biryani-recipe-Dum-1-683x1024.jpg",
              "https://www.vegrecipesofindia.com/wp-content/uploads/2015/03/paneer-biryani-recipe28.jpg",
            ].map((src, i) => (
              <img key={i} src={src} alt="food" className={`w-full h-36 object-cover rounded-2xl shadow-md ${i % 2 === 1 ? "mt-5" : ""}`} />
            ))}
          </div>
          <div>
            <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-2">Our Story</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530] mb-4 leading-tight">
              16 Years of Crafting <br /> Unforgettable Meals
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Culinary Delights was born from a passion for authentic Indian cuisine. From a humble kitchen in 2008 to a beloved dining destination — our journey has been flavoured with love, tradition, and thousands of smiling guests.
            </p>
            <div className="flex gap-6 mb-6">
              {[["10K+", "Customers"], ["50+", "Menu Items"], ["4.9★", "Rating"], ["25+", "Awards"]].map(([n, l]) => (
                <div key={l} className="text-center">
                  <p className="text-xl font-extrabold text-amber-500">{n}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a2530] hover:bg-black text-white font-bold rounded-full transition-colors">
              Our Full Story <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mb-2">What Our Guests Say</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530]">Customer Reviews</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#f7f3ee] rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.review}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center text-[#1a2530] font-extrabold text-sm">
                    {t.avatar}
                  </div>
                  <p className="font-bold text-sm text-[#1a2530]">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2530]/90 to-[#2b4a42]/90" />
        <div className="relative z-10 max-w-xl mx-auto px-4">
          <Award className="w-10 h-10 text-amber-400 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">Ready for a Memorable Meal?</h2>
          <p className="text-gray-300 mb-8 text-sm leading-relaxed">
            Reserve your table for a premium dining experience or order from our menu and enjoy restaurant-quality food at home.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/reservation" className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-extrabold rounded-full transition-all shadow-lg">
              Reserve a Table
            </Link>
            <Link to="/order" className="px-8 py-3.5 border-2 border-white/60 hover:bg-white hover:text-[#1a2530] font-extrabold rounded-full transition-all">
              Order Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

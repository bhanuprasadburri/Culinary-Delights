import { Link } from "wouter";
import { ChefHat, Heart, Leaf, Star, Trophy, Users, Clock, Award } from "lucide-react";

const chefs = [
  { name: "Arjun Mehta", role: "Executive Chef", img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=85", specialty: "North Indian Cuisine", exp: "18 yrs" },
  { name: "Priya Nair", role: "Pastry Chef", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=500&q=85", specialty: "Desserts & Baking", exp: "12 yrs" },
  { name: "Rahul Sharma", role: "Head of Biryanis", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&q=85", specialty: "Dum Biryani", exp: "15 yrs" },
  { name: "Sunita Rao", role: "Beverage Director", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=85", specialty: "Cocktails & Mocktails", exp: "10 yrs" },
];

const values = [
  { icon: <Heart className="w-6 h-6 text-red-500" />, title: "Cooked with Love", desc: "Every dish is prepared with passion and care, using recipes perfected over generations." },
  { icon: <Leaf className="w-6 h-6 text-green-500" />, title: "Fresh & Local", desc: "We source seasonal, locally grown ingredients to ensure quality and support our community." },
  { icon: <Star className="w-6 h-6 text-amber-500" />, title: "Excellence First", desc: "From prep to plating, we maintain the highest standards in taste and presentation." },
  { icon: <Users className="w-6 h-6 text-blue-500" />, title: "Community Driven", desc: "We believe dining is more than food — it's connection, celebration, and belonging." },
];

const milestones = [
  { year: "2008", event: "Founded in a small Mumbai kitchen with 5 signature dishes" },
  { year: "2012", event: "Expanded to our first full-scale restaurant with 60 seats" },
  { year: "2016", event: "Awarded 'Best Biryani in the City' by Food & Travel Magazine" },
  { year: "2019", event: "Launched online ordering & home delivery service" },
  { year: "2022", event: "Crossed 1 lakh happy customers milestone" },
  { year: "2024", event: "Opened premium rooftop dining experience" },
];

const awards = [
  { icon: <Trophy className="w-8 h-8 text-amber-400" />, title: "Best Restaurant 2023", org: "City Food Awards" },
  { icon: <Award className="w-8 h-8 text-amber-400" />, title: "Top 10 Biryanis", org: "Food & Travel India" },
  { icon: <Star className="w-8 h-8 text-amber-400 fill-amber-400" />, title: "4.9★ Rating", org: "Google Reviews (5K+)" },
  { icon: <ChefHat className="w-8 h-8 text-amber-400" />, title: "Chef of the Year", org: "Arjun Mehta, 2022" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f7f3ee]">
      {/* Hero */}
      <section
        className="relative h-72 flex items-end pb-10 px-4"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80')",
          backgroundSize: "cover", backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">Our Story</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">About Us</h1>
          <p className="text-gray-300 mt-2 max-w-xl">Where every meal is a memory and every guest is family.</p>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-gradient-to-r from-[#1a2530] to-[#2b4a42]">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Users className="w-5 h-5 text-amber-400" />, num: "10K+", label: "Happy Customers" },
            { icon: <ChefHat className="w-5 h-5 text-amber-400" />, num: "15+", label: "Expert Chefs" },
            { icon: <Clock className="w-5 h-5 text-amber-400" />, num: "16 yrs", label: "Of Excellence" },
            { icon: <Trophy className="w-5 h-5 text-amber-400" />, num: "25+", label: "Awards Won" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              {s.icon}
              <div>
                <p className="text-white font-extrabold text-xl leading-none">{s.num}</p>
                <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Story section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-2">Who We Are</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530] mb-5 leading-tight">
              A Journey of Flavour, <br />Started with Passion
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Culinary Delights was born in 2008 from a simple dream — to bring authentic, soulful Indian food to every table. What started as a small kitchen in Mumbai has grown into a celebrated dining destination, beloved by thousands of food lovers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our chefs blend traditional family recipes with modern techniques, creating dishes that honour our culinary heritage while delighting contemporary palates. From fragrant Hyderabadi biryanis to melt-in-your-mouth paneer tikkas, every dish carries a story.
            </p>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all shadow-md"
            >
              Explore Our Menu →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=90",
              "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700&q=90",
              "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700&q=90",
              "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=90",
            ].map((src, i) => (
              <img
                key={i} src={src} alt="Our food"
                className={`w-full object-cover rounded-2xl shadow-md ${i % 2 === 1 ? "mt-4" : ""}`}
                style={{ height: "160px" }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#f7f3ee]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-2">What We Stand For</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530]">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
                  {v.icon}
                </div>
                <h3 className="font-bold text-[#1a2530] mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-2">The People Behind The Magic</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530]">Meet Our Chefs</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {chefs.map((c) => (
              <div key={c.name} className="bg-[#f7f3ee] rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group">
                <div className="relative overflow-hidden h-52">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-4">
                  <h3 className="font-extrabold text-[#1a2530]">{c.name}</h3>
                  <p className="text-amber-500 text-xs font-semibold mt-0.5">{c.role}</p>
                  <p className="text-gray-400 text-xs mt-2">{c.specialty} • {c.exp} exp.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-[#f7f3ee]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-2">How Far We've Come</p>
            <h2 className="text-3xl font-extrabold text-[#1a2530]">Our Journey</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-amber-200 top-0 bottom-0 hidden md:block" />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex items-center gap-4 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 inline-block text-left md:max-w-xs">
                      <p className="text-amber-500 font-extrabold text-lg">{m.year}</p>
                      <p className="text-sm text-gray-600 mt-1 leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-10 h-10 rounded-full bg-amber-400 border-4 border-white shadow-md flex-shrink-0 items-center justify-center z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#1a2530]" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 bg-gradient-to-br from-[#1a2530] to-[#2b4a42] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-2">Recognition</p>
            <h2 className="text-3xl font-extrabold">Awards & Accolades</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((a) => (
              <div key={a.title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/15 text-center hover:bg-white/15 transition-colors">
                <div className="flex justify-center mb-3">{a.icon}</div>
                <h3 className="font-bold text-lg">{a.title}</h3>
                <p className="text-gray-400 text-sm mt-1">{a.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-[#1a2530] mb-3">Come Dine With Us</h2>
          <p className="text-gray-500 mb-8">Experience the magic of Culinary Delights — at our restaurant or at your doorstep.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/reservation" className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-[#1a2530] font-bold rounded-full transition-all shadow-md">
              Reserve a Table
            </Link>
            <Link to="/order" className="px-8 py-3.5 border-2 border-[#1a2530] text-[#1a2530] hover:bg-[#1a2530] hover:text-white font-bold rounded-full transition-all">
              Order Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

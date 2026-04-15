/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cake, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  ChevronRight, 
  Menu, 
  X,
  ArrowUpRight,
  Truck,
  ShoppingBag,
  ExternalLink
} from "lucide-react";

// Helper for the prompt interaction
const sendPrompt = (text: string) => {
  console.log("Prompt sent:", text);
  // In a real AI Studio environment, this might trigger an agent action
};

const MENU_ITEMS = [
  { 
    id: 1, 
    cat: "cakes", 
    icon: "🎂", 
    name: "Classic Black Forest", 
    desc: "Layers of chocolate sponge with fresh cream and cherries", 
    price: "From ₹350" 
  },
  { 
    id: 2, 
    cat: "cakes", 
    icon: "🍰", 
    name: "Butterscotch Delight", 
    desc: "Caramel-infused sponge with crunchy praline topping", 
    price: "From ₹300" 
  },
  { 
    id: 3, 
    cat: "cakes", 
    icon: "🍫", 
    name: "Chocolate Truffle", 
    desc: "Rich dark chocolate ganache on a moist sponge base", 
    price: "From ₹380" 
  },
  { 
    id: 4, 
    cat: "bakery", 
    icon: "🥐", 
    name: "Butter Croissant", 
    desc: "Flaky, golden and buttery — baked fresh every evening", 
    price: "₹60" 
  },
  { 
    id: 5, 
    cat: "bakery", 
    icon: "🍞", 
    name: "Artisan Bread Loaf", 
    desc: "Sourdough-style loaf with a crisp crust and soft crumb", 
    price: "₹120" 
  },
  { 
    id: 6, 
    cat: "custom", 
    icon: "✨", 
    name: "Custom Celebration Cake", 
    desc: "Design your own — theme, flavour, and size of your choice", 
    price: "Price on request" 
  },
];

const REVIEWS = [
  {
    id: 1,
    initials: "PR",
    name: "Priya R.",
    date: "2 weeks ago",
    stars: 5,
    text: "Ordered a custom birthday cake — it was absolutely stunning and tasted even better. Highly recommend for special occasions!",
    color: "bg-[#FAC775] text-[#633806]"
  },
  {
    id: 2,
    initials: "KM",
    name: "Karthik M.",
    date: "1 month ago",
    stars: 4,
    text: "Great quality bakery items. The croissants are flaky and fresh. The black forest cake is my family's favourite. Delivery was prompt too.",
    color: "bg-[#B5D4F4] text-[#0C447C]"
  },
  {
    id: 3,
    initials: "SL",
    name: "Sneha L.",
    date: "3 weeks ago",
    stars: 5,
    text: "Best cake shop in Anna Nagar! The packaging is neat and the flavours are authentic. Will definitely order again.",
    color: "bg-[#9FE1CB] text-[#085041]"
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("all");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredMenu = activeTab === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.cat === activeTab);

  return (
    <div className="min-h-screen bg-bg-primary font-sans text-text-primary">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-bg-primary/80 backdrop-blur-md border-b border-border-subtle md:px-12">
        <div className="text-xl font-bold font-serif tracking-tight">
          Chef <span className="italic font-normal text-brand">In A Box</span>
        </div>
        
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li><a href="#menu" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Menu</a></li>
          <li><a href="#reviews" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Reviews</a></li>
          <li><a href="#contact" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Contact</a></li>
        </ul>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => sendPrompt("Help me place an order at Chef In A Box")}
            className="hidden sm:flex items-center gap-2 px-5 py-2 bg-brand text-white rounded-pill text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Order Now <ArrowUpRight size={14} />
          </button>
          
          <button 
            className="md:hidden p-2 text-text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg-primary pt-24 px-6 md:hidden"
          >
            <ul className="flex flex-col gap-6 list-none text-center">
              <li><a href="#menu" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Menu</a></li>
              <li><a href="#reviews" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Reviews</a></li>
              <li><a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif">Contact</a></li>
              <li className="pt-4">
                <button 
                  onClick={() => {
                    sendPrompt("Help me place an order at Chef In A Box");
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-4 bg-brand text-white rounded-pill text-lg font-medium"
                >
                  Order Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-20">
          <div className="text-[11px] font-medium uppercase tracking-[0.15em] text-brand mb-4">
            Bakery & Cake Shop · Anna Nagar, Trichy
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-balance">
            Baked with love,<br />
            <span className="italic font-normal text-brand">boxed with care</span>
          </h1>
          <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-md mb-10">
            Artisan cakes and freshly baked treats delivered to your door. Celebrations made sweeter since day one.
          </p>
          
          <div className="flex flex-wrap gap-4 items-center mb-10">
            <button 
              onClick={() => sendPrompt("What cakes does Chef In A Box offer?")}
              className="px-7 py-3 bg-brand text-white rounded-pill text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Explore Menu <ArrowUpRight size={16} />
            </button>
            <button 
              onClick={() => sendPrompt("How do I order a custom cake from Chef In A Box?")}
              className="px-7 py-3 border border-border-subtle rounded-pill text-sm font-medium hover:bg-bg-secondary transition-colors"
            >
              Custom Orders
            </button>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-muted rounded-pill text-sm font-medium text-[#633806] w-fit">
            <div className="flex items-center gap-1">
              <Star size={14} fill="#EF9F27" className="text-[#EF9F27]" />
              <span>4.3</span>
            </div>
            <span className="opacity-30">|</span>
            <span>39 reviews</span>
            <span className="opacity-30">|</span>
            <span>₹200–400</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center justify-center bg-[#F5E6D8] relative overflow-hidden">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            <div className="text-9xl mb-4">🎂</div>
            <div className="text-sm font-medium text-[#993C1D] uppercase tracking-widest">Handcrafted every day</div>
          </motion.div>
          {/* Decorative elements */}
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Info Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-border-subtle">
        <div className="p-6 border-r border-border-subtle">
          <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Status</div>
          <div className="text-sm font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E24B4A]" /> Opens at 4:30 PM
          </div>
        </div>
        <div className="p-6 md:border-r border-border-subtle">
          <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Delivery</div>
          <div className="text-sm font-medium">Takeaway & Delivery</div>
        </div>
        <div className="p-6 border-r border-border-subtle">
          <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Price range</div>
          <div className="text-sm font-medium">₹200 – ₹400 / person</div>
        </div>
        <div className="p-6">
          <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Call us</div>
          <div className="text-sm font-medium">081487 73918</div>
        </div>
      </div>

      {/* Menu Section */}
      <section id="menu" className="px-6 py-20 md:px-12 lg:px-20">
        <h2 className="text-4xl font-bold mb-2">Our Menu</h2>
        <p className="text-text-secondary text-sm mb-10">Freshly prepared daily — available from 4:30 PM</p>

        <div className="flex flex-wrap gap-2 mb-12">
          {["all", "cakes", "bakery", "custom"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-pill text-sm font-medium transition-all border ${
                activeTab === tab 
                  ? "bg-brand text-white border-brand" 
                  : "bg-transparent text-text-secondary border-border-subtle hover:border-text-tertiary"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group border border-border-subtle rounded-2xl overflow-hidden bg-white hover:shadow-xl hover:shadow-brand/5 transition-all duration-300"
              >
                <div className="h-40 bg-[#F5E6D8] flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-base font-bold mb-1">{item.name}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-4">{item.desc}</p>
                  <div className="text-sm font-bold text-brand">{item.price}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="mx-6 md:mx-12 lg:mx-20 px-6 py-20 md:px-12 bg-bg-secondary rounded-3xl">
        <h2 className="text-4xl font-bold mb-2">What people say</h2>
        <p className="text-text-secondary text-sm mb-12 flex items-center gap-2">
          <Star size={14} fill="#EF9F27" className="text-[#EF9F27]" /> 4.3 average · 39 reviews on Google Maps
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.id} className="p-8 bg-bg-primary border border-border-subtle rounded-2xl shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${review.color}`}>
                  {review.initials}
                </div>
                <div>
                  <div className="text-sm font-bold">{review.name}</div>
                  <div className="text-[10px] text-text-tertiary uppercase tracking-wider">{review.date}</div>
                </div>
              </div>
              <div className="flex gap-1 mb-4 text-[#EF9F27]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < review.stars ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed italic">"{review.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-24 md:px-12 lg:px-20">
        <h2 className="text-4xl font-bold mb-2">Find us</h2>
        <p className="text-text-secondary text-sm mb-16">Come in or call ahead — we love to hear from you</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-brand-muted flex items-center justify-center text-lg shrink-0">📍</div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Address</div>
                <div className="text-sm leading-relaxed">Sivaprakasam Salai, Anna Nagar, Tennur, Tiruchirappalli, TN 620017</div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-brand-muted flex items-center justify-center text-lg shrink-0">📞</div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Phone</div>
                <div className="text-sm">081487 73918</div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-brand-muted flex items-center justify-center text-lg shrink-0">🕐</div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Hours</div>
                <div className="text-sm">Opens 4:30 PM daily</div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-brand-muted flex items-center justify-center text-lg shrink-0">🚚</div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-text-tertiary mb-1">Services</div>
                <div className="text-sm">Takeaway & Home Delivery</div>
              </div>
            </div>
          </div>
          
          <a 
            href="https://maps.google.com/?q=Chef+In+A+Box+Anna+Nagar+Tiruchirappalli" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group block relative aspect-video lg:aspect-auto bg-[#EAF3DE] border border-border-subtle rounded-3xl overflow-hidden flex flex-col items-center justify-center gap-4 transition-all hover:shadow-lg"
          >
            <div className="text-5xl group-hover:scale-110 transition-transform duration-500">🗺️</div>
            <div className="text-base font-bold flex items-center gap-2">
              Open in Google Maps <ExternalLink size={16} />
            </div>
            <div className="text-[11px] text-text-secondary">Sivaprakasam Salai, Anna Nagar, Trichy</div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 md:px-12 lg:px-20 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-xl font-bold font-serif tracking-tight">
          Chef <span className="italic font-normal text-brand">In A Box</span>
        </div>
        <div className="text-xs text-text-tertiary">
          Bakery & Cake Shop · Tiruchirappalli · © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

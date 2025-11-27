
 "use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatIOffer from "../components/WhatIOffer";
import PricingSection from "../components/PricingSection";

export default function ServicesPage() {
  return (
    <div className="min-h-screen relative bg-gradient-to-b from-purple-50 to-white text-purple-900 overflow-hidden">
      {/* Floating background shapes for the whole page */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-200 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-10 px-6 relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gray-800 tracking-tight leading-snug">
          My Web Design Services 🌎
        </h1>
        <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-6 leading-relaxed">
          I create modern, responsive websites that help individuals and small businesses grow their online presence.
        </p>
        <Link
          href="/contact"
          className="inline-block px-10 py-4 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transform hover:-translate-y-1 transition-all duration-300"
        >
          Get in Touch ✨
        </Link>
      </section>

      <WhatIOffer />

      <PricingSection />

      {/* Pricing Section */}
<section className="relative py-10 px-6 z-10">
  <div className="relative z-10 max-w-6xl mx-auto text-center">
    <h2 className="text-5xl md:text-6xl font-extrabold mb-8 text-gray-800 tracking-tight leading-snug">
      Pricing Plans
    </h2>
    <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-12">
      Choose a plan that fits your needs. I create modern, responsive websites to help individuals and small businesses grow online.
    </p>

    <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
     {/* Pricing Cards */}
      {[
        { name: "Basic", price: "€400", desc: "Perfect for individuals or small personal projects. Includes a responsive website with up to 3 pages." },
        { name: "Standard", price: "€600", desc: "Ideal for small businesses. Up to 6 pages, responsive design, and basic SEO optimization." },
        { name: "Premium", price: "€900+", desc: "For growing businesses. Up to 10 pages, responsive design, advanced SEO, and custom features." },
      ].map((plan, idx) => (
        <div
          key={idx}
          className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-8 flex flex-col transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl border border-gray-200"
        >
          <h3 className="text-2xl font-bold mb-4 text-purple-700">{plan.name}</h3>
          <p className="text-gray-600 mb-6 flex-grow">{plan.desc}</p>
          <span className="text-3xl font-extrabold text-gray-800 mb-6">{plan.price}</span>
          <Link
            href="/contact"
            className="mt-auto inline-block px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transform hover:-translate-y-1 transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Process Section */}
<section className="py-20 px-6 z-10">
  <h2 className="text-2xl font-extrabold mb-10 text-gray-700 text-center">How It Works ⚙️</h2>
  <div className="max-w-5xl mx-auto grid sm:grid-cols-1 md:grid-cols-4 gap-8">
    {[
      { step: "1", title: "Discovery", desc: "We discuss your vision, goals, and content.", icon: "📝" },
      { step: "2", title: "Design", desc: "I create a custom layout based on your brand.", icon: "🎨" },
      { step: "3", title: "Development", desc: "I build your site with Next.js & Tailwind CSS.", icon: "💻" },
      { step: "4", title: "Launch", desc: "Your website goes live — ready to impress!", icon: "🚀" }
    ].map((item) => (
      <div
        key={item.step}
        className="p-6 bg-white/80 backdrop-blur-md rounded-3xl shadow-md hover:shadow-xl transition-transform duration-500 hover:-translate-y-2 flex flex-col items-center text-center"
      >
        <div className="text-5xl mb-4">{item.icon}</div>
        <div className="text-4xl font-bold text-purple-700 mb-2">{item.step}</div>
        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
        <p className="text-gray-600">{item.desc}</p>
      </div>
    ))}
  </div>
</section>

    <Footer />
    
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

export default function PricingSection() {
  const [openPlan, setOpenPlan] = useState(null);

  const plans = [
    {
      name: "Basic",
      price: "€400",
      short: "Perfect for individuals or small creative projects.",
      details: [
        "Up to 3 responsive pages",
        "Custom layout & design system",
        "Deployed with Vercel or Netlify",
        "Basic SEO setup (titles, meta tags)",
        "Email contact form integration",
      ],
    },
    {
      name: "Standard",
      price: "€600",
      short: "Ideal for small businesses or freelancers.",
      details: [
        "Up to 6 responsive pages",
        "Custom components and animations",
        "SEO-friendly structure and performance tuning",
        "Blog or portfolio integration",
        "Google Analytics setup",
      ],
    },
    {
      name: "Premium",
      price: "€900+",
      short: "For brands needing high-end design and flexibility.",
      details: [
        "Up to 10 pages or sections",
        "Advanced frontend animations and transitions",
        "Full SEO & accessibility optimization",
        "Performance audit and refinement",
        "Custom CMS integration (e.g. Sanity, Contentful)",
      ],
    },
  ];

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-snug">
          Pricing & Packages
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Choose the perfect plan for your next website project — all focused on modern, fast, and responsive frontend development.
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10">
        plans.map((plan, idx) ={">"} (
          <div
            key={idx}
            className={`relative bg-white/90 border border-gray-200 rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${
              openPlan === idx ? "ring-2 ring-gray-400" : ""
            }`}
          >git push origin main

            <div
              className="p-8 cursor-pointer"
              onClick={() => setOpenPlan(openPlan === idx ? null : idx)}
            >
              <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-4">{plan.short}</p>
              <span className="text-3xl font-extrabold mb-4 inline-block">
                {plan.price}
              </span>

              <div
                className={`transition-all duration-500 overflow-hidden ${
                  openPlan === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="text-left text-gray-700 mt-4 space-y-2">
                  {plan.details.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-green-600 mr-2">✔</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-200 p-6 text-center">
              <Link
                href="/contact"
                className="inline-block px-6 py-3 bg-black text-white font-medium rounded-xl shadow-md hover:bg-gray-800 transition-transform transform hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        ))
      </div>
    </section>
  );
}

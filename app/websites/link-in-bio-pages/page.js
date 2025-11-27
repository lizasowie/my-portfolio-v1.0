"use client";

import { ChevronDownIcon, ArrowTopRightOnSquareIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useState } from "react";

const templates = [
  {
    id: 1,
    title: "Navy Blue",
    short: "Clean and minimal with elegant navy tones.",
    //description:
      //"Perfect for creators and freelancers who want a soft, professional online presence. Includes a profile section, social buttons, and custom colors.",
    images: ["/link1a.png", "/link1b.png", "/link1c.png"],
    fiverr: "../../error",
    preview: "https://sokalinks.vercel.app/",
  },
  {
    id: 2,
    title: "Red & Black",
    short: "Bold and striking with vibrant red and deep black.",
    //description:
      //"Dynamic color transitions and interactive hover effects — great for content creators who want to stand out.",
    images: ["/link2a.png", "/link2b.png"],
    fiverr: "../../error",
    preview: "../../error",
  },
  {
    id: 3,
    title: "White Accent",
    short: "Bright and modern with subtle accent colors.",
    //description:
      //"This layout uses transparency and blur for a high-end feel, while keeping navigation simple and clean.",
    images: ["/link3a.png", "/link3b.png", "/link3c.png", "/link3d.png"],
    fiverr: "../../error",
    preview: "../../error",
  },
];

export default function ProjectsShowcase() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Hero for Websites */}
        <section className="text-center py-10 px-6 relative overflow-hidden bg-gradient-to-b from-purple-50 to-white">

  <div className="relative z-10">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-snug">
  <span className="from-gray-800">
    Examples for You!
  </span>{""}
  <span>🎨</span>
</h1>

    <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
      Choose from a variety of modern templates and preview your style. Feel free to <a 
    href="../../contact" 
    className="text-purple-600 font-semibold hover:underline"
  >
    message
  </a> me anytime via email to see more design options or to plan a custom template based on your own ideas.    </p>
  </div>
</section>


      {/* Templates Grid */}
<section className="max-w mx-auto px-6 py-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2">
  {templates.map((tpl) => (
    <div
      key={tpl.id}
      className="bg-white/60 backdrop-blur-md rounded-2xl shadow-md hover:shadow-lg transition-all border border-purple-100"
    >
      {/* Header */}
      <button
        onClick={() => toggle(tpl.id)}
        className="w-full flex flex-col items-center text-center px-6 py-4"
      >
        <h3 className="text-2xl font-semibold text-gray-800">{tpl.title}</h3>
        <p className="text-gray-500 mb-2">{tpl.short}</p>
        {/* Show only the first image initially */}
        <img
          src={tpl.images[0]}
          alt={`${tpl.title} preview`}
          className="w-full h-full object-cover object-top rounded-xl shadow transition-transform duration-300 hover:scale-105"
        />
        <ChevronDownIcon
          className={`w-6 h-6 text-purple-600 mt-2 transition-transform ${
            openId === tpl.id ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Expanded Content */}
      {openId === tpl.id && (
        <div className="px-6 pb-6 animate-fadeIn">
          <p className="text-gray-600 mb-4">{tpl.description}</p>

          {/* Image Gallery */}
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {tpl.images.map((img, index) => (
              <a
                key={index}
                href={img}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-64 md:h-72 bg-white/50 rounded-xl overflow-hidden flex items-center justify-center shadow hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={img}
                  alt={`${tpl.title} example ${index + 1}`}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </a>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={tpl.preview}
              target="_blank"
              className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:underline"
            >
              Preview <ArrowTopRightOnSquareIcon className="w-5 h-5" />
            </a>
            <a
              href={tpl.fiverr}
              target="_blank"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-700 transition"
            >
              Order on Fiverr <ShoppingCartIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </div>
  ))}
</section>


      {/* Footer */}
      <Footer />
    </div>
  );
}

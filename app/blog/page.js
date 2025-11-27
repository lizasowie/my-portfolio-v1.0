"use client";

import { CodeBracketIcon, ComputerDesktopIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export default function Blog() {
  const posts = [
    {
          id: 1,
          title: "Soccer",
          summary: "My 10+ year journey playing soccer in seven different clubs.",
          image: "/blog1.jpg",
          link: "/blog/1"
        },
        {
          id: 2,
          title: "Videography & Gaming",
          summary: "Cutting videos about gaming and vacation for fun.",
          image: "/blog2.jpg",
          link: "/blog/2"
        },
        {
          id: 3,
          title: "Aviation",
          summary: "Passionate about aviation and flying.",
          image: "/blog3.jpg",
          link: "/blog/3"
        },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white text-purple-900">
    
      {/* Navbar */}
      <Navbar />

      {/* Hero for Blog */}
<section className="text-center py-10 px-6 relative overflow-hidden bg-gradient-to-b from-purple-50 to-white">
  {/* Subtle background shapes */}
  <div className="absolute -top-24 -left-24 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-200 rounded-full opacity-15 blur-3xl animate-pulse-slow"></div>

  <div className="relative z-10">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gray-800 tracking-tight leading-snug">
      Dive Into My World🌎
    </h1>
    <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-6 leading-relaxed">
      Explore stories, tips, and projects about web development, design, and my personal journey.
    </p>
  </div>
</section>


      {/* Blog Cards */}
      <section className="py-8 px-8 max-w-6xl mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col bg-purple-100/70 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="relative overflow-hidden rounded-t-2xl">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Optional: kleiner weißer Overlay unten für Text */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white/80 to-transparent p-4">
                <h2 className="text-xl font-bold text-gray-800">{post.title}</h2>
              </div>
            </div>

            <div className="p-6 flex flex-col">
              <p className="text-gray-800 flex-grow">{post.summary}</p>
              <a
                href={`/blog/${post.id}`}
                className="mt-4 inline-block text-purple-600 font-semibold hover:underline"
              >
                Read more →
              </a>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}
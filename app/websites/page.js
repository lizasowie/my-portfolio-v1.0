"use client";

import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next"

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Link-in-Bio Page",
      description:
        "The showcase of all your important links, projects and social connections in one beautiful, easy-to-shape place.",
      image: "/link1a.png",
      link: "/websites/link-in-bio-pages",
      tags: ["Next.js", "Tailwind", "Design"]
    },
    {
      id: 2,
      title: "Personal Portfolio",
      description:
        "Comming soon...",
      image: "/error_comingsoon.png",
      link: "websites/portpolio-pages",
      tags: ["Portfolio", "Next.js", "Personal Branding"]
    },
    {
      id: 3,
      title: "Business Landing Page",
      description:
        "Comming soon...",
      image: "/error_comingsoon.png",
      link: "websites/business-landing-pages",
      tags: ["React", "UI/UX", "SEO"]
    },
    
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <Navbar />

      {/* Hero for Websites */}
        <section className="text-center py-10 px-6 relative overflow-hidden bg-gradient-to-b from-purple-50 to-white">

  <div className="relative z-10">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-snug">
  <span className="from-gray-800">
    Websites for your Brand
  </span>{""}
  <span>🚀</span>
</h1>

    <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
      From simple landing pages to full portfolio and business websites.  
      I design and develop your personal modern, responsive, and high-performing web experiences.     </p>
  </div>
</section>



      {/* Projects Grid */}
      <section className="px-10 pt-5 pb-15 grid gap-12 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className="relative group bg-white/70 backdrop-blur-lg rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-white/20"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2 text-gray-900 group-hover:text-purple-700 transition">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-purple-600 font-semibold hover:underline"
              >
                Visit Project
                <ArrowUpRightIcon className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* Process Section */}
<section className="py-5 px-10 z-10">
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

      {/* Footer */}
      <Footer />
    </div>
  );
}

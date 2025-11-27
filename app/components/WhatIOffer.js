"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Modern Portfolio Website",
      desc: "A personal portfolio site built with Next.js and Tailwind, focusing on minimalism and storytelling.",
      image: "/projects/portfolio.jpg",
      link: "#",
    },
    {
      title: "Creative Photography Gallery",
      desc: "A responsive gallery layout with smooth hover animations and a lightbox for better photo presentation.",
      image: "/projects/gallery.jpg",
      link: "#",
    },
    {
      title: "Small Business Website",
      desc: "A website design for a boutique business with custom color palette and SEO-friendly structure.",
      image: "/projects/business.jpg",
      link: "#",
    },
  ];

  return (
    
    
    <section className="relative bg-neutral-50 text-neutral-900">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Projects Section 
        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          What I Build & Offer
        </h2>
        <p className="text-lg text-neutral-600 max-w-2xl mx-auto mb-14">
          I design and develop custom, fast, and elegant websites — from creative portfolios to business pages.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="relative w-full h-56">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.desc}</p>
                <Link
                  href={project.link}
                  className="text-sm font-semibold text-gray-800 hover:underline"
                >
                  View Project →
                </Link>
              </div>
            </div>
          ))}
        </div>
        */}

        {/* Offerings */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold mb-6">What I Offer</h3>
          <ul className="flex flex-wrap justify-center gap-6 text-gray-700 text-lg">
            <li className="bg-white px-5 py-3 rounded-full shadow-sm hover:shadow-md transition">
              ✨ Custom Frontend Design
            </li>
            <li className="bg-white px-5 py-3 rounded-full shadow-sm hover:shadow-md transition">
              📱 Fully Responsive Layouts
            </li>
            <li className="bg-white px-5 py-3 rounded-full shadow-sm hover:shadow-md transition">
              ⚡ Performance Optimization
            </li>
            <li className="bg-white px-5 py-3 rounded-full shadow-sm hover:shadow-md transition">
              🧭 UX/UI Focused Design
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

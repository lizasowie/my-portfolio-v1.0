"use client";

import { CodeBracketIcon, ComputerDesktopIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const posts = [
  {
    id: "1",
    title: "My First Post",
    summary: "This is a short summary of my first blog post.",
    image: "/blog1.jpg",
    link: "/blog/1"
  },
  {
    id: "2",
    title: "Learning Next.js",
    summary: "Tips and tricks for building apps with Next.js.",
    image: "/blog2.jpg",
    link: "/blog/2"
  },
  {
    id: "3",
    title: "Tailwind is Awesome",
    summary: "Why Tailwind CSS makes styling fast and fun.",
    image: "/blog3.jpg",
    link: "/blog/3"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white relative overflow-hidden">

      <Navbar /> {/* Navbar einfügen */}

      {/* Hero Section */}
        <section className="text-center py-28 px-6 bg-gradient-to-b from-purple-100 to-white relative overflow-hidden">
          {/* Floating background shapes */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-300 rounded-full opacity-30 animate-pulse-slow"></div>
          <div className="absolute -bottom-15 -right-20 w-96 h-96 bg-purple-300 rounded-full opacity-30 animate-pulse-slow"></div>

      {/*  Profile Image */}
      <div className="relative z-10">
        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-44 h-44 rounded-full mx-auto mb-6 border-4 border-purple-600 shadow-2xl transform hover:scale-105 transition-transform duration-500"
        />
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-800">
          Hey, Friends! 👋
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 leading-relaxed">
          I'm Liza. Building modern, responsive websites and web applications with React, Next.js, and Tailwind CSS.
        </p>
      </div>
        </section>


      {/* About Me Section */}
      <section id="about" className=" px-8 py-15 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(167,139,250,0.25),transparent_60%)]"></div>
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">About Me</h3>
          <p className="text-gray-600 mb-4">
            I’m a business informatics student at the University of Hamburg. Passionate about creating modern, user-friendly, and visually appealing web applications.
            I love learning new technologies and improving my skills with any kind of project.
          </p>
          <p className="text-gray-600 mb-8">
            My focus is on frontend development, but I also enjoy working on full-stack projects. I aim to build
            websites for individuals and small businesses that help them establish a strong online presence.
          </p>

          {/* Skills Icons */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <CodeBracketIcon className="w-12 h-12 text-purple-900 mb-2"/>
              <p className="text-gray-700 font-medium">Frontend Dev</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <ComputerDesktopIcon className="w-12 h-12 text-purple-900 mb-2"/>
              <p className="text-gray-700 font-medium">Custom</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl shadow hover:shadow-lg transition">
              <SparklesIcon className="w-12 h-12 text-purple-900 mb-2"/>
              <p className="text-gray-700 font-medium">UI/UX Design</p>
            </div>
          </div>
        </div>
      </section>

            {/* Blog Teaser Section */}
<section className="px-8 bg-white">
  <div className="max-w-6xl mx-auto">
    <h3 className="text-3xl text-center font-bold text-gray-800 mb-6">My latest blog posts</h3>

    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-">
      {[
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
        }
      ].map((post) => (
        <div
          key={post.id}
          className="bg-purple-100/70 rounded-2xl shadow-lg hover:shadow-2xl transition p-6 backdrop-blur-sm flex flex-col"
        >
          <img
            src={post.image}
            alt={post.title}
            className="rounded-xl mb-4 object-cover h-48 w-full"
          />
          <h4 className="text-xl font-semibold mb-2 text-gray-800">{post.title}</h4>
          <p className="text-gray-600 mb-4 flex-grow">{post.summary}</p>
          <a
            href={post.link}
            className="mt-auto text-purple-600 font-semibold hover:underline inline-block"
          >
            Read more →
          </a>
        </div>
      ))}
    </div>
  </div>
</section>

    <Footer />
        
    </div>
  );
}

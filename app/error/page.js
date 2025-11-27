"use client";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function Upcoming() {
  return (
    
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white text-gray-800">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          Coming Soon 🚧
        </h1>
        <p className="text-lg text-gray-600 max-w-md">
          This page is currently under construction. Stay tuned for exciting updates!
        </p>
      </main>
    </div>
  );
}

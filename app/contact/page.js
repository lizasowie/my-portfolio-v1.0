"use client";

import { useForm, ValidationError } from "@formspree/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [state, handleSubmit] = useForm("myznpyrj");

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-purple-100 text-purple-900 relative">

      {/* Navbar */}
      <Navbar />

{/* Hero for Websites */}
        <section className="text-center py-10 pb-20 px-6 text-black relative overflow-hidden bg-gradient-to-b from-purple-50 to-white">

  <div className="relative z-10">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-snug">
  <span className="from-gray-800">
    Get in Touch 
  </span>{""}
  <span>✨</span>
</h1>

    <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-6 leading-relaxed">
      Explore stories, tips, and projects about web development, design, and my personal journey.     </p>
  </div>
</section>

      {/* Contact Form */}
      <section className="relative z-0 max-w-2xl mx-auto -mt-24 mb-24 px-6">
        {state.succeeded ? (
          <p className="text-gray-800 font-semibold text-center text-xl bg-white/70 backdrop-blur-md rounded-2xl shadow-md py-10">
            Thanks for your message! 😊
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 bg-white/70 backdrop-blur-md border border-purple-100 rounded-2xl shadow-xl p-8 sm:p-10"
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
              />
              <ValidationError prefix="Name" field="name" errors={state.errors} />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                required
                className="w-full px-4 py-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white/80"
              />
              <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transition transform hover:-translate-y-1"
            >
              Submit
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
"use client";

import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaTwitch } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  const socials = [
    { icon: <FaGithub />, link: "https://github.com/lizasowie" },
    { icon: <FaLinkedin />, link: "https://linkedin.com/in/lisa-sophie-kaisik-9b4873293/" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/liza.soka" },
    { icon: <FaTwitch />, link: "https://www.twitch.tv/lizasowie" },
  ];

  return (
    <footer className="bg-gradient-to-b from-purple-1000 via-white to-purple-100 mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-purple-700 mb-4">Connect with me</h2>
        <div className="flex justify-center gap-6 mb-6">
          {socials.map((social, index) => (
            <Link
              key={index}
              href={social.link}
              target="_blank"
              className="w-12 h-12 flex items-center justify-center bg-purple-100 text-purple-700 rounded-full shadow-lg transform transition-transform duration-300 hover:scale-110"
            >
              {social.icon}
            </Link>
          ))}
        </div>
        <p className="text-gray-600">© {new Date().getFullYear()} Lisa-Sophie Kaisik. All rights reserved.</p>
        <p className="text-gray-600">lizasoka.office@gmail.com</p>
      </div>
    </footer>
  );
}

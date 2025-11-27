"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    name: "Stylish T-Shirt",
    price: 25,
    image: "/shop-tshirt.jpg",
    description: "Soft cotton T-shirt in modern cut with subtle pastel tones.",
  },
  {
    id: 2,
    name: "Comfy Hoodie",
    price: 45,
    image: "/shop-hoodie.jpg",
    description: "Warm hoodie with smooth fleece inside — perfect for cozy days.",
  },
  {
    id: 3,
    name: "Minimal Cap",
    price: 20,
    image: "/shop-cap.jpg",
    description: "Light, breathable, and clean — your new go-to accessory.",
  },
];

export default function ShopPage() {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (product: any) => setCart([...cart, product]);
  const removeFromCart = (index: number) =>
    setCart(cart.filter((_, i) => i !== index));

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const handleOrder = () => {
    const orderDetails = cart
      .map((p) => `${p.name} - ${p.price}€`)
      .join("\n");
    const mailto = `mailto:deinshop@email.de?subject=Neue Bestellung&body=${encodeURIComponent(
      orderDetails + "\n\nGesamt: " + total + "€"
    )}`;
    window.location.href = mailto;
  };

  return (
    <div className="min-h-screen bg-white relative">
      <Navbar />

      {/* Hero */}
      <section className="text-center py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute -top-12 left-1/4 w-96 h-96 bg-purple-300 opacity-20 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-36 right-24 w-96 h-96 bg-purple-400 opacity-25 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-gray-900 tracking-tight">
            Liza’s Shop 🛍️
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            Discover unique, minimalistic and creative pieces — crafted with love and design passion.
          </p>
        </div>
      </section>

      {/* Produkte */}
      <section className="px-8 py-16 relative bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(167,139,250,0.13),transparent_70%)]"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-4xl font-extrabold text-purple-700 text-center mb-10 tracking-tight">
            Alle Produkte
          </h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-purple-200 rounded-3xl shadow-lg hover:shadow-2xl transition p-8 flex flex-col items-center"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-40 h-40 object-cover rounded-full mb-4 border-4 border-purple-300"
                />
                <h3 className="text-2xl font-bold text-gray-800 mb-2 text-center">
                  {product.name}
                </h3>
                <p className="text-gray-500 mb-3 text-center">{product.description}</p>
                <p className="text-xl font-extrabold text-purple-700 mb-4">
                  {product.price} €
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-auto bg-purple-700 text-white py-2 px-5 rounded-xl hover:bg-purple-800 transition font-semibold"
                >
                  In den Warenkorb
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warenkorb */}
      <section className="px-8 py-16 bg-gradient-to-b from-white to-purple-50 relative">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 relative z-10">
          <h2 className="text-4xl font-extrabold text-purple-700 mb-6 text-center tracking-tight">
            🛒 Dein Warenkorb
          </h2>
          {cart.length === 0 ? (
            <p className="text-gray-600 text-center">Dein Warenkorb ist leer.</p>
          ) : (
            <>
              <ul className="divide-y divide-gray-200 mb-6">
                {cart.map((item, index) => (
                  <li
                    key={`${item.id}-${index}`}
                    className="flex justify-between items-center py-3"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.price} €</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ❌
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between items-center font-bold text-lg text-gray-900">
                <span>Gesamt:</span>
                <span className="text-purple-700">{total} €</span>
              </div>
              <button
                onClick={handleOrder}
                className="w-full mt-6 bg-green-500 text-white font-bold py-3 rounded-xl hover:bg-green-600 transition"
              >
                Bestellung per E-Mail senden
              </button>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

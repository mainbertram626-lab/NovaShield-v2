import React from "react";

export default function NovaShieldSite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <h1 className="text-5xl font-bold mb-4">NovaShield</h1>
        <p className="text-xl text-gray-300 mb-6">
          Advanced AntiCheat for FiveM vRP Servers
        </p>
        <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-2xl text-lg shadow-lg">
          Get Started
        </button>
      </section>

      {/* Features */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Real-Time Detection",
            desc: "Instantly detects cheats, injections, and suspicious behavior.",
          },
          {
            title: "vRP Optimized",
            desc: "Built specifically for vRP frameworks with maximum compatibility.",
          },
          {
            title: "Lightweight & Fast",
            desc: "No lag. No performance drops. Fully optimized code.",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="bg-gray-900 p-6 rounded-2xl shadow-md hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
            <p className="text-gray-400">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-950 text-center">
        <h2 className="text-4xl font-bold mb-10">Pricing</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {/* Monthly Plan */}
          <div className="bg-gray-900 p-8 rounded-2xl w-72 shadow-lg">
            <h3 className="text-2xl mb-4">Monthly</h3>
            <p className="text-3xl font-bold mb-6">€20/mo</p>
            <ul className="text-gray-400 mb-6 space-y-2">
              <li>✔ Full AntiCheat Access</li>
              <li>✔ Automatic Updates</li>
              <li>✔ Discord Support</li>
            </ul>
            <button className="bg-purple-600 px-5 py-2 rounded-xl hover:bg-purple-700">
              Subscribe
            </button>
          </div>

          {/* Lifetime Plan */}
          <div className="bg-purple-700 p-8 rounded-2xl w-72 shadow-xl scale-105">
            <h3 className="text-2xl mb-4">Lifetime</h3>
            <p className="text-3xl font-bold mb-6">€80</p>
            <ul className="text-gray-200 mb-6 space-y-2">
              <li>✔ One-Time Payment</li>
              <li>✔ Lifetime Updates</li>
              <li>✔ Priority Support</li>
            </ul>
            <button className="bg-black px-5 py-2 rounded-xl hover:bg-gray-800">
              Buy Lifetime
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500">
        © {new Date().getFullYear()} NovaShield. All rights reserved.
      </footer>
    </div>
  );
}

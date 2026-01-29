import React from "react";
import { Coffee, Instagram, Twitter, Globe, Mail } from "lucide-react";

export default function ComingSoon() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden flex items-center justify-center px-6 text-[#f4efe6]">

      {/* BASE BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070403] via-[#120b07] to-[#24170f]" />

      {/* CENTER CHAI GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(201,162,77,0.18),_transparent_60%)]" />

      {/* GOLD AMBIENCE */}
      <div className="absolute -top-48 -right-48 w-[600px] h-[600px] bg-[#c9a24d]/20 rounded-full blur-[200px] animate-pulse" />
      <div className="absolute -bottom-48 -left-48 w-[600px] h-[600px] bg-[#7a5230]/20 rounded-full blur-[200px]" />

      {/* FLOATING STEAM PARTICLES */}
      <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle,_#c9a24d_1px,_transparent_1px)] bg-[length:40px_40px] animate-[float_25s_linear_infinite]" />

      {/* VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_55%,_rgba(0,0,0,0.9))]" />

      {/* CONTENT */}
      <section className="relative z-10 text-center max-w-4xl">

        {/* LOGO ICON */}
        <div className="flex justify-center mb-8">
          <div className="p-6 rounded-full bg-[#c9a24d]/10 border border-[#c9a24d]/30 backdrop-blur-md shadow-lg">
            <Coffee size={44} className="text-[#e0c37a]" />
          </div>
        </div>

        {/* BRAND NAME */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-[#e0c37a]">
          Chai Culture
        </h1>

        {/* TAGLINE */}
        <p className="mt-4 text-lg sm:text-xl italic text-[#f4efe6]/80">
          Brew the Royal Tradition
        </p>

        {/* DIVIDER */}
        <div className="w-28 h-px bg-gradient-to-r from-transparent via-[#c9a24d] to-transparent mx-auto my-8" />

        {/* DESCRIPTION */}
        <p className="text-[#d6cfc2] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-12">
          A premium instant chai tea premix inspired by royal Indian households.
          Deep aroma, rich flavor, and timeless warmth — crafted for modern chai lovers.
        </p>

        {/* LAUNCH TEXT */}
        <p className="uppercase tracking-[0.45em] text-xs sm:text-sm text-[#c9a24d] mb-10">
          Launching Soon
        </p>

        {/* EMAIL FORM */}
        <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-14">
          <div className="relative flex-1">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7a5230]"
            />
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full pl-11 pr-4 py-3 rounded-md bg-[#f4efe6] text-black outline-none focus:ring-2 focus:ring-[#c9a24d]"
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3 bg-[#c9a24d] text-black rounded-md font-medium transition-all duration-300 hover:bg-[#e0c37a] hover:tracking-wide shadow-lg shadow-[#c9a24d]/25"
          >
            Notify Me
          </button>
        </form>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-10 text-[#d6cfc2]">
          <a href="#" className="hover:text-[#c9a24d] transition">
            <Instagram size={20} />
          </a>
          <a href="#" className="hover:text-[#c9a24d] transition">
            <Twitter size={20} />
          </a>
          <a href="#" className="hover:text-[#c9a24d] transition">
            <Globe size={20} />
          </a>
        </div>

      </section>
    </main>
  );
}

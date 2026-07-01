import {
    FaInstagram,
    FaFacebookF,
    FaTwitter,
    FaLinkedinIn,
  } from "react-icons/fa";
  
  import GlassCard from "./GlassCard";
  
  export default function Footer() {
    return (
      <footer className="mt-20 pb-8">
        <GlassCard
          hover={false}
          className="rounded-3xl p-8 md:p-10"
        >
          <div className="grid md:grid-cols-4 gap-10">
  
            {/* Brand */}
            <div>
              <h2 className="font-[Sora] text-2xl font-bold">
                Martix
              </h2>
  
              <p className="text-white/60 mt-4 leading-relaxed">
                Premium fashion marketplace for modern lifestyles.
                Discover luxury collections, trending styles and
                exclusive deals.
              </p>
            </div>
  
            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">
                Quick Links
              </h3>
  
              <ul className="space-y-3 text-white/60">
                <li className="hover:text-cyan-300 cursor-pointer transition">
                  Home
                </li>
  
                <li className="hover:text-cyan-300 cursor-pointer transition">
                  Collections
                </li>
  
                <li className="hover:text-cyan-300 cursor-pointer transition">
                  Brands
                </li>
  
                <li className="hover:text-cyan-300 cursor-pointer transition">
                  Contact
                </li>
              </ul>
            </div>
  
            {/* Categories */}
            <div>
              <h3 className="font-semibold text-lg mb-4">
                Categories
              </h3>
  
              <ul className="space-y-3 text-white/60">
                <li>Men Fashion</li>
                <li>Women Fashion</li>
                <li>Streetwear</li>
                <li>Luxury Edition</li>
              </ul>
            </div>
  
            {/* Social */}
            <div>
              <h3 className="font-semibold text-lg mb-4">
                Follow Us
              </h3>
  
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition"
                >
                  <FaInstagram />
                </a>
  
                <a
                  href="#"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition"
                >
                  <FaFacebookF />
                </a>
  
                <a
                  href="#"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition"
                >
                  <FaTwitter />
                </a>
  
                <a
                  href="#"
                  className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
  
          </div>
  
          <div className="border-t border-white/10 mt-10 pt-6 text-center text-white/50 text-sm">
            © 2026 Martix. All Rights Reserved.
          </div>
        </GlassCard>
      </footer>
    );
  }
import React from "react";
import { Facebook, Instagram, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-zinc-900">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-white mb-4">
              RIVAL<span className="text-red-500">GYM</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Cairo's premier fitness destination. Transform your body, elevate
              your mind, and become the best version of yourself.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-zinc-900 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-zinc-900 hover:bg-red-600 rounded-xl flex items-center justify-center transition-colors group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Services", "Contact"].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(link.toLowerCase().replace(" ", ""))
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-gray-500 hover:text-red-500 transition-colors text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                <span className="text-gray-500 text-sm">
                  41 Othman Amin, Huckstep, El Nozha, Cairo
                </span>
              </li>
              <li>
                <a
                  href="tel:+201003527758"
                  className="flex items-center gap-3 text-gray-500 hover:text-red-500 transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-red-500" />
                  010 03527758
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © {currentYear} Rival Gym. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">Train Like A Rival™</p>
        </div>
      </div>
    </footer>
  );
}

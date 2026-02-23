"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/presets", label: "Nos Paniers" },
  { href: "/configurateur", label: "Configurateur" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-sage/20">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Leaf className="w-6 h-6 text-sage group-hover:rotate-12 transition-transform duration-300" />
          <span className="font-serif text-xl font-bold text-dark">
            Croc-ton-bouquet
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-dark/70 hover:text-sage transition-colors duration-200 font-medium"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/configurateur"
            className="bg-sage text-white px-5 py-2 rounded-full hover:bg-sage/90 transition-colors duration-200 font-medium"
          >
            Composer →
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-dark"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-sage/20 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-dark/70 hover:text-sage transition-colors py-2 font-medium"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/configurateur"
                className="bg-sage text-white px-5 py-2 rounded-full text-center hover:bg-sage/90 transition-colors font-medium mt-2"
                onClick={() => setOpen(false)}
              >
                Composer →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

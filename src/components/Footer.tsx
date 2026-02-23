import { Leaf, Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-cream/80 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-sage" />
              <span className="font-serif text-lg font-bold text-cream">
                Croc-ton-bouquet
              </span>
            </div>
            <p className="text-sm text-cream/60 leading-relaxed">
              Des bouquets comestibles composés avec amour, à partir de fruits
              et légumes frais de saison.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-bold text-cream mb-4">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-sm hover:text-sage transition-colors"
              >
                Accueil
              </Link>
              <Link
                href="/presets"
                className="text-sm hover:text-sage transition-colors"
              >
                Nos Paniers
              </Link>
              <Link
                href="/configurateur"
                className="text-sm hover:text-sage transition-colors"
              >
                Configurateur
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-cream mb-4">Contact</h4>
            <p className="text-sm text-cream/60">hello@croc-ton-bouquet.fr</p>
            <p className="text-sm text-cream/60 mt-1">Paris, France 🇫🇷</p>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-8 pt-8 text-center text-sm text-cream/40">
          <p className="flex items-center justify-center gap-1">
            © 2026 Croc-ton-bouquet — Fait avec{" "}
            <Heart className="w-3 h-3 text-terracotta fill-terracotta" /> en
            France
          </p>
        </div>
      </div>
    </footer>
  );
}

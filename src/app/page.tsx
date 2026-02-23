"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette, Truck } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const features = [
  {
    icon: Sparkles,
    title: "Frais & de saison",
    description:
      "Tous nos produits sont sélectionnés chaque matin auprès de producteurs locaux.",
  },
  {
    icon: Palette,
    title: "Sur-mesure",
    description:
      "Composez votre bouquet ou choisissez parmi nos créations signature.",
  },
  {
    icon: Truck,
    title: "Livré avec soin",
    description:
      "Emballage éco-responsable et livraison soignée pour un effet waouh garanti.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-sage/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-sage/10 text-sage px-4 py-1.5 rounded-full text-sm font-medium mb-6"
              >
                🌿 Artisanal & Éco-responsable
              </motion.div>

              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight mb-6">
                Des bouquets
                <br />
                <span className="text-sage">qu&apos;on croque</span>
                <br />
                avec plaisir
              </h1>

              <p className="text-dark/60 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
                Offrez un bouquet comestible unique, composé de fruits et
                légumes frais de saison. Le cadeau original qui se déguste.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/configurateur"
                  className="group flex items-center justify-center gap-2 bg-sage text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-sage/90 transition-all duration-300 hover:shadow-lg hover:shadow-sage/25"
                >
                  Composer mon bouquet
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/presets"
                  className="flex items-center justify-center gap-2 bg-white text-dark px-8 py-4 rounded-full text-lg font-medium border-2 border-sage/20 hover:border-sage/40 transition-all duration-300"
                >
                  Voir nos paniers
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-linear-to-br from-sage/20 to-terracotta/20 rounded-full" />
                <div className="absolute inset-4 bg-linear-to-br from-cream to-white rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="text-8xl mb-4"
                    >
                      🥗
                    </motion.div>
                    <div className="flex gap-3 justify-center text-4xl">
                      {["🍓", "🥕", "🍋", "🥦", "🍎"].map((emoji, i) => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -10, 0] }}
                          transition={{
                            duration: 2,
                            delay: i * 0.3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          {emoji}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-dark mb-4">
              Pourquoi Croc-ton-bouquet ?
            </h2>
            <p className="text-dark/60 text-lg max-w-2xl mx-auto">
              Parce qu&apos;un cadeau devrait être aussi bon que beau.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.15}>
                <div className="bg-cream/50 rounded-3xl p-8 text-center hover:bg-cream transition-colors duration-300 h-full">
                  <div className="w-14 h-14 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <feature.icon className="w-7 h-7 text-sage" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-dark mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-dark/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <div className="bg-linear-to-br from-sage to-sage/80 rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative">
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                  Prêt à croquer ?
                </h2>
                <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
                  Créez votre composition unique ou laissez-vous tenter par nos
                  paniers signature.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/configurateur"
                    className="group flex items-center justify-center gap-2 bg-white text-sage px-8 py-4 rounded-full text-lg font-bold hover:bg-cream transition-colors duration-200"
                  >
                    Créer mon bouquet
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/presets"
                    className="flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-colors duration-200"
                  >
                    Nos paniers →
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

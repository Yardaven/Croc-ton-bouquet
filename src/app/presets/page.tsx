"use client";

import PresetCard from "@/components/PresetCard";
import AnimatedSection from "@/components/AnimatedSection";
import { presets } from "@/lib/data";

export default function PresetsPage() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-block bg-sage/10 text-sage px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            🎁 Prêt-à-offrir
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">
            Nos Paniers Signature
          </h1>
          <p className="text-dark/60 text-lg max-w-2xl mx-auto">
            Trois formats pensés pour toutes les occasions. Chaque panier est
            composé avec soin à partir de produits frais et de saison.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {presets.map((preset, index) => (
            <PresetCard key={preset.id} {...preset} index={index} />
          ))}
        </div>

        <AnimatedSection className="text-center mt-16" delay={0.3}>
          <p className="text-dark/50 text-sm">
            💡 Envie de personnaliser ? Essayez notre{" "}
            <a
              href="/configurateur"
              className="text-sage underline underline-offset-2 hover:text-sage/80"
            >
              configurateur
            </a>{" "}
            pour créer un bouquet 100% sur-mesure.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

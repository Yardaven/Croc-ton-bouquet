"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import AnimatedSection from "@/components/AnimatedSection";
import {
  products,
  categoryInfo,
  type CategoryType,
  type ProductItem,
} from "@/lib/data";

export default function ConfigurateurPage() {
  const router = useRouter();
  const [category, setCategory] = useState<CategoryType | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const filteredProducts = category
    ? products.filter((p) => {
        if (category === "verger") return p.category === "fruit";
        if (category === "potager") return p.category === "legume";
        return true; // fusion = all
      })
    : [];

  const toggleItem = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectedProducts = products.filter((p) => selected.includes(p.id));

  const handleContinue = () => {
    const params = new URLSearchParams({
      category: category || "",
      items: selected.join(","),
      custom: "true",
    });
    router.push(`/recap?${params.toString()}`);
  };

  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <div className="inline-block bg-terracotta/10 text-terracotta px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            ✨ Sur-mesure
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">
            Composez votre bouquet
          </h1>
          <p className="text-dark/60 text-lg max-w-xl mx-auto">
            Choisissez votre style, sélectionnez vos produits, et créez un
            bouquet qui vous ressemble.
          </p>
        </AnimatedSection>

        {/* Step 1: Category */}
        <AnimatedSection className="mb-12" delay={0.1}>
          <h2 className="font-serif text-2xl font-bold text-dark mb-6 flex items-center gap-3">
            <span className="w-8 h-8 bg-sage text-white rounded-full flex items-center justify-center text-sm font-bold">
              1
            </span>
            Choisissez votre style
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {(Object.keys(categoryInfo) as CategoryType[]).map((key) => {
              const info = categoryInfo[key];
              const isActive = category === key;
              return (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setCategory(key);
                    setSelected([]);
                  }}
                  className={`relative p-6 rounded-2xl border-2 text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-sage bg-sage/5 shadow-lg shadow-sage/10"
                      : "border-sage/10 bg-white hover:border-sage/30"
                  }`}
                >
                  {isActive && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5 text-sage" />
                    </div>
                  )}
                  <div className="text-3xl mb-3">{info.emoji}</div>
                  <h3 className="font-serif text-xl font-bold text-dark mb-1">
                    {info.label}
                  </h3>
                  <p className="text-dark/50 text-sm">{info.description}</p>
                </motion.button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Step 2: Products */}
        <AnimatePresence mode="wait">
          {category && (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <h2 className="font-serif text-2xl font-bold text-dark mb-6 flex items-center gap-3">
                <span className="w-8 h-8 bg-sage text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </span>
                Sélectionnez vos produits
                <span className="text-sm font-normal text-dark/50 ml-2">
                  ({selected.length} sélectionné{selected.length > 1 ? "s" : ""}
                  )
                </span>
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredProducts.map((product: ProductItem) => {
                  const isSelected = selected.includes(product.id);
                  return (
                    <motion.button
                      key={product.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleItem(product.id)}
                      className={`relative p-4 rounded-xl border-2 text-center transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "border-sage bg-sage/10 shadow-md"
                          : "border-transparent bg-white hover:border-sage/20 hover:shadow-sm"
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-sage rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className="text-3xl mb-2">{product.emoji}</div>
                      <p className="text-sm font-medium text-dark/80">
                        {product.name}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 3: Summary bar */}
        <AnimatePresence>
          {selected.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-sage/20 p-4 z-40"
            >
              <div className="max-w-5xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-sage" />
                  <div>
                    <p className="font-medium text-dark">
                      {selected.length} produit{selected.length > 1 ? "s" : ""}{" "}
                      sélectionné{selected.length > 1 ? "s" : ""}
                    </p>
                    <p className="text-xs text-dark/50">
                      {selectedProducts.map((p) => p.emoji).join(" ")}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleContinue}
                  className="group flex items-center gap-2 bg-sage text-white px-6 py-3 rounded-full font-medium hover:bg-sage/90 transition-all duration-200 cursor-pointer"
                >
                  Continuer
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

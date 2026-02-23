"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, ArrowLeft, Package, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { products, categoryInfo, type CategoryType } from "@/lib/data";

function RecapContent() {
  const searchParams = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [orderId, setOrderId] = useState("");

  const isCustom = searchParams.get("custom") === "true";
  const presetName = searchParams.get("preset");
  const presetPrice = searchParams.get("price");
  const presetWeight = searchParams.get("weight");
  const categoryKey = searchParams.get("category") as CategoryType | null;
  const itemsParam = searchParams.get("items");

  const selectedItems = itemsParam
    ? products.filter((p) => itemsParam.split(",").includes(p.id))
    : [];

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          preset: presetName || null,
          category: categoryKey || null,
          weight: presetWeight || null,
          price: presetPrice || null,
          items: isCustom
            ? selectedItems.map((i) => i.name)
            : presetName
              ? [presetName]
              : [],
        }),
      });
      const data = await res.json();
      if (data.success) {
        setOrderId(data.orderId);
        setSent(true);
      }
    } catch {
      alert("Erreur lors de l'envoi. Veuillez réessayer.");
    } finally {
      setSending(false);
    }
  };

  if (!mounted) return null;

  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href={isCustom ? "/configurateur" : "/presets"}
          className="inline-flex items-center gap-2 text-sage hover:text-sage/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Modifier ma sélection
        </Link>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatedSection>
                <div className="inline-block bg-sage/10 text-sage px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                  📋 Récapitulatif
                </div>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-8">
                  Votre bouquet
                </h1>
              </AnimatedSection>

              {/* Order summary */}
              <AnimatedSection delay={0.1}>
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-sage/10 mb-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Package className="w-6 h-6 text-sage" />
                    <h2 className="font-serif text-xl font-bold text-dark">
                      {isCustom
                        ? `Bouquet ${categoryKey ? categoryInfo[categoryKey].label : "Personnalisé"}`
                        : presetName || "Panier"}
                    </h2>
                  </div>

                  {!isCustom && presetWeight && (
                    <div className="flex items-center gap-4 mb-4 text-sm">
                      <span className="bg-sage/10 text-sage px-3 py-1 rounded-full font-medium">
                        {presetWeight}
                      </span>
                      <span className="font-serif text-2xl font-bold text-sage">
                        {presetPrice}
                      </span>
                    </div>
                  )}

                  {isCustom && selectedItems.length > 0 && (
                    <>
                      <p className="text-sm text-dark/50 mb-3">
                        {selectedItems.length} produit
                        {selectedItems.length > 1 ? "s" : ""} sélectionné
                        {selectedItems.length > 1 ? "s" : ""}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedItems.map((item) => (
                          <span
                            key={item.id}
                            className="inline-flex items-center gap-1.5 bg-cream px-3 py-1.5 rounded-full text-sm"
                          >
                            <span>{item.emoji}</span>
                            <span className="text-dark/70">{item.name}</span>
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-sage/10">
                        <p className="text-sm text-dark/50">
                          💰 Le prix sera calculé selon la disponibilité et
                          communiqué par email.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </AnimatedSection>

              {/* Contact form */}
              <AnimatedSection delay={0.2}>
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-sage/10"
                >
                  <h2 className="font-serif text-xl font-bold text-dark mb-6">
                    Vos coordonnées
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-dark/70 mb-1.5"
                      >
                        Nom complet
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Marie Dupont"
                        className="w-full px-4 py-3 rounded-xl border border-sage/20 focus:border-sage focus:ring-2 focus:ring-sage/10 outline-none transition-all bg-cream/30 placeholder:text-dark/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-dark/70 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="marie@exemple.fr"
                        className="w-full px-4 py-3 rounded-xl border border-sage/20 focus:border-sage focus:ring-2 focus:ring-sage/10 outline-none transition-all bg-cream/30 placeholder:text-dark/30"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 bg-sage text-white py-4 rounded-full text-lg font-medium hover:bg-sage/90 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Envoyer ma demande
                      </>
                    )}
                  </button>
                </form>
              </AnimatedSection>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center py-20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
              >
                <CheckCircle className="w-20 h-20 text-sage mx-auto mb-6" />
              </motion.div>

              <h1 className="font-serif text-4xl font-bold text-dark mb-4">
                Merci {name} ! 🎉
              </h1>
              <p className="text-dark/60 text-lg mb-2 max-w-md mx-auto">
                Votre demande a bien été enregistrée. Nous vous recontacterons à{" "}
                <strong className="text-dark">{email}</strong> dans les 24h.
              </p>
              <p className="text-sage font-mono text-sm mb-8">
                Réf: {orderId}
              </p>

              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-sage text-white px-8 py-3 rounded-full font-medium hover:bg-sage/90 transition-colors"
              >
                Retour à l&apos;accueil
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default function RecapPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center">
          <Loader2 className="w-8 h-8 animate-spin text-sage mx-auto" />
        </div>
      }
    >
      <RecapContent />
    </Suspense>
  );
}

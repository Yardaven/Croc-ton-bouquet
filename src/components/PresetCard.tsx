"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

interface PresetCardProps {
  id: string;
  name: string;
  weight: string;
  price: string;
  description: string;
  items: string[];
  emoji: string;
  popular: boolean;
  index: number;
}

export default function PresetCard({
  name,
  weight,
  price,
  description,
  items,
  emoji,
  popular,
  index,
}: PresetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="relative group"
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 bg-terracotta text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
          <Star className="w-3 h-3 fill-white" /> Best-seller
        </div>
      )}

      <div
        className={`relative bg-white rounded-3xl p-8 shadow-sm border-2 transition-all duration-300 h-full flex flex-col ${
          popular
            ? "border-terracotta/30 shadow-terracotta/10 shadow-lg"
            : "border-sage/10 group-hover:border-sage/30 group-hover:shadow-lg"
        }`}
      >
        <div className="text-5xl mb-4">{emoji}</div>

        <div className="flex items-baseline gap-3 mb-2">
          <h3 className="font-serif text-2xl font-bold text-dark">{name}</h3>
          <span className="text-sage font-semibold text-sm bg-sage/10 px-2 py-0.5 rounded-full">
            {weight}
          </span>
        </div>

        <p className="text-dark/60 text-sm leading-relaxed mb-4 grow">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {items.map((item) => (
            <span
              key={item}
              className="text-xs bg-cream px-2.5 py-1 rounded-full text-dark/70"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="font-serif text-3xl font-bold text-sage">
            {price}
          </span>
          <Link
            href={`/recap?preset=${name}&price=${price}&weight=${weight}`}
            className="flex items-center gap-2 bg-sage text-white px-5 py-2.5 rounded-full hover:bg-sage/90 transition-all duration-200 group/btn"
          >
            Choisir
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

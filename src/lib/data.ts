export const presets = [
  {
    id: "petit",
    name: "Le Petit Panier",
    weight: "1 kg",
    price: "19€",
    description:
      "Un assortiment délicat de fruits et légumes de saison, parfait pour une découverte gourmande.",
    items: ["Fraises", "Tomates cerises", "Herbes fraîches", "Pommes"],
    emoji: "🌱",
    popular: false,
  },
  {
    id: "gourmand",
    name: "Le Gourmand",
    weight: "3 kg",
    price: "45€",
    description:
      "Notre best-seller. Un bouquet généreux qui ravira les papilles de toute la famille.",
    items: [
      "Mangues",
      "Avocats",
      "Courgettes",
      "Carottes",
      "Citrons",
      "Basilic",
    ],
    emoji: "🌿",
    popular: true,
  },
  {
    id: "royal",
    name: "Le Royal",
    weight: "5 kg",
    price: "69€",
    description:
      "L'expérience ultime. Un festin de saveurs, idéal pour les grandes occasions et les cadeaux premium.",
    items: [
      "Ananas",
      "Grenades",
      "Artichauts",
      "Poivrons",
      "Framboises",
      "Menthe",
      "Figues",
      "Radis",
    ],
    emoji: "👑",
    popular: false,
  },
];

export type CategoryType = "verger" | "potager" | "fusion";

export interface ProductItem {
  id: string;
  name: string;
  emoji: string;
  category: "fruit" | "legume";
}

export const products: ProductItem[] = [
  { id: "fraises", name: "Fraises", emoji: "🍓", category: "fruit" },
  { id: "mangues", name: "Mangues", emoji: "🥭", category: "fruit" },
  { id: "pommes", name: "Pommes", emoji: "🍎", category: "fruit" },
  { id: "oranges", name: "Oranges", emoji: "🍊", category: "fruit" },
  { id: "citrons", name: "Citrons", emoji: "🍋", category: "fruit" },
  { id: "bananes", name: "Bananes", emoji: "🍌", category: "fruit" },
  { id: "raisins", name: "Raisins", emoji: "🍇", category: "fruit" },
  { id: "cerises", name: "Cerises", emoji: "🍒", category: "fruit" },
  { id: "ananas", name: "Ananas", emoji: "🍍", category: "fruit" },
  { id: "peches", name: "Pêches", emoji: "🍑", category: "fruit" },
  { id: "carottes", name: "Carottes", emoji: "🥕", category: "legume" },
  { id: "tomates", name: "Tomates", emoji: "🍅", category: "legume" },
  { id: "courgettes", name: "Courgettes", emoji: "🥒", category: "legume" },
  { id: "poivrons", name: "Poivrons", emoji: "🫑", category: "legume" },
  { id: "aubergines", name: "Aubergines", emoji: "🍆", category: "legume" },
  { id: "brocolis", name: "Brocolis", emoji: "🥦", category: "legume" },
  { id: "champignons", name: "Champignons", emoji: "🍄", category: "legume" },
  { id: "mais", name: "Maïs", emoji: "🌽", category: "legume" },
  { id: "patates", name: "Patates douces", emoji: "🍠", category: "legume" },
  { id: "oignons", name: "Oignons", emoji: "🧅", category: "legume" },
];

export const categoryInfo: Record<
  CategoryType,
  { label: string; emoji: string; description: string; color: string }
> = {
  verger: {
    label: "Verger",
    emoji: "🍎",
    description: "100% Fruits — fraîcheur et douceur",
    color: "from-red-50 to-orange-50",
  },
  potager: {
    label: "Potager",
    emoji: "🥕",
    description: "100% Légumes — santé et saveurs",
    color: "from-green-50 to-emerald-50",
  },
  fusion: {
    label: "Fusion",
    emoji: "✨",
    description: "Fruits & Légumes — le meilleur des deux mondes",
    color: "from-amber-50 to-lime-50",
  },
};

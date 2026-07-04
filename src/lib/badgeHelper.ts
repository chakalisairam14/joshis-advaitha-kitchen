import { MenuItem } from "@/data/menu";

export type FoodBadge = {
  label: string;
  emoji: string;
  type: "veg" | "spicy" | "bestseller" | "family" | "popular" | "chef";
};

/**
 * Dynamically resolves visual badges for a menu item based on its data.
 */
export function getFoodBadges(item: MenuItem): FoodBadge[] {
  const badges: FoodBadge[] = [];

  // 1. Pure Veg - All items in Joshi's Advaitha Kitchen are 100% vegetarian
  badges.push({
    label: "Pure Veg",
    emoji: "🟢",
    type: "veg"
  });

  // 2. Bestseller
  if (item.isBestseller) {
    badges.push({
      label: "Bestseller",
      emoji: "⭐",
      type: "bestseller"
    });
  }

  const lowerName = item.name.toLowerCase();
  const lowerDesc = item.description.toLowerCase();

  // 3. Spicy - check keywords in name or description
  const spicyKeywords = [
    "chilli", "spicy", "karam", "kolhapuri", "kadai", "schezwan", "sezwan", 
    "chili", "majestic", "manchurian", "pepper", "ginger"
  ];
  // Ensure mild/sweet dishes don't get marked spicy
  const isSpicy = spicyKeywords.some(keyword => 
    lowerName.includes(keyword) || lowerDesc.includes(keyword)
  ) && !lowerName.includes("butter") && !lowerName.includes("dal");

  if (isSpicy) {
    badges.push({
      label: "Spicy",
      emoji: "🌶️",
      type: "spicy"
    });
  }

  // 4. Family Combo
  const familyKeywords = ["thali", "meals", "combo", "unlimited", "sharing", "family"];
  const isFamily = familyKeywords.some(keyword => 
    lowerName.includes(keyword) || item.category === "Traditional Thalis"
  );
  if (isFamily) {
    badges.push({
      label: "Family Combo",
      emoji: "👨‍👩‍👧",
      type: "family"
    });
  }

  // 5. Most Ordered
  const popularDishes = [
    "masala dosa", "paneer butter masala", "special meals", "wada (2 pcs)", 
    "filter coffee", "paneer majestic", "veg biryani", "idli (3 pcs)", "poori",
    "ghee karam idli"
  ];
  const isPopular = popularDishes.some(dish => lowerName.includes(dish));
  if (isPopular) {
    badges.push({
      label: "Most Ordered",
      emoji: "🔥",
      type: "popular"
    });
  }

  // 6. Chef Special
  const isChef = lowerName.includes("advaitha") || lowerName.includes("spl") || lowerName.includes("special") || lowerName.includes("majestic") || lowerName.includes("kofta");
  if (isChef && !isFamily) {
    badges.push({
      label: "Chef Special",
      emoji: "🥣",
      type: "chef"
    });
  }

  return badges;
}

// Dynamic Image Mapper for Joshi's Advaitha Kitchen Menu Items

const availableMenuImages = [
  "Advaitha Spl. Bellam Tea.jpg",
  "Butter Naan.jpg",
  "Curd Rice.jpg",
  "Filter Coffee.jpg",
  "Gajar Ka Halwa.jpg",
  "Gulab Jamun (2 Pcs).jpg",
  "Idli.jpg",
  "Malai Kofta.jpg",
  "Masala Chai.jpg",
  "Masala Dosa.jpg",
  "Mysore Masala Dosa.jpg",
  "Paneer Biryani.jpg",
  "Paneer Butter Masala.jpg",
  "Paneer Chilli (Dry).jpg",
  "Paneer Majestic.jpg",
  "Pani Puri (6 Pcs).jpg",
  "Pongal.jpg",
  "Samosa (2 Pcs).jpg",
  "Sambar Rice.jpeg",
  "Special Meals.jpg",
  "Veg Biryani.jpg",
  "Veg Manchurian (Dry).jpg",
  "Veg Meals (Unlimited).jpg",
  "Wada (2 Pcs).jpg"
];

/**
 * Normalizes a string by converting it to lowercase and removing spaces and punctuation.
 */
function normalizeString(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Dynamically resolves a dish name to a matching client image path.
 * If no matching image is found, returns a premium themed stock fallback image.
 * 
 * @param dishName The name of the menu item/dish.
 * @returns An absolute path to the local asset or fallback Unsplash URL.
 */
export function getDishImage(dishName: string): string {
  const normalizedDish = normalizeString(dishName);

  // 1. Direct matching or substring matching in available client assets
  const matched = availableMenuImages.find((fileName) => {
    const cleanFileName = fileName.replace(/\.(jpg|jpeg)$/i, "");
    const normalizedFile = normalizeString(cleanFileName);
    
    // Exact match or contains relation
    return (
      normalizedFile === normalizedDish ||
      normalizedDish.includes(normalizedFile) ||
      normalizedFile.includes(normalizedDish)
    );
  });

  if (matched) {
    return `/assets/Menu/${matched}`;
  }

  // 2. Contextual High-Quality Unsplash Fallbacks based on category/name keywords
  const lowerName = dishName.toLowerCase();
  
  // South Indian Fallback
  if (
    lowerName.includes("dosa") ||
    lowerName.includes("idli") ||
    lowerName.includes("vada") ||
    lowerName.includes("uttapam") ||
    lowerName.includes("appam") ||
    lowerName.includes("pongal") ||
    lowerName.includes("bath") ||
    lowerName.includes("upma") ||
    lowerName.includes("coffee")
  ) {
    return "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800&auto=format&fit=crop";
  }

  // Rice / Biryani / Meals Fallback
  if (
    lowerName.includes("rice") ||
    lowerName.includes("meals") ||
    lowerName.includes("pulihora") ||
    lowerName.includes("biryani") ||
    lowerName.includes("thali")
  ) {
    return "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop";
  }

  // North Indian Paneer / Curry / Naan Fallback
  if (
    lowerName.includes("paneer") ||
    lowerName.includes("kofta") ||
    lowerName.includes("dal") ||
    lowerName.includes("curry") ||
    lowerName.includes("naan") ||
    lowerName.includes("roti") ||
    lowerName.includes("paratha") ||
    lowerName.includes("gobi") ||
    lowerName.includes("chole")
  ) {
    return "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop";
  }

  // Chinese Fallback
  if (
    lowerName.includes("manchurian") ||
    lowerName.includes("chilli") ||
    lowerName.includes("noodles") ||
    lowerName.includes("spring rolls") ||
    lowerName.includes("fried rice") ||
    lowerName.includes("soup")
  ) {
    return "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop";
  }

  // Dessert Fallback
  if (
    lowerName.includes("jamun") ||
    lowerName.includes("halwa") ||
    lowerName.includes("rasgulla") ||
    lowerName.includes("rasmalai") ||
    lowerName.includes("double") ||
    lowerName.includes("kulfi") ||
    lowerName.includes("kesari") ||
    lowerName.includes("ice cream")
  ) {
    return "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop";
  }

  // Generic Premium Food Fallback
  return "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop";
}

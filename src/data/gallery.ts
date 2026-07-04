export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "food" | "interior" | "ambience" | "events";
  width: number;
  height: number;
};

export const galleryData: GalleryImage[] = [
  {
    id: "g1",
    src: "/assets/Interior1.jpg",
    alt: "Joshi's Advaitha Kitchen - Main Entrance & Signboard",
    category: "ambience",
    width: 1920,
    height: 1080,
  },
  {
    id: "g2",
    src: "/assets/Interior2.jpg",
    alt: "Elegant Dining Area with Traditional Decor",
    category: "interior",
    width: 1920,
    height: 1280,
  },
  {
    id: "g3",
    src: "/assets/Interior3.jpg",
    alt: "Warm Ambience of Advaitha Kitchen",
    category: "ambience",
    width: 1920,
    height: 1280,
  },
  {
    id: "g4",
    src: "/assets/interior4.jpg",
    alt: "Spacious Family Seating Area",
    category: "interior",
    width: 1920,
    height: 1280,
  },
  {
    id: "g5",
    src: "/assets/interior5.jpg",
    alt: "Premium Interior Details",
    category: "interior",
    width: 1920,
    height: 1280,
  },
  {
    id: "g6",
    src: "/assets/interior6.jpg",
    alt: "Quiet Corner for Peaceful Dining",
    category: "interior",
    width: 1920,
    height: 1280,
  },
  // Real client food photos from assets
  {
    id: "g7",
    src: "/assets/Menu/Veg Meals (Unlimited).jpg",
    alt: "Traditional Veg Meals (Unlimited)",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "g8",
    src: "/assets/Menu/Masala Dosa.jpg",
    alt: "Crispy Masala Dosa",
    category: "food",
    width: 800,
    height: 1000,
  },
  {
    id: "g9",
    src: "/assets/Menu/Paneer Butter Masala.jpg",
    alt: "Paneer Butter Masala",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "g10",
    src: "/assets/Menu/Idli.jpg",
    alt: "Soft Steamed Idli",
    category: "food",
    width: 800,
    height: 600,
  },
  {
    id: "g11",
    src: "/assets/Menu/Gulab Jamun (2 Pcs).jpg",
    alt: "Warm Gulab Jamun",
    category: "food",
    width: 800,
    height: 600,
  }
];

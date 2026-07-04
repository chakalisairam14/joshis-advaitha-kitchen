import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visual Gallery & Ambience | Joshi's Advaitha Kitchen",
  description:
    "Take a virtual tour of Joshi's Advaitha Kitchen. View photos of our premium traditional luxury dining room, open concept hygienic kitchen, and beautiful Satvik food presentation on NH-65.",
  keywords: "traditional luxury ambiance, photos, restaurant interior, food photography, gallery tour",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pure Veg Master Menu | Joshi's Advaitha Kitchen",
  description:
    "Explore our complete vegetarian menu at Joshi's Advaitha Kitchen. From fluffy idlis and crispy dosas to premium North Indian curries, aromatic biryanis, and unlimited traditional thalis on NH-65.",
  keywords: "tiffins and meals near NH65, traditional South Indian, North Indian, biryani, master menu, price list",
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

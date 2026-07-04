import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story & Heritage | Joshi's Advaitha Kitchen",
  description:
    "Discover the legacy of Joshi's Advaitha Kitchen. Learn about our dedication to pure vegetarian integrity, ancient Satvik recipes, and premium family hospitality on NH-65 in Telangana.",
  keywords: "about us, pure veg restaurant in Telangana, heritage cooking, Joshi's legacy, Satvik food",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

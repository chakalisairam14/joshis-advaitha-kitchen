import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Vegetarian Catering Services | Joshi's Advaitha Kitchen",
  description:
    "Make your weddings, housewarmings, corporate conferences, and private celebrations special with authentic Satvik pure vegetarian catering from Joshi's Advaitha Kitchen.",
  keywords: "wedding catering, events catering, family combos, party catering, satvik catering, veg caterers Telangana",
};

export default function CateringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

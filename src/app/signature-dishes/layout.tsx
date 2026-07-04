import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chef's Signature Dishes | Joshi's Advaitha Kitchen",
  description:
    "Indulge in our chef's hand-crafted signature dishes. Savour Paneer Majestic, Paneer Biryani, Wada, Sambar Rice, and our famous Advaitha Spl. Bellam Tea on the Hyderabad-Mumbai route.",
  keywords: "best veg restaurant near NH65, Advaitha signature specialties, chef specials, bellam tea, paneer majestic",
};

export default function SignatureDishesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

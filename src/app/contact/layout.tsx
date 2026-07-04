import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Directions | Joshi's Advaitha Kitchen",
  description:
    "Find us on NH-65. Get map directions, contact phone numbers, and live operational hours for Joshi's Advaitha Kitchen in Ranjole, near Zaheerabad, Sangareddy. Stop by today!",
  keywords: "premium veg restaurant Ranjole, contact number, highway stop directions, phone number, location map",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

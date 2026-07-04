import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guest Reviews & Testimonials | Joshi's Advaitha Kitchen",
  description:
    "Read guest reviews and customer stories from diners, families, and NH-65 highway travelers who visited Joshi's Advaitha Kitchen. See why we are the top-rated veg stop.",
  keywords: "customer ratings, guest reviews, customer feedback, testimonials, rating score",
};

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

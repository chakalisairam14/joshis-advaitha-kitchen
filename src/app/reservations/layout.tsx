import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Dining Table | Joshi's Advaitha Kitchen",
  description:
    "Secure your family table or private dining reservation online at Joshi's Advaitha Kitchen. Enjoy authentic vegetarian meals in our peaceful, traditional luxury dining room near Sangareddy.",
  keywords: "book family dining table, reservations, table booking, highway dining stop, reserve table",
};

export default function ReservationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

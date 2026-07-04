# Joshi's Advaitha Kitchen 🍽️✨

A premium, production-ready website for **Joshi's Advaitha Kitchen**—a traditional luxury pure vegetarian family restaurant located on NH-65 (Hyderabad-Mumbai Highway) in Ranjole, Telangana.

This project delivers a state-of-the-art web experience, blending traditional aesthetic elegance with modern high-performance web engineering.

---

## 🚀 Key Features

* **Premium Traditional Luxury UI**: Visually stunning design inspired by traditional Indian hospitality with sleek dark modes, gold/maroon accents, and smooth animations using Framer Motion.
* **Dynamic Shopping Cart**: A fully interactive sliding cart drawer allowing customers to build order lists on the fly.
* **WhatsApp Multi-item Ordering**: Direct integrations that formats cart items into structured, ready-to-send WhatsApp messages for quick ordering.
* **Live Menu Search**: Instant client-side menu searching and real-time category filtering.
* **Sticky Category Navigation**: Smooth, responsive scroll-spy category navigation for seamless menu browsing.
* **Structured Data (JSON-LD)**: Complete Local Business and Restaurant schema markup for optimal Google Search rich results.
* **Dynamic SEO**: Next.js App Router dynamic metadata, canonical links, and automated sitemap/robots.txt generation.
* **Google Analytics (GA4)**: Integrated page tracking and custom events to monitor traffic and user engagement.
* **Highly Responsive Layout**: Tailored mobile action bar and responsive viewports for highway travelers on the go.
* **Highway Amenities Highlights**: Dedicated sections showcasing key traveler needs (clean washrooms, secure parking, quick service, pure veg food).

---

## 🛠️ Tech Stack

* **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
* **Library:** [React 18](https://reactjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Animations:** [Framer Motion](https://www.framer.com/motion/) & [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
* **Icons:** [Lucide React](https://lucide.dev/)

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and fill in the required variables:

```env
# Google Analytics 4 Measurement ID
NEXT_PUBLIC_GA_ID=G-MLMFJHYMP7

# Canonical Site URL (Updated dynamically on deploy)
NEXT_PUBLIC_SITE_URL=https://www.advaithakitchen.com
```

---

## 💻 Local Development

First, install the dependencies:

```bash
npm install
```

Second, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🏗️ Production Build

To build the application for production deployment:

```bash
# Type check and build
npm run build

# Start production server
npm run start
```

---

## 🌐 Vercel Deployment

This project is optimized for deployment on the Vercel Platform:

1. Push this repository to GitHub/GitLab.
2. Import the project into Vercel.
3. Configure the environment variables (`NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_SITE_URL`) in the Vercel Project Settings.
4. Click **Deploy**.

---

## 👨‍💻 Ownership & Maintenance

This project is maintained by:

* **Developer:** Sairam
* **Email:** [chsairam1409@gmail.com](mailto:chsairam1409@gmail.com)
<!-- Portfolio: https://sairam.dev -->

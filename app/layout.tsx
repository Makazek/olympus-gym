import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olympus Gym & Fitness | La Salle de Sport Premium à Djibouti",
  description:
    "Olympus Gym & Fitness — Le gym premium de référence à Djibouti. Musculation, cardio, coaching personnalisé, piscine, massage et bar protéiné. Forge ton corps d'élite.",
  keywords: [
    "gym Djibouti",
    "salle de sport Djibouti",
    "fitness Djibouti",
    "musculation Djibouti",
    "coaching personnel Djibouti",
    "Olympus Gym",
    "abonnement gym Djibouti",
  ],
  openGraph: {
    title: "Olympus Gym & Fitness | La Salle de Sport Premium à Djibouti",
    description:
      "Forge ton corps d'élite avec Olympus Gym — équipements haut de gamme, coachs professionnels, piscine et nutrition sportive.",
    type: "website",
    locale: "fr_FR",
  },
  themeColor: "#D4A017",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

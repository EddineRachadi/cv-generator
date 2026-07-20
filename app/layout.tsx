import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV Generator — Créez votre CV en ligne",
  description:
    "Générateur de CV en ligne avec formulaire multi-étapes, aperçu en direct et export PDF, publié en juin 2024.",
  other: {
    published: "June 2024",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

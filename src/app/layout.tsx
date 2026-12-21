
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NEXA DIGITAL | Agence de services numériques en Haïti",
    template: "%s | NEXA DIGITAL",
  },

  description:
    "NEXA DIGITAL accompagne les particuliers et les entreprises en Haïti avec des services de développement web, design graphique, formation numérique, marketing digital, création de contenu, trading Futures et Forex, et correspondance administrative.",

  applicationName: "NEXA DIGITAL",

  keywords: [
    "NEXA DIGITAL",
    "Agence digitale en Haïti",
    "Services numériques en Haïti",
    "Développement Web",
    "Création de sites web",
    "Design Graphique",
    "Formation Numérique",
    "Marketing Digital",
    "Création de Contenu",
    "Trading Futures",
    "Trading Forex",
    "Correspondance Administrative",
    "Solutions numériques",
  ],

  authors: [{ name: "NEXA DIGITAL" }],

  creator: "NEXA DIGITAL",

  publisher: "NEXA DIGITAL",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "NEXA DIGITAL | Solutions numériques en Haïti",
    description:
      "Connecter les idées, créer des solutions, bâtir l'avenir. Découvrez nos services numériques et contactez NEXA DIGITAL.",
    siteName: "NEXA DIGITAL",
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "NEXA DIGITAL | Solutions numériques",
    description:
      "Développement web, design graphique, marketing digital, formation numérique et autres services professionnels.",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}

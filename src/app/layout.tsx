import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AltaTerra Engenharia & Tecnologia",
  description:
    "Soluções de engenharia e tecnologia para o setor público. Infraestrutura, projetos especiais, compliance e inovação com precisão técnica.",
  keywords: [
    "engenharia",
    "tecnologia",
    "setor público",
    "infraestrutura",
    "projetos",
    "compliance",
    "alta terra",
    "altaterra",
  ],
  openGraph: {
    title: "AltaTerra Engenharia & Tecnologia",
    description: "The Precision Lab — Engenharia e tecnologia para o setor público",
    siteName: "AltaTerra",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-dvh flex flex-col font-sans">{children}</body>
    </html>
  );
}

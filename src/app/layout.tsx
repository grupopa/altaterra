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
  metadataBase: new URL("https://altaterraengenharia.com.br"),
  title: "AltaTerra Engenharia & Tecnologia | Engenharia e Meio Ambiente",
  description: "Engenharia de minas, consultoria ambiental, outorga de água e geotecnologia. Atendimento em João Pinheiro e Minas Gerais.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AltaTerra Engenharia & Tecnologia",
    description: "Engenharia de minas, meio ambiente e geotecnologia em Minas Gerais.",
    url: "/",
    siteName: "AltaTerra",
    locale: "pt_BR",
    type: "website"
  },
  robots: { index: true, follow: true }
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
      <body className="min-h-dvh flex flex-col font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "AltaTerra Engenharia & Tecnologia",
          url: "https://altaterraengenharia.com.br",
          email: "contato@altaterraengenharia.com.br",
          telephone: "+55 38 92000-7215",
          address: { "@type": "PostalAddress", addressLocality: "João Pinheiro", addressRegion: "MG", addressCountry: "BR" }
        }) }} />
        {children}
      </body>
    </html>
  );
}


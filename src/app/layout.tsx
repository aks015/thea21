import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { brand } from "@/constants/site";
import Analytics from "@/components/Analytics";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thea21.in";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": siteUrl,
  name: brand.name,
  alternateName: brand.shortName,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo.png`,
  image: `${siteUrl}/brand/banner.png`,
  description: brand.tagline,
  email: brand.email,
  telephone: brand.phone,
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [
    brand.socials.facebook,
    brand.socials.instagram,
    brand.socials.linkedin,
    brand.socials.twitter,
  ].filter(Boolean),
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${brand.name} — Digital Design & Engineering Studio`,
  description: brand.tagline,
  icons: {
    icon: [
      { url: "/brand/logo.svg?v=2", type: "image/svg+xml" },
      { url: "/brand/logo.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/brand/logo.png?v=2",
    apple: "/brand/logo.png?v=2",
  },
  openGraph: {
    title: `${brand.name} — Digital Design & Engineering Studio`,
    description: brand.tagline,
    type: "website",
    siteName: brand.name,
    images: [
      {
        url: "/brand/banner.png",
        width: 1200,
        height: 630,
        alt: `${brand.name} — Digital Design & Engineering Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — Digital Design & Engineering Studio`,
    description: brand.tagline,
    images: ["/brand/banner.png"],
  },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || 'dark';
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-bg text-fg noise">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

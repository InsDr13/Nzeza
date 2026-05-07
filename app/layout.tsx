import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { NoiseOverlay } from "@/components/noise-overlay";
import { CustomCursor } from "@/components/custom-cursor";
import { LenisProvider } from "@/components/lenis-provider";
import { Analytics } from '@vercel/analytics/next';

// Harmond - Display font (fallback: Playfair Display)
const harmond = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-harmond",
  display: "swap",
  preload: true,
});

// Nohemi - Body font (fallback: Inter)
const nohemi = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-nohemi",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Persévérance NZEZA | Architecte-Designer & Consultant AGC",
  description:
    "Architecte-Designer spécialisé en design d'intérieur, identité de marque et paysage. Consultant chez Afrika German Consult (AGC) basé à Kinshasa, RDC.",
  keywords: [
    "Persévérance NZEZA",
    "Architecte Kinshasa",
    "Designer d'intérieur RDC",
    "Design de marque Congo",
    "Branding et Architecture",
    "Consultant AGC Kinshasa",
    "Design de paysage",
    "Modélisation 3D Architecture",
    "Aménagement intérieur luxe",
    "Conception de marque",
    "Scénographie d'espace",
    "Freelance Design Kinshasa",
  ],
  authors: [{ name: "Persévérance NZEZA" }],
  openGraph: {
    title: "Persévérance NZEZA - Architecture, Design & Identité",
    description:
      "Fusionner l'espace et l'image : conception architecturale, design d'intérieur et création d'identités de marque à Kinshasa.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${harmond.variable} ${nohemi.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-black text-white font-nohemi antialiased overflow-x-hidden">
        <LenisProvider>
          {/* Noise overlay - Film grain effect */}
          <NoiseOverlay />
          
          {/* Custom cursor - Desktop only */}
          <CustomCursor />
          
          {/* Main content */}
	
          <main>{children}</main>
        </LenisProvider>
		 <Analytics />
      </body>
    </html>
  );
}

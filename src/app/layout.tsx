import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://luanchianelli.com"),
  title: "Luan Chianelli — Data & BI Analyst",
  description:
    "Data and business intelligence analyst with 10+ years in commercial performance. Relocating to Ireland. Case studies, experience and contact.",
  openGraph: {
    title: "Luan Chianelli — Data & BI Analyst",
    description: "Commercial data turned into decisions. Relocating to Ireland.",
    images: ["/og-image.jpg"],
    url: "https://luanchianelli.com",
    locale: "en_IE",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f5f4ef" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IE" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}

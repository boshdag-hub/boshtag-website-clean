import type { Metadata } from "next";
import { Playfair_Display, Lora, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "BOSHTAG | Technology, Creativity & Innovation",
  description: "We transform ambitious ideas into meaningful digital experiences through technology, creativity and intelligent design.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "BOSHTAG — Technology, Creativity & Innovation",
    description: "Digital experiences, software and creative solutions.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${playfair.variable} ${lora.variable} ${dmSans.variable}`}>{children}</body></html>;
}

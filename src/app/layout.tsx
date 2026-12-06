import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BOSHTAG | Technology, Creativity & Innovation",
  description: "BOSHTAG brings technology, creativity and thoughtful design together to shape useful digital products and memorable experiences.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "BOSHTAG — Technology, Creativity & Innovation", description: "Digital experiences, software and creative solutions.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

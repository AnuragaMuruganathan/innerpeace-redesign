import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import MotionRoot from "@/components/MotionRoot";

// Jost: the Futura-style geometric sans that matches "Indonesia" in the logo. One family for the whole site.
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://innerpeace-redesign.vercel.app"),
  title: "Meditation & Nonduality in Bali | Inner Peace Indonesia",
  description:
    "Private meditation, nonduality guidance and healing in Bali and online with Andreas Pasolympia. Sessions at your hotel or villa, or online.",
  openGraph: {
    title: "Inner Peace Indonesia",
    description: "Inner peace is your true nature. Private meditation and nonduality guidance in Bali and online.",
    images: ["/img/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#fbfaf7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jost.variable}>
      <body>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}

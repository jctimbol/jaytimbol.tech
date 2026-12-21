import type { Metadata, Viewport } from "next";
import { Averia_Serif_Libre } from "next/font/google";
import "./globals.css";

const averia = Averia_Serif_Libre({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-averia",
});

export const metadata: Metadata = {
  // Base for absolute URLs in link previews (Open Graph / Twitter images).
  metadataBase: new URL("https://jaytimbol.tech"),
  title: "Jay Timbol",
  description:
    "Undergraduate software engineering major @ SJSU interested in AI/ML and impactful tech.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={averia.variable}>
      <body>{children}</body>
    </html>
  );
}

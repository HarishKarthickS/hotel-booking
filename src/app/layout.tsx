import type { Metadata } from "next";
import { Barlow_Condensed, Bodoni_Moda, Source_Serif_4 } from "next/font/google";
import { Folio } from "@/ui/Folio";
import { Masthead } from "@/ui/Masthead";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Booking — Shore Issue",
  description:
    "A small inventory of houses with rooms: search nights, read the plates, and hold a stay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${sourceSerif.variable} ${barlow.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Masthead />
        <main className="flex-1">{children}</main>
        <Folio />
      </body>
    </html>
  );
}

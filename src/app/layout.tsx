import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Folio } from "@/ui/Folio";
import { Masthead } from "@/ui/Masthead";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Booking",
  description:
    "Search stays by dates and guests, compare room prices, and confirm a hold.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">
        <Masthead />
        <main className="flex-1 bg-canvas text-ink">{children}</main>
        <Folio />
      </body>
    </html>
  );
}

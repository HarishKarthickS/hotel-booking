import type { Metadata } from "next";
import { Bungee, Cabin } from "next/font/google";
import { Folio } from "@/ui/Folio";
import { Masthead } from "@/ui/Masthead";
import "./globals.css";

const bungee = Bungee({
  variable: "--font-bungee",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const cabin = Cabin({
  variable: "--font-cabin",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Booking — TWA-style timetable",
  description:
    "Four houses, eight rooms: look up nights like an airline fare table.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${cabin.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <Masthead />
        <main className="flex-1 bg-sheet text-navy">{children}</main>
        <Folio />
      </body>
    </html>
  );
}

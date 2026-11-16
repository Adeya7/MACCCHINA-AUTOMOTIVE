import type { Metadata } from "next";
import localFont from "next/font/local";
import { DashboardDataProvider } from "@/app/dashboard/DashboardDataProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "400 600",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MACCHINA Automotive | Confidence at every turn",
  description:
    "Discover a more considered way to find your next vehicle with MACCHINA Automotive and the Vehicle Trust Passport.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><DashboardDataProvider>{children}</DashboardDataProvider></body>
    </html>
  );
}

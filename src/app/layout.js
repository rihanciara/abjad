import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Abjad & Asma-ul-Husna Numerology",
  description: "A premium calculator for Abjad numerology and Asma-ul-Husna combinations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <main className="flex-grow p-4 md:p-8 lg:p-12 z-10 relative">
          {children}
        </main>
      </body>
    </html>
  );
}

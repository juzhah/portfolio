import type React from "react";
import { Noto_Sans, Noto_Serif } from "next/font/google";
import "@/styles/globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto-serif",
});

export const metadata = {
  title: "Juanes Lozada - Full-Stack Developer",
  description:
    "Minimalist portfolio showcasing modern web development projects and expertise.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${notoSans.variable} ${notoSerif.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

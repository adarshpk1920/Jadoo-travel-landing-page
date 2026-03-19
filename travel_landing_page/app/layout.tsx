import type { Metadata } from "next";
import { Poppins, Volkhov } from "next/font/google";
import "../styles/globals.scss";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const volkhov = Volkhov({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-volkhov",
});

export const metadata: Metadata = {
  title: "Travel Landing Page",
  description: "A premium travel landing page built with Next.js and SCSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${volkhov.variable}`}>
        {children}
      </body>
    </html>
  );
}

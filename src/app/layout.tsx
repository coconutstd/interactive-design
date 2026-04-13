import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MobileContainer from "@/components/MobileContainer";
import PageTransition from "@/components/PageTransition";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "mobile-ui",
  description: "Mobile UI project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geist.variable} antialiased`}>
        <MobileContainer>
          <PageTransition>{children}</PageTransition>
        </MobileContainer>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import Plasma from "@/components/Plasma";
import { Toaster } from "sonner";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "OOGA BOGA",
  description: "Will change later",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${monaSans.className} antialiased`}
      >
        <div className="fixed inset-0 -z-10">
          <Plasma color="#cac5fe" speed={0.6} direction="forward" scale={1.1} opacity={0.8} mouseInteractive={true} />
        </div>
        {children}
        <Toaster/>
      </body>
    </html>
  );
}

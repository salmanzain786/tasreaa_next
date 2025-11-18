import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";
import SmoothScroll from "../src/ScrollAnimation";

export const metadata: Metadata = {
  title: "Tasreea - UAE Business Setup & Services",
  description: "Professional business setup and government services in UAE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

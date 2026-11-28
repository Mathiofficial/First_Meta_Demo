import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactInquiryModal } from "@/components/ContactInquiryModal";

export const metadata: Metadata = {
  title: "First Meta Infrastructure Solutions",
  description:
    "Upload a 2D floor plan and AI converts it into an editable, furnished 3D home you can walk through in your browser with path-traced lighting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter:wght@900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <ContactInquiryModal />
        <SiteFooter />
      </body>
    </html>
  );
}

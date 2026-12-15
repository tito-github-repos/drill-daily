import type { Metadata } from "next";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DisableCopy from "./components/DisableCopy";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Drill Daily - Trains. Tracks. Transforms.",
    template: "%s | Drill Daily",
  },
  description:
    "We're here to help you succeed . One-to-one and group coaching for Class X and XI and competitive exams, with expert tutors and online or offline classes.",
  openGraph: {
    type: "website",
    siteName: "Drill Daily",
    locale: "en_IN",
    images: ["/img/dd-logo.png"],
  },
  twitter: { card: "summary", images: ["/img/dd-logo.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DisableCopy />
        <Header />
        <main style={{ paddingTop: "60px"}}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}


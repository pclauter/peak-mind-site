import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.peakmindclinic.com"),
  title: {
    default: "Psychiatric Care in Austin | Peak Mind Psychiatry",
    template: "%s | Peak Mind Psychiatry",
  },
  description:
    "Peak Mind Psychiatry provides comprehensive psychiatric evaluations, medication management, and personalized mental health care for children, adolescents, adults, professionals, and athletes in Austin, Texas, with secure telehealth throughout Texas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

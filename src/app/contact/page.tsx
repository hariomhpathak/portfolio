import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact — Hariom Pathak",
  description:
    "Get in touch with Hariom Pathak for internships, freelance work or collaborations.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-canvas text-muted">
      <Navbar />
      <main className="pt-16">
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

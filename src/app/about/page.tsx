import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Hariom Pathak",
  description:
    "About Hariom Pathak, a second-year Diploma in Information Technology student at Silver Oak University, Ahmedabad, building with Next.js and TypeScript.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-canvas text-muted">
      <Navbar />
      <main className="pt-16">
        <About />
      </main>
      <Footer />
    </div>
  );
}

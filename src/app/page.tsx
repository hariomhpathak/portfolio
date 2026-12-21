import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-canvas text-muted">
      <ScrollProgress />
      <Navbar />
      <div aria-hidden className="pointer-events-none fixed inset-3 z-[70] hidden lg:block">
        <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-ink/35" />
        <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-ink/35" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-ink/35" />
        <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-ink/35" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed top-1/2 left-5 z-[60] hidden -translate-y-1/2 xl:block"
      >
        <span className="font-mono text-[9px] tracking-[0.34em] text-faint uppercase [writing-mode:vertical-rl] rotate-180">
          Hariom Pathak — Portfolio — MMXXVI
        </span>
      </div>
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

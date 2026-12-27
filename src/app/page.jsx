import AppShell from "@/components/layout/AppShell";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import ScrollSpy from "@/components/layout/ScrollSpy";
import JsonLd from "@/components/ui/JsonLd";
import { jsonLd } from "@/lib/jsonLd";

export const metadata = {
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function Home() {
  return (
    <AppShell>
      <JsonLd data={jsonLd} />
      <a
        href="#main"
        className="sr-only rounded-full bg-brand px-5 py-2.5 font-semibold text-brand-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10001"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-10 w-full bg-background rounded-b-3xl focus:outline-none shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ScrollSpy />
    </AppShell>
  );
}

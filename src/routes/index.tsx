import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/portfolio/Hero";
import { About } from "../components/portfolio/About";
import { Services } from "../components/portfolio/Services";
import { CaseStudies } from "../components/portfolio/CaseStudies";
import { Skills } from "../components/portfolio/Skills";
import { Testimonials } from "../components/portfolio/Testimonials";
import { Contact } from "../components/portfolio/Contact";
import { CustomCursor } from "../components/portfolio/CustomCursor";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="grain relative bg-[#0a0a0a] text-[#f5f5f5]">
      <CustomCursor />
      <Hero />
      <About />
      <Services />
      <CaseStudies />
      <Skills />
      <Testimonials />
      <Contact />
    </main>
  );
}

import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Solutions } from "@/components/Solutions";
import { Technology } from "@/components/Technology";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    // `overflow-x-clip` contains the decorative glows and the sideways entry
    // transforms of <Reveal direction="left|right">: while a section is still
    // below the fold its content sits ~28px off to the side, which otherwise
    // widens the document and lets the page be dragged horizontally. `clip`
    // (not `hidden`) keeps this from becoming a scroll container, so sticky
    // positioning and anchor scrolling are unaffected.
    <main className="relative overflow-x-clip">
      <Hero />
      <Services />
      <Solutions />
      <Technology />
      <Projects />
      <About />
      <Footer />
    </main>
  );
}

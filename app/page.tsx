import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Solutions } from "@/components/Solutions";
import { Technology } from "@/components/Technology";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative">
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

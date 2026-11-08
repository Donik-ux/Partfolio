import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import HowIWork from "@/components/HowIWork";
import Experience from "@/components/Experience";
import NowLearning from "@/components/NowLearning";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import Stats from "@/components/Stats";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Stats />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <HowIWork />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <NowLearning />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

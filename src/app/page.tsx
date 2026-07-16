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

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <HowIWork />
        <Experience />
        <NowLearning />
        <Skills />
        <Projects />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

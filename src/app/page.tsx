import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Stats from "@/components/sections/Stats";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Game from "@/components/sections/Game";
import OpenSource from "@/components/sections/OpenSource";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <div id="top" />
        <Hero />
        <Statement />
        <Stats />
        <Work />
        <Projects />
        <Skills />
        <Game />
        <OpenSource />
        <div className="mx-auto max-w-[1200px] px-6 pb-12">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

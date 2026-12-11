import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import OpenSource from "@/components/OpenSource";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { fetchGitHubStats } from "@/lib/github";

export default async function Home() {
  const githubStats = await fetchGitHubStats();

  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <div id="top" />
        <Hero />
        <Statement />
        <Stats
          githubProjects={githubStats?.publicRepos}
          contributions={githubStats?.totalContributions}
        />
        <Projects />
        <Skills />
        <OpenSource />
        <div className="mx-auto max-w-[1200px] px-6 pb-12">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { fetchGitHubStats } from "@/lib/github";

export default async function Home() {
  const githubStats = await fetchGitHubStats();

  return (
    <>
      <Header />
      <main id="main-content" className="max-w-[1200px] mx-auto px-6 py-12 space-y-12">
        <Hero
          githubProjects={githubStats?.publicRepos}
          contributions={githubStats?.totalContributions}
        />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

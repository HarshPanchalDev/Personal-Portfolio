import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { GitHub, GitHubContent, GitHubSkeleton } from "@/components/sections/GitHub";
import { Contact } from "@/components/sections/Contact";

// Regenerate periodically so GitHub data and the footer year stay fresh.
export const revalidate = 21600;

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <GitHub>
          <Suspense fallback={<GitHubSkeleton />}>
            <GitHubContent />
          </Suspense>
        </GitHub>
        <Contact />
      </main>
      <Footer />
    </>
  );
}

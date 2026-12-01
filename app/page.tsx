import { ArticleGrid } from "@/components/ArticleGrid";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Publications } from "@/components/Publications";
import { ResearchBoard } from "@/components/ResearchBoard";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Publications />
      <ResearchBoard />
      <ProjectGallery />
      <ExperienceTimeline />
      <Skills />
      <ArticleGrid />
      <Education />
      <Contact />
    </>
  );
}

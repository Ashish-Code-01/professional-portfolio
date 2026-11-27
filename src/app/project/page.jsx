import { projects } from "./projects";
import ProjectCard from "./ProjectCard";

export const metadata = {
  title: "Projects",
  description:
    "Selected web development projects by Ashish Vishwakarma, including SaaS products, platforms, and responsive websites.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#0e100e] px-5 py-14 text-[#f4f4ef] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
            Selected work
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h1>
          <p className="mt-4 text-lg leading-8 text-white/65">
            A selection of web applications and websites I’ve built, spanning
            platforms, practical tools, and responsive experiences.
          </p>
        </header>
        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              priority={index < 3}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

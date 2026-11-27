import Image from "next/image";
import Link from "next/link";
import { projects } from "./project/projects";
import ProjectCard from "./project/ProjectCard";

const featuredProjects = ["Royal Table", "Feedback Hub", "Job Portal"]
  .map((title) => projects.find((project) => project.title === title))
  .filter(Boolean);

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0e100e] text-[#f4f4ef]">
      <section
        aria-labelledby="hero-heading"
        className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:py-24"
      >
        <div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-[#c8f169]">
            Full-stack developer · Mumbai, India
          </p>
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl md:text-6xl"
          >
            Hi, I’m Ashish.
            <span className="mt-2 block text-[#c8f169]">
              I build useful things for the web.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
            I’m a full-stack developer focused on thoughtful interfaces and
            dependable web applications—from the first idea through deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/project"
              className="rounded-lg bg-[#c8f169] px-5 py-3 font-semibold text-[#11140d] transition-colors hover:bg-[#d8f495]"
            >
              Explore my work
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-[#c8f169] hover:text-[#c8f169]"
            >
              Get in touch
            </Link>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
              Tools I work with
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[360px] md:ml-auto">
          <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-[#c8f169]/60" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#181b17]">
            <Image
              src="/asset/profilephoto.jpg"
              alt="Ashish Vishwakarma"
              fill
              priority
              sizes="(max-width: 767px) 85vw, 360px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="selected-work-heading"
        className="border-t border-white/10 bg-[#121511] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
                Selected work
              </p>
              <h2
                id="selected-work-heading"
                className="text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Projects I’m proud of
              </h2>
            </div>
            <Link
              href="/project"
              className="font-medium text-[#c8f169] underline-offset-4 hover:underline"
            >
              See all projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
            Have a project in mind?
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Let’s make something useful.
          </h2>
        </div>
        <Link
          href="/contact"
          className="w-fit rounded-lg bg-[#c8f169] px-5 py-3 font-semibold text-[#11140d] transition-colors hover:bg-[#d8f495]"
        >
          Contact Ashish
        </Link>
      </section>
    </main>
  );
}

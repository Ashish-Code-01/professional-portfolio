import Image from "next/image";

export const metadata = {
  title: "About",
  description:
    "Learn about Ashish Vishwakarma, a full-stack developer based in Mumbai, India.",
};
const skillGroups = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "C++"],
  },
  {
    name: "Frontend",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "React Native"],
  },
  {
    name: "Backend & data",
    skills: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MySQL",
      "MongoDB",
      "Redis",
    ],
  },
  {
    name: "DevOps & tools",
    skills: ["Git", "GitHub", "Docker", "Kubernetes (k3s)", "AWS (EC2)"],
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0e100e] px-5 py-14 text-[#f4f4ef] sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="grid items-center gap-10 md:grid-cols-[1fr_300px] md:gap-16">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
              A little about me
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              About Ashish
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-white/70">
              <p>
                I’m a full-stack developer based in Mumbai, India. For over
                three years, I’ve worked on projects ranging from business
                websites to full-stack web applications.
              </p>
              <p>
                I enjoy taking an idea from a rough sketch to a polished,
                responsive product. My work spans frontend interfaces, APIs,
                databases, and deployment, with a focus on making each part
                feel clear and dependable.
              </p>
              <p>
                Away from the keyboard, I enjoy reading, gaming, and writing
                down ideas.
              </p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[300px] md:ml-auto">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-[#c8f169]/60" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#181b17]">
              <Image
                src="/asset/profilephoto.jpg"
                alt="Ashish Vishwakarma"
                fill
                priority
                sizes="(max-width: 767px) 80vw, 300px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        <section aria-labelledby="skills-heading" className="mt-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
              What I work with
            </p>
            <h2
              id="skills-heading"
              className="text-3xl font-semibold tracking-tight"
            >
              Technical skills
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <section
                key={group.name}
                aria-labelledby={`skill-${group.name
                  .toLowerCase()
                  .replaceAll(" ", "-")
                  .replaceAll("&", "and")}`}
                className="rounded-xl border border-white/10 bg-[#181b17] p-5"
              >
                <h3
                  id={`skill-${group.name
                    .toLowerCase()
                    .replaceAll(" ", "-")
                    .replaceAll("&", "and")}`}
                  className="mb-4 font-semibold"
                >
                  {group.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/70"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="education-heading" className="mt-20">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-[#c8f169]">
              Learning
            </p>
            <h2
              id="education-heading"
              className="text-3xl font-semibold tracking-tight"
            >
              Education
            </h2>
          </div>
          <article className="rounded-xl border border-white/10 bg-[#181b17] p-6">
            <h3 className="text-xl font-semibold">
              Bachelor of Science in Computer Science
            </h3>
            <p className="mt-2 text-white/70">
              Seth M.K. Degree College of Science
            </p>
            <p className="mt-1 text-sm text-white/50">
              2025 - 2028 · In progress
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}

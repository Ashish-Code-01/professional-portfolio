import Image from "next/image";

export default function ProjectCard({ project, priority = false }) {
  const visibleTechnologies = project.technologies.slice(0, 5);
  const remainingTechnologies =
    project.technologies.length - visibleTechnologies.length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#181b17] transition-colors hover:border-[#c8f169]/50">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#22261f]">
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 leading-7 text-white/65">
          {project.description}
        </p>
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {visibleTechnologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70"
            >
              {technology}
            </li>
          ))}
          {remainingTechnologies > 0 && (
            <li className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/50">
              +{remainingTechnologies}
            </li>
          )}
        </ul>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title} live site (opens in a new tab)`}
          className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-[#c8f169] underline-offset-4 hover:underline"
        >
          View live site <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

import { Link } from "@tanstack/react-router";
import { IMAGES, formatINRShort, type Project } from "@/lib/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1024}
        height={1024}
        loading="lazy"
        className="aspect-[16/9] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug">{project.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.tagline}</p>
        <div className="mt-4 text-sm">
          <span className="font-semibold text-leaf-deep">
            {project.goal ? `${formatINRShort(project.goal)} goal` : project.amountLabel}
          </span>
        </div>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
          <Link to="/donate" search={{ project: project.slug }} className="btn btn-donate !min-h-0 px-4 py-2 text-sm">
            Donate
          </Link>
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="btn btn-outline !min-h-0 px-4 py-2 text-sm"
          >
            Read more
          </Link>
        </div>
      </div>
    </article>
  );
}

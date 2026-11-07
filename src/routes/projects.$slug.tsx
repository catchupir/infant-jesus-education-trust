import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProgressBar } from "@/components/progress";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/lib/content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} | Infant Jesus Education Charitable Trust` },
      { name: "description", content: loaderData?.project.solution ?? "Project" },
      { property: "og:title", content: loaderData?.project.title ?? "Project" },
      { property: "og:description", content: loaderData?.project.tagline ?? "Project" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1024}
          height={1024}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/35" />
        <div className="container-x flex min-h-[380px] flex-col justify-center py-14 sm:py-20">
          <div className="max-w-2xl">
            <span className="badge-soft">Project</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-primary-foreground sm:text-4xl">
              {project.title}
            </h1>
            <p className="tamil mt-2 text-base text-primary-foreground/85">{project.taglineTa}</p>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_320px] sm:py-20">
        <div>
          <section>
            <span className="eyebrow">The problem</span>
            <h2 className="text-2xl font-bold">Why this project exists</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{project.need}</p>
          </section>

          <section className="mt-10">
            <span className="eyebrow">The solution</span>
            <h2 className="text-2xl font-bold">What we will do</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{project.solution}</p>
          </section>

          <section className="mt-10">
            <span className="eyebrow">What the money buys</span>
            <h2 className="text-2xl font-bold">Every rupee, itemised</h2>
            <div className="mt-5 overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary text-primary">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Item</th>
                    <th className="px-4 py-3 font-semibold">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {project.moneyBuys.map((row) => (
                    <tr key={row.item} className="border-t border-border align-top">
                      <td className="px-4 py-3 font-semibold text-primary">{row.item}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {project.amountLabel}. Detailed estimates and bills of quantities will be published on
              the Transparency page as the Trust finalises them.
            </p>
          </section>

          {project.phases && (
            <section className="mt-10">
              <span className="eyebrow">Phases</span>
              <h2 className="text-2xl font-bold">Funded in stages</h2>
              <ol className="mt-5 space-y-3">
                {project.phases.map((phase, i) => (
                  <li key={phase.name} className="card flex gap-4 p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-saffron text-sm font-bold text-saffron-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-semibold text-primary">{phase.name}</div>
                      <p className="mt-1 text-sm text-muted-foreground">{phase.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {project.raised !== undefined && project.goal && (
            <section className="mt-10">
              <span className="eyebrow">Progress</span>
              <div className="card p-5">
                <ProgressBar raised={project.raised} goal={project.goal} note="updated as gifts arrive" />
              </div>
            </section>
          )}

          <section className="mt-10">
            <span className="eyebrow">FAQs</span>
            <div className="mt-5 divide-y divide-border rounded-xl border border-border bg-card">
              {project.faqs.map((faq) => (
                <details key={faq.q} className="group p-4">
                  <summary className="cursor-pointer list-none font-semibold text-primary marker:hidden">
                    <span className="mr-2 inline-block transition-transform group-open:rotate-90">▸</span>
                    {faq.q}
                  </summary>
                  <p className="mt-2 pl-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky donate panel */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="text-lg font-bold">Fund this project</h2>
            <p className="mt-2 text-sm text-muted-foreground">{project.amountLabel}</p>
            <Link
              to="/donate"
              search={{ project: project.slug }}
              className="btn btn-donate mt-5 w-full text-base"
            >
              Donate to this project
            </Link>
            <Link to="/contact" className="btn btn-outline mt-3 w-full">
              Ask a question
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Tax benefit under 80G as applicable. Companies and foundations:{" "}
              <Link to="/donate" className="underline underline-offset-2">
                CSR funding details
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>

      {/* Other projects */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x">
          <h2 className="text-2xl font-bold">Other projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/lib/content";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "Fund the Higher Secondary Block (₹1.5 crore), science and computer labs, safe restrooms, the library, or sponsor a child's education at Good Samaritan High School, Nagamangalam, Trichy.",
      },
      { property: "og:title", content: "Projects — build Classes 11–12, labs and safe restrooms" },
      {
        property: "og:description",
        content:
          "Five ways to help 278 rural children finish school: classrooms, labs, restrooms, library, sponsorship.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <main>
      <PageHero
        eyebrow="Projects"
        title="Five projects. One goal: no child stops studying."
        titleTa="ஐந்து திட்டங்கள். ஒரே இலக்கு: எந்தக் குழந்தையும் படிப்பை நிறுத்தக் கூடாது."
        intro="Each project page shows the need, the plan, exactly what the money buys, and how progress will be reported."
      />

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Project needs and amounts</caption>
            <thead className="bg-secondary text-primary">
              <tr>
                <th className="px-4 py-3 font-semibold">Project</th>
                <th className="px-4 py-3 font-semibold">Need</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.slug} className="border-t border-border align-top">
                  <td className="px-4 py-3 font-semibold text-primary">
                    <Link
                      to="/projects/$slug"
                      params={{ slug: p.slug }}
                      className="underline-offset-4 hover:underline"
                    >
                      {p.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.solution}</td>
                  <td className="px-4 py-3 font-semibold text-leaf-deep">{p.amountLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 rounded-2xl bg-secondary/70 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold">Funding as a company or foundation?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Download our funding proposal and talk to us directly — we can arrange a school visit
            and share detailed estimates and a schedule of works.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/donate" className="btn btn-primary">
              CSR &amp; company funding
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Schedule a visit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

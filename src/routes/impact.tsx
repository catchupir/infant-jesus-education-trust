import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { AnimatedCounter } from "@/components/counter";
import { FACTS, IMAGES, RESULT_YEARS } from "@/lib/content";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Our Impact | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "278 students, 144 girls, 100% Class 10 pass results every year since 2011, zero government grants. See what your support achieves at Good Samaritan High School, Nagamangalam, Trichy.",
      },
      { property: "og:title", content: "Our Impact — 100% Class 10 results every year" },
      {
        property: "og:description",
        content:
          "278 children · 144 girls · 100% Class 10 pass rate every year since 2011 · ₹0 government aid.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Impact,
});

function Impact() {
  const maxStrength = Math.max(...FACTS.classStrength.map((c) => c.total));

  return (
    <main>
      <PageHero
        eyebrow="Our impact"
        title="Proof, not promises."
        titleTa="வாக்குகள் அல்ல, ஆதாரங்கள்."
        intro="Since 2011, every child who wrote the Class 10 board examination from this school has passed it. Here are the numbers."
      />

      {/* Counters */}
      <section className="border-b border-border bg-card">
        <div className="container-x grid grid-cols-2 gap-8 py-10 sm:py-12 lg:grid-cols-4">
          <AnimatedCounter value={278} label="Students on roll" />
          <AnimatedCounter value={144} label="Girls" />
          <AnimatedCounter value={100} suffix="%" label="Class 10 pass rate" />
          <AnimatedCounter value={15} suffix="+" label="Years of unbroken results" />
        </div>
      </section>

      {/* Results timeline */}
      <section className="container-x py-14 sm:py-20">
        <span className="eyebrow">Board results</span>
        <h2 className="text-3xl font-bold">100% pass, every year, since 2011</h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          The Class 10 (SSLC) board examination pass rate. Year-wise pass percentages and toppers'
          details will be published here as the Trust shares them.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
          {RESULT_YEARS.map((year) => (
            <div key={year} className="card p-3 text-center">
              <div className="text-xs font-semibold text-muted-foreground">{year}</div>
              <div className="mt-1 text-lg font-extrabold text-leaf-deep">100%</div>
            </div>
          ))}
        </div>
      </section>

      {/* Class strength */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x grid items-start gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Who sits in our classrooms</span>
            <h2 className="text-3xl font-bold">Class-wise strength</h2>
            <div className="mt-8 space-y-4">
              {FACTS.classStrength.map((c) => (
                <div key={c.cls}>
                  <div className="flex justify-between text-sm font-medium">
                    <span>{c.cls}</span>
                    <span className="text-muted-foreground">{c.total} children</span>
                  </div>
                  <div className="progress-track mt-1.5">
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.round((c.total / maxStrength) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">Boys &amp; girls</span>
            <h2 className="text-3xl font-bold">A school where girls lead</h2>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="card p-6 text-center">
                <div className="text-4xl font-extrabold text-primary">{FACTS.boys}</div>
                <div className="mt-2 text-sm font-medium text-muted-foreground">Boys</div>
              </div>
              <div className="card p-6 text-center">
                <div className="text-4xl font-extrabold text-leaf-deep">{FACTS.girls}</div>
                <div className="mt-2 text-sm font-medium text-muted-foreground">Girls</div>
              </div>
            </div>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              144 of our 278 students are girls. About {FACTS.girlsReadyFor1112} of them are ready
              for Classes 11 and 12 — and today there is no classroom to receive them.
            </p>
            <Link to="/donate" search={{ project: "higher-secondary-block" }} className="btn btn-donate mt-6">
              Build their classrooms
            </Link>
          </div>
        </div>
      </section>

      {/* Who our children are */}
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-2 sm:py-20">
        <img
          src={IMAGES.classroom}
          alt="Students at their desks in a modest classroom"
          width={1024}
          height={1024}
          loading="lazy"
          className="rounded-2xl object-cover shadow-lg"
        />
        <div>
          <span className="eyebrow">Our children</span>
          <h2 className="text-3xl font-bold">First-generation learners from our villages</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Our children are Dalit, orphan, semi-orphan and first-generation learners from
              families of agricultural and daily-wage workers in the villages around
              Nagamangalam.
            </p>
            <p>
              For most of them, this school is the only place where education is possible. Without
              Classes 11 and 12 here, the journey ends at Class 10 — and for many girls it ends in
              a small factory.
            </p>
            <p>
              The alumni who did finish — teachers, nurses, soldiers, engineers — are the proof
              that what this school gives changes a family for generations.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FACTS, IMAGES, MILESTONES } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us | Infant Jesus Education Charitable Trust — Trichy",
      },
      {
        name: "description",
        content:
          "The story of Infant Jesus Education Charitable Trust and Good Samaritan High School: founded in 1998, serving Dalit, orphan and low-income children in Nagamangalam, Trichy, with no government aid.",
      },
      { property: "og:title", content: "About Infant Jesus Education Charitable Trust" },
      {
        property: "og:description",
        content:
          "Founded 1998 · school taken over in 2011 · 278 children today · recognised by the CEO, Tiruchirappalli · fully self-financed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main>
      <PageHero
        eyebrow="About us"
        title="Education is the only inheritance we can give every child."
        titleTa="ஒவ்வொரு குழந்தைக்கும் நாம் தரக்கூடிய ஒரே சொத்து கல்வி."
        intro="A Tamil-medium, self-financed, non-profit school run by the Trust for the poorest children of the villages around Nagamangalam, Trichy."
      />

      {/* Story */}
      <section className="container-x grid items-start gap-10 py-14 lg:grid-cols-2 sm:py-20">
        <div>
          <span className="eyebrow">Our story</span>
          <h2 className="text-3xl font-bold">From a small village school to 278 children</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              The school was founded in {FACTS.founded} by Fr. Maria Soosai to give the children of
              landless and daily-wage families around Nagamangalam a school of their own. In{" "}
              {FACTS.trustTakeover}, the charitable trust took it over and made its education work
              a permanent commitment.
            </p>
            <p>
              Today Good Samaritan High School teaches Classes 6 to 10 in Tamil medium — 278
              children, 144 of them girls — with 1 headmaster, 9 trained teachers and 4 support
              staff. Every year since 2011, every single child has passed the Class 10 board exam.
            </p>
            <p>
              The school receives <strong className="text-foreground">no government aid</strong>. It
              runs on a small student contribution and the gifts of friends and well-wishers —
              about {FACTS.annualRunningCost} a year for salaries and electricity.
            </p>
          </div>
        </div>
        <img
          src={IMAGES.courtyard}
          alt="Children playing in the school courtyard during assembly"
          width={1024}
          height={1024}
          loading="lazy"
          className="rounded-2xl object-cover shadow-lg"
        />
      </section>

      {/* Mission & values */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x grid gap-8 md:grid-cols-3">
          <div className="card p-6">
            <h3 className="text-lg font-bold">Our mission</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              To bring quality education to the most rural and marginalised children around
              Nagamangalam — and to keep them in school until they finish it.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-bold">No distinctions</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The school makes no distinction of rich or poor, community or creed. Children of
              every background sit, learn and eat together.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-bold">Character first</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Alongside academics, the school forms character — discipline, honesty, respect and
              care for the weaker classmate.
            </p>
          </div>
        </div>
      </section>

      {/* The two trusts */}
      <section className="container-x py-14 sm:py-20">
        <span className="eyebrow">The trusts</span>
        <h2 className="text-3xl font-bold">One family of service</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h3 className="text-lg font-bold">Infant Jesus Education Charitable Trust</h3>
            <p className="mt-2 text-sm text-muted-foreground">Education work — runs the school.</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>· Runs Good Samaritan High School (since 2011)</li>
              <li>· About 1,000 children supported in their education</li>
              <li>· Registered charitable trust, 12A/12AB in process</li>
            </ul>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-bold">Infant Jesus Charitable Trust (1998)</h3>
            <p className="mt-2 text-sm text-muted-foreground">Wider charitable work in the villages.</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>· Holds FCRA registration for foreign contributions</li>
              <li>· 100 cows given to poor families</li>
              <li>· 32 houses built for the homeless</li>
            </ul>
          </div>
        </div>

        {/* Milestones */}
        <ol className="mt-12 space-y-0 border-l-2 border-saffron/40 pl-6">
          {MILESTONES.map((m) => (
            <li key={m.year} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-saffron bg-card" />
              <div className="text-sm font-bold text-leaf-deep">{m.year}</div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Founder */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-3">
          <img
            src={IMAGES.founderPortrait}
            alt="Rev. Fr. S. Ignacimuthu, Managing Trustee"
            width={1024}
            height={1024}
            loading="lazy"
            className="mx-auto w-full max-w-sm rounded-2xl object-cover shadow-lg"
          />
          <div className="lg:col-span-2">
            <span className="eyebrow">Meet the Managing Trustee</span>
            <h2 className="text-3xl font-bold">Rev. Fr. S. Ignacimuthu</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                A diocesan priest of the Diocese of Tiruchirappalli (ordained 2 May 1991), Fr.
                Ignacimuthu has spent his ministry among the poorest villages of the diocese. Under
                his leadership the Trust took over the school in 2011 and set one rule: no child
                from a poor family is turned away for lack of fees.
              </p>
              <p>
                He visits the school every week, teaches religion classes, and personally knows the
                family circumstances of most of the 278 children.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Staff & recognition */}
      <section className="container-x grid gap-8 py-14 md:grid-cols-2 sm:py-20">
        <div>
          <span className="eyebrow">Our staff</span>
          <h2 className="text-2xl font-bold">The people behind the results</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{FACTS.staff}</p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Several teachers have served here for over a decade, accepting salaries well below what
            town schools pay, because they believe in these children.
          </p>
        </div>
        <div>
          <span className="eyebrow">Recognition</span>
          <h2 className="text-2xl font-bold">Standing with the education department</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{FACTS.recognition}</p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            The recognition order also requires replacing tin-sheet roofs with RCC — one more
            reason the new block matters.
          </p>
          <Link to="/transparency" className="btn btn-outline mt-6">
            See documents
          </Link>
        </div>
      </section>
    </main>
  );
}

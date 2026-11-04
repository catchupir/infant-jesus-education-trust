import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatedCounter } from "@/components/counter";
import { ProgressBar } from "@/components/progress";
import { ProjectCard } from "@/components/project-card";
import { FACTS, IMAGES, PROJECTS, formatINR } from "@/lib/content";
import { useLanguage } from "@/lib/language";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Infant Jesus Education Charitable Trust | Good Samaritan High School, Trichy — Donate for Rural Education",
      },
      {
        name: "description",
        content:
          "Support Good Samaritan High School in Nagamangalam, Trichy — a Tamil-medium, self-financed school for poor and marginalised children, with 100% Class 10 results every year. Fund Class 11–12 classrooms, labs, restrooms and child sponsorships.",
      },
      { property: "og:title", content: "Every child in our villages deserves to finish school" },
      {
        property: "og:description",
        content:
          "Help Infant Jesus Education Charitable Trust build Classes 11–12, labs and safe restrooms for 278 children at Good Samaritan High School, Trichy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { lang, t } = useLanguage();
  const featured = PROJECTS.find((p) => p.featured)!;
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <main>
      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={IMAGES.heroStudents}
          alt="Smiling schoolchildren in uniform outside the school building"
          width={1024}
          height={1024}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/85 via-primary/70 to-primary/30" />
        <div className="container-x flex min-h-[540px] max-w-[72rem] flex-col justify-center py-16 sm:py-24">
          <div className="max-w-2xl">
            <span className="badge-soft">{SITE_TAGLINE}</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl">
              {t("hero.title")}
            </h1>
            <p className="tamil mt-3 text-base text-primary-foreground/85 sm:text-lg">{t("hero.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/donate" className="btn btn-donate text-base">
                {t("cta.donateNow")}
              </Link>
              <Link to="/projects" className="btn btn-outline-light text-base">
                {t("cta.seeProjects")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Impact counters */}
      <section className="border-b border-border bg-card">
        <div className="container-x grid grid-cols-2 gap-8 py-10 text-center sm:py-12 lg:grid-cols-5">
          <AnimatedCounter value={278} label={t("common.students")} />
          <AnimatedCounter value={144} label={t("common.girls")} />
          <AnimatedCounter value={100} suffix="%" label={t("common.results")} />
          <AnimatedCounter value={15} suffix="+" label={t("common.years")} />
          <AnimatedCounter value={0} prefix="" label={t("common.noGovtAid")} isText={false} />
        </div>
      </section>

      {/* 3 — The problem */}
      <section className="container-x grid items-center gap-10 py-14 lg:grid-cols-2 sm:py-20">
        <div>
          <span className="eyebrow">The problem</span>
          <h2 className="text-3xl font-bold leading-snug">After Class 10, the road ends.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            "After Class 10, the nearest school is closed. Many of our children, especially girls,
            drop out and go to work in small factories. We have no building for Classes 11 and 12."
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Our children are Dalit, orphan, semi-orphan and first-generation learners from the
            villages around Nagamangalam. The school gives them a real chance — 100% Class 10
            results every year since 2011 — but today that chance stops at Class 10.
          </p>
        </div>
        <img
          src={IMAGES.schoolBuilding}
          alt="The existing school building with its tin-sheet roof"
          width={1024}
          height={1024}
          loading="lazy"
          className="rounded-2xl object-cover shadow-lg"
        />
      </section>

      {/* 4 — Featured project */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <img
            src={featured.image}
            alt={featured.imageAlt}
            width={1024}
            height={1024}
            loading="lazy"
            className="rounded-2xl object-cover shadow-lg"
          />
          <div>
            <span className="eyebrow">Featured project</span>
            <h2 className="text-3xl font-bold leading-snug">{featured.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{featured.need}</p>
            <div className="mt-6 rounded-2xl border border-border bg-card p-5">
              <ProgressBar
                raised={featured.raised ?? 0}
                goal={featured.goal ?? 0}
                note="fundraising is just beginning"
              />
              <p className="mt-4 text-sm text-muted-foreground">
                {featured.amountLabel}. Every gift, large or small, builds the classrooms where
                Classes 11 and 12 will sit.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/donate" search={{ project: featured.slug }} className="btn btn-donate">
                  {t("cta.donateToProject")}
                </Link>
                <Link to="/projects/$slug" params={{ slug: featured.slug }} className="btn btn-outline">
                  {t("cta.readPlan")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Other projects */}
      <section className="container-x py-14 sm:py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">What needs doing</span>
          <h2 className="text-3xl font-bold">Other ways to help</h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/projects" className="btn btn-outline">
            {t("cta.seeProjects")}
          </Link>
        </div>
      </section>

      {/* 6 — Girl child banner */}
      <section className="relative isolate overflow-hidden">
        <img
          src={IMAGES.girlsStudying}
          alt="Schoolgirls studying attentively in class"
          width={1024}
          height={1024}
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-primary/80" />
        <div className="container-x py-16 text-center sm:py-24">
          <p className="tamil mx-auto max-w-3xl text-2xl font-bold leading-relaxed text-primary-foreground sm:text-4xl">
            {t("girl.banner")}
          </p>
          <Link
            to="/donate"
            search={{ project: "sponsor-a-child" }}
            className="btn btn-donate mt-8 text-base"
          >
            {t("cta.donateNow")}
          </Link>
        </div>
      </section>

      {/* 7 — Who we are */}
      <section className="container-x grid items-center gap-10 py-14 sm:py-20">
        <img
          src={IMAGES.founderPortrait}
          alt="Rev. Fr. S. Ignacimuthu, Managing Trustee"
          width={1024}
          height={1024}
          loading="lazy"
          className="mx-auto w-full max-w-sm rounded-2xl object-cover shadow-lg"
        />
        <div>
          <span className="eyebrow">Who we are</span>
          <h2 className="text-3xl font-bold">A promise kept since 1998</h2>
          <blockquote className="mt-4 border-l-4 border-saffron pl-4 text-base leading-relaxed text-muted-foreground">
            "Every rupee we receive becomes a bench, a book, a teacher's salary or a classroom wall.
            I have watched children who had nothing walk out of this school with results their
            villages had never seen. Help me finish what we started — Classes 11 and 12."
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-primary">
            Rev. Fr. S. Ignacimuthu — Managing Trustee, Diocese of Tiruchirappalli
          </p>
          <Link to="/about" className="btn btn-outline mt-6">
            {t("cta.learnMore")}
          </Link>
        </div>
      </section>

      {/* 8 — Student voices */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Student voices</span>
            <h2 className="text-3xl font-bold">In their own words</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Stories from our students and alumni, shared with their families' consent.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { quote: "I want to become a nurse and come back to work near my village.", who: "A Class 9 student" },
              { quote: "My parents work in the fields. This school was the first place anyone asked me what I dream of.", who: "A Class 10 student" },
              { quote: "Because of this school, my younger sister will sit for her board exam — not a factory floor.", who: "An alumna" },
            ].map((s) => (
              <figure key={s.who} className="card p-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-saffron" aria-hidden="true">
                  <path d="M9.5 8C7 8 5 10 5 12.5S7 17 9.5 17c.4 0 .8-.05 1.2-.14A7.4 7.4 0 0 1 7 19h3.5c2.5 0 4.5-2 4.5-4.5S13 10 10.5 10h-1z" />
                  <path d="M18.5 8C16 8 14 10 14 12.5S16 17 18.5 17c.4 0 .8-.05 1.2-.14A7.4 7.4 0 0 1 16 19h3.5c2.5 0 4.5-2 4.5-4.5S22 10 19.5 10h-1z" />
                </svg>
                <blockquote className="mt-3 text-sm leading-relaxed text-muted-foreground">"{s.quote}"</blockquote>
                <figcaption className="mt-3 text-xs font-semibold text-primary">{s.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — Trust & transparency strip */}
      <section className="border-y border-border bg-card py-10">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold text-primary">
          <span className="badge-soft">Recognised — CEO, Tiruchirappalli</span>
          <span className="badge-soft">12A/12AB · application in process</span>
          <span className="badge-soft">80G tax benefit · as applicable</span>
          <span className="badge-soft">FCRA held by Infant Jesus Charitable Trust</span>
          <Link to="/transparency" className="text-leaf-deep underline underline-offset-4 hover:text-leaf">
            See our documents →
          </Link>
        </div>
      </section>

      {/* 10 — Final CTA */}
      <section className="container-x py-16 text-center sm:py-24">
        <p className="mx-auto max-w-2xl text-2xl font-bold leading-snug sm:text-3xl">{t("final.cta")}</p>
        <p className="tamil mt-2 text-base text-muted-foreground">{t("final.help")}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {["₹500", "₹1,000", "₹5,000", "₹10,000"].map((amt) => (
            <Link
              key={amt}
              to="/donate"
              search={{ amount: amt.replace(/[^0-9]/g, "") }}
              className="chip"
            >
              {amt}
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/donate" className="btn btn-donate text-base">
            {t("cta.donateNow")}
          </Link>
        </div>
      </section>
    </main>
  );
}

const SITE_TAGLINE = "A self-financed, non-profit school · No government aid";

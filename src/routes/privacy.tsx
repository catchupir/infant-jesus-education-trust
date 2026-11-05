import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/content";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Infant Jesus Education Charitable Trust" },
      {
        name: "description",
        content: "How the Trust collects, uses and protects donor and visitor information.",
      },
      { property: "og:title", content: "Privacy Policy" },
      { property: "og:description", content: "How the Trust handles your information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Privacy policy" />
      <section className="container-x max-w-2xl py-14 sm:py-20">
        <p className="mb-6 rounded-xl bg-saffron-soft px-4 py-3 text-xs font-medium text-saffron-foreground">
          Draft for review by the Trust's auditor or CA before launch.
        </p>
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">1. What we collect</h2>
            <p>
              When you donate or write to us, we collect your name, email, phone, PAN (only if you
              request an 80G receipt), address and your message. We collect nothing else, and we
              never sell or rent your information.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">2. How we use it</h2>
            <p>
              To process your gift, send receipts, share progress updates you have asked for, and
              meet statutory accounting requirements. PAN is used solely for tax receipts and is
              stored securely.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">3. Children's photographs</h2>
            <p>
              Photographs of students are published only with parental consent. If you are a parent
              or guardian and want a photograph removed, write to us and we will take it down.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">4. Cookies</h2>
            <p>
              This site uses minimal, functional storage only (for example, your language choice).
              No advertising or third-party tracking cookies are set.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">5. Contact</h2>
            <p>
              Privacy questions: {SITE.contactPerson}, {SITE.address}.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

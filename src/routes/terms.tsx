import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Infant Jesus Education Charitable Trust" },
      { name: "description", content: "Terms governing use of this website and donations." },
      { property: "og:title", content: "Terms of Use" },
      { property: "og:description", content: "Terms governing use of this website and donations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Terms of use" />
      <section className="container-x max-w-2xl py-14 sm:py-20">
        <p className="mb-6 rounded-xl bg-saffron-soft px-4 py-3 text-xs font-medium text-saffron-foreground">
          Draft for review by the Trust's auditor or CA before launch.
        </p>
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">1. About the site</h2>
            <p>
              This website is operated by the Infant Jesus Education Charitable Trust to share
              information about Good Samaritan High School and to receive donations.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">2. Donations</h2>
            <p>
              Donations are voluntary and, once accepted by the Trust, are non-refundable except as
              described in the refund policy. Funds are applied to the purpose selected by the
              donor; where that purpose is complete or impractical, the Trust may apply the gift to
              the nearest comparable need and will say so.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">3. Accuracy</h2>
            <p>
              Figures shown (students, results, costs) reflect the Trust's records. Project
              estimates marked "estimate being prepared" are indicative until final bills of
              quantities are published.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">4. Copyright</h2>
            <p>
              Text and photographs on this site belong to the Trust. You may share them with
              attribution for non-commercial purposes supporting the school.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

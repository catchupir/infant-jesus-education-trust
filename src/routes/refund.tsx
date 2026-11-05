import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "Refund Policy | Infant Jesus Education Charitable Trust" },
      { name: "description", content: "Our policy on refunds of donations." },
      { property: "og:title", content: "Refund Policy" },
      { property: "og:description", content: "Our policy on refunds of donations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Refund,
});

function Refund() {
  return (
    <main>
      <PageHero eyebrow="Legal" title="Refund policy" />
      <section className="container-x max-w-2xl py-14 sm:py-20">
        <p className="mb-6 rounded-xl bg-saffron-soft px-4 py-3 text-xs font-medium text-saffron-foreground">
          Draft for review by the Trust's auditor or CA before launch.
        </p>
        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">1. General rule</h2>
            <p>
              Donations are voluntary gifts and are generally non-refundable, since funds are
              applied to the school's needs as they arrive.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">2. Exceptions</h2>
            <p>
              We will refund in full if: (a) a donation was made in error or duplicated; (b) a
              donation was made fraudulently in your name; or (c) a donor mistakenly gives more
              than intended. Requests must reach us within 14 days of payment.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-primary">3. How to request</h2>
            <p>
              Write to the Trust with the payment reference, date and amount. Approved refunds are
              returned to the original payment method within 10 working days.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { FACTS, PROJECTS } from "@/lib/content";

export const Route = createFileRoute("/transparency")({
  head: () => ({
    meta: [
      { title: "Transparency | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "Documents, finances and FAQs: how Infant Jesus Education Charitable Trust uses every donation for Good Samaritan High School — registration, 12A/12AB, 80G, FCRA and the school recognition order.",
      },
      { property: "og:title", content: "Transparency — documents, finances, FAQs" },
      {
        property: "og:description",
        content:
          "See exactly how funds are used: ₹16 lakh a year in running costs, itemised project budgets and downloadable documents.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Transparency,
});

const DOCS = [
  { name: "Trust registration certificate", status: "To be uploaded" },
  { name: "12A / 12AB registration", status: "Number to be confirmed" },
  { name: "80G certificate", status: "Number and validity to be confirmed" },
  { name: "FCRA registration — Infant Jesus Charitable Trust", status: "To be uploaded" },
  { name: "School recognition order — CEO, Tiruchirappalli (Proc. No. 5427/E2/2020)", status: "To be uploaded" },
  { name: "Audited financial statements", status: "Annual — to be uploaded" },
  { name: "Project estimates & bills of quantities", status: "Being finalised" },
];

const FAQS = [
  {
    q: "Who runs the school?",
    a: "Good Samaritan High School is run by Infant Jesus Education Charitable Trust under Managing Trustee Rev. Fr. S. Ignacimuthu, a diocesan priest of the Diocese of Tiruchirappalli. The school is Tamil medium, self-financed and non-profit.",
  },
  {
    q: "Is my donation tax-deductible?",
    a: "The Trust's 12A/12AB and 80G numbers are being confirmed and will be published here with their validity dates. Until then we say tax benefit 'as applicable' and do not promise a deduction.",
  },
  {
    q: "How will I know the money was used?",
    a: "Every rupee is reported project-wise: raised amounts and goals are shown on each project page, building progress is photographed and dated, and audited accounts are published annually.",
  },
  {
    q: "Can I visit the school?",
    a: "Yes — donors and well-wishers are always welcome. Contact us to arrange a visit; the school is about 8 km from Trichy New Bus Stand on the Madurai Main Road.",
  },
  {
    q: "Does the school receive government aid?",
    a: "No. The recognition order covers self-finance sections, which never receive government aid. The school runs on a small student contribution and donations — about ₹16 lakh a year.",
  },
];

function Transparency() {
  return (
    <main>
      <PageHero
        eyebrow="Transparency"
        title="Where every rupee goes."
        titleTa="ஒரு ரூபாய் எங்குச் செல்கிறது என்று தெரிந்து கொள்ளுங்கள்."
        intro="We ask for trust and show the working: documents, finances, and straight answers."
      />

      {/* Finances */}
      <section className="container-x py-14 sm:py-20">
        <span className="eyebrow">Finances</span>
        <h2 className="text-3xl font-bold">What it costs to run the school</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <div className="text-3xl font-extrabold text-primary">{FACTS.annualRunningCost}</div>
            <div className="mt-1 text-sm font-medium text-muted-foreground">Annual running cost</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Teacher salaries and electricity — covered today by a small student contribution and
              gifts from friends and well-wishers.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-3xl font-extrabold text-primary">₹0</div>
            <div className="mt-1 text-sm font-medium text-muted-foreground">Government aid</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Self-finance sections never receive government aid. Donors are the reason the school
              exists.
            </p>
          </div>
          <div className="card p-6">
            <div className="text-3xl font-extrabold text-primary">₹1.5 Cr</div>
            <div className="mt-1 text-sm font-medium text-muted-foreground">Classroom block goal</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Phase 1 of the Higher Secondary Block: 8 RCC-roofed classrooms for Classes 11 and 12.
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Project funding needs</caption>
            <thead className="bg-secondary text-primary">
              <tr>
                <th className="px-4 py-3 font-semibold">Project</th>
                <th className="px-4 py-3 font-semibold">Amount needed</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.map((p) => (
                <tr key={p.slug} className="border-t border-border">
                  <td className="px-4 py-3 font-semibold text-primary">{p.title}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.amountLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Documents */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x">
          <span className="eyebrow">Documents</span>
          <h2 className="text-3xl font-bold">Read the paperwork yourself</h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Each document becomes downloadable here as the Trust digitises it. Until then, any
            document is available on request.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {DOCS.map((d) => (
              <div key={d.name} className="card flex items-center justify-between gap-4 p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron-soft text-sm font-bold text-saffron-foreground">
                    PDF
                  </span>
                  <span className="text-sm font-semibold text-primary">{d.name}</span>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                  {d.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="container-x py-14 sm:py-20">
        <span className="eyebrow">Updates</span>
        <h2 className="text-3xl font-bold">Building progress, dated and photographed</h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Once the Higher Secondary Block is funded, this page will carry dated photographs of every
          stage — foundation, walls, roof, finishing — so donors can watch the money become
          classrooms.
        </p>
      </section>

      {/* FAQs */}
      <section className="bg-secondary/60 py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <span className="eyebrow">FAQs</span>
          <h2 className="text-3xl font-bold">Questions donors actually ask</h2>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQS.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-primary marker:hidden">
                  <span className="mr-2 inline-block transition-transform group-open:rotate-90">▸</span>
                  {f.q}
                </summary>
                <p className="mt-2 pl-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/contact" className="btn btn-outline">
              Still have a question? Ask us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

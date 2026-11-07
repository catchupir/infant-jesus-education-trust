import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { PROJECTS, SITE } from "@/lib/content";
import { useLanguage } from "@/lib/language";

type Search = {
  project?: string | undefined;
  amount?: string | undefined;
};

export const Route = createFileRoute("/donate")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    project: typeof search["project"] === "string" ? search["project"] : undefined,
    amount: typeof search["amount"] === "string" ? search["amount"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Donate | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "Donate to build Classes 11–12, science labs, safe restrooms and a library for 278 rural children at Good Samaritan High School, Trichy. 80G tax benefit as applicable.",
      },
      { property: "og:title", content: "Donate — keep a child in school" },
      {
        property: "og:description",
        content: "₹500 buys a month of books and meals for a child. Fund classrooms, labs and restrooms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Donate,
});

const AMOUNTS = ["500", "1000", "5000", "10000"];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn btn-outline !min-h-0 px-3 py-1.5 text-xs"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          // clipboard unavailable
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? "Copied!" : `Copy ${label}`}
    </button>
  );
}

function Donate() {
  const { t } = useLanguage();
  const { project: projectParam, amount: amountParam } = Route.useSearch();
  const [project, setProject] = useState(projectParam ?? "general");
  const [amount, setAmount] = useState(amountParam ?? "");
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [submitted, setSubmitted] = useState(false);
  const [wants80G, setWants80G] = useState(false);

  const effectiveAmount = customAmount ? customAmount : amount;

  const projectOptions = [
    { value: "general", label: "General fund — where most needed" },
    ...PROJECTS.map((p) => ({ value: p.slug, label: p.title })),
  ];

  if (submitted) {
    return (
      <main>
        <PageHero
          eyebrow="Thank you"
          title="Thank you for standing with our children."
          titleTa="நமது குழந்தைகளுக்கு உதவியதற்கு நன்றி."
        />
        <section className="container-x py-14 sm:py-20">
          <div className="card mx-auto max-w-xl p-8 text-center">
            <div className="text-5xl">🙏</div>
            <h2 className="mt-4 text-2xl font-bold">Your pledge is noted</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {frequency === "monthly" ? "A monthly gift" : "A gift"} of ₹{effectiveAmount || "—"} towards{" "}
              {project === "general" ? "the general fund" : PROJECTS.find((p) => p.slug === project)?.title}
              . Our team will contact you on the details you shared to complete the payment and send
              your receipt.
            </p>
            {wants80G && (
              <p className="mt-3 text-xs text-muted-foreground">
                Your 80G receipt will be issued once the Trust confirms its 80G registration
                details (in process).
              </p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn btn-outline">
                Back to home
              </Link>
              <Link to="/transparency" className="btn btn-primary">
                How funds are used
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <PageHero
        eyebrow="Donate"
        title="Give a child the whole journey — not just half of it."
        titleTa="ஒரு குழந்தைக்குப் பாதி பயணமல்ல, முழுப் பயணமும் தாருங்கள்."
        intro={t("final.cta")}
      />

      <section className="container-x grid gap-10 py-14 lg:grid-cols-2 sm:py-20">
        {/* Left — form */}
        <div>
          <div className="card p-6">
            <h2 className="text-xl font-bold">Make a gift</h2>

            <div className="mt-5">
              <label className="label" htmlFor="donate-project">
                Choose where your gift goes
              </label>
              <select
                id="donate-project"
                className="input"
                value={project}
                onChange={(e) => setProject(e.target.value)}
              >
                {projectOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 flex rounded-xl border border-input p-1" role="group" aria-label="Frequency">
              {(["once", "monthly"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  aria-pressed={frequency === f}
                  className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold ${
                    frequency === f ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {f === "once" ? "One-time" : "Monthly"}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <span className="label">Amount (₹)</span>
              <div className="flex flex-wrap gap-2.5">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    className="chip"
                    data-active={amount === a && !customAmount}
                    onClick={() => {
                      setAmount(a);
                      setCustomAmount("");
                    }}
                  >
                    ₹{Number(a).toLocaleString("en-IN")}
                  </button>
                ))}
                <input
                  type="number"
                  min={1}
                  className="input !w-36"
                  placeholder="Other amount"
                  aria-label="Custom amount in rupees"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                />
              </div>
            </div>

            <form
              className="mt-6 grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div>
                <label className="label" htmlFor="d-name">Full name</label>
                <input id="d-name" required className="input" autoComplete="name" />
              </div>
              <div>
                <label className="label" htmlFor="d-email">Email</label>
                <input id="d-email" type="email" required className="input" autoComplete="email" />
              </div>
              <div>
                <label className="label" htmlFor="d-phone">Phone</label>
                <input id="d-phone" type="tel" className="input" autoComplete="tel" />
              </div>
              <div>
                <label className="label" htmlFor="d-pan">PAN <span className="font-normal text-muted-foreground">(needed for an 80G receipt)</span></label>
                <input id="d-pan" className="input uppercase" autoComplete="off" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="d-address">Address</label>
                <textarea id="d-address" rows={2} className="input" autoComplete="street-address" />
              </div>
              <label className="flex items-start gap-2.5 text-sm sm:col-span-2">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4"
                  checked={wants80G}
                  onChange={(e) => setWants80G(e.target.checked)}
                />
                <span>I want an 80G tax receipt (as applicable — the Trust's 80G number will be published once confirmed)</span>
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="btn btn-donate w-full text-base">
                  Give ₹{effectiveAmount ? Number(effectiveAmount).toLocaleString("en-IN") : "—"}{" "}
                  {frequency === "monthly" ? "every month" : "now"}
                </button>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Online card/UPI payments are being set up. Submitting this form records your
                  pledge — the Trust will contact you to complete the gift, or you can use the bank
                  transfer details below today.
                </p>
              </div>
            </form>
          </div>

          {/* Bank transfer */}
          <div className="card mt-6 p-6">
            <h3 className="text-lg font-bold">Bank transfer / UPI</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Indian-resident donors can transfer directly. Details are placeholders until the
              Trust's auditor confirms the account to publish.
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 rounded-lg bg-secondary/60 px-4 py-2.5">
                <dt className="text-muted-foreground">Account name</dt>
                <dd className="font-semibold text-primary">{SITE.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-secondary/60 px-4 py-2.5">
                <dt className="text-muted-foreground">Account &amp; IFSC</dt>
                <dd className="font-semibold text-primary">to be confirmed</dd>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-secondary/60 px-4 py-2.5">
                <dt className="text-muted-foreground">UPI ID</dt>
                <dd className="font-semibold text-primary">to be confirmed</dd>
              </div>
            </dl>
            <div className="mt-4 flex gap-3">
              <CopyButton text={SITE.name} label="account name" />
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-dashed border-input p-3">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded bg-secondary text-2xl">
                ▦
              </div>
              <p className="text-xs text-muted-foreground">
                UPI QR code will appear here once the Trust's payment account is confirmed.
              </p>
            </div>
          </div>
        </div>

        {/* Right — reassurance, CSR, international */}
        <div className="space-y-6">
          <div className="card border-leaf/30 bg-leaf-soft/40 p-6">
            <h3 className="text-lg font-bold text-leaf-deep">Your gift is safe</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/80">
              <li>· Tax benefit under Section 80G, as applicable</li>
              <li>· Receipt sent after every payment</li>
              <li>· Funds are reported project-wise on our{" "}
                <Link to="/transparency" className="underline underline-offset-2">Transparency page</Link>
              </li>
              <li>· PAN details are stored securely and used only for receipts</li>
            </ul>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold">Funding as a company? (CSR)</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Download our funding proposal, request a school visit, or ask for detailed estimates
              and a schedule of works. We will acknowledge your CSR budget range and reporting
              needs.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-primary !min-h-0 px-4 py-2 text-sm">
                CSR contact form
              </Link>
              <Link to="/transparency" className="btn btn-outline !min-h-0 px-4 py-2 text-sm">
                Documents
              </Link>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold">Donating from outside India?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Foreign contributions can only be received by the entity holding FCRA registration —
              <strong className="text-foreground"> Infant Jesus Charitable Trust (1998)</strong>,
              the sister trust that anchors this education work. Indian-resident donors contribute
              to Infant Jesus Education Charitable Trust. Final account routing for foreign donors
              will be published after confirmation by the Trust's auditor.
            </p>
          </div>

          <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
            <p className="tamil text-lg font-semibold leading-relaxed">{t("girl.banner")}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

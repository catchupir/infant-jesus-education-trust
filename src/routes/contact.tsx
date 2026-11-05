import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { SITE } from "@/lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Visit | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "Contact or visit Good Samaritan High School, Nagamangalam, Tiruchirappalli — Madurai Main Road, about 8 km from Trichy New Bus Stand. Donation, CSR and school-visit enquiries welcome.",
      },
      { property: "og:title", content: "Contact and visit the school" },
      {
        property: "og:description",
        content:
          "Madurai Main Rd, Nagamangalam, Tiruchirappalli 620012 · contact Rev. Fr. S. Ignacimuthu, Managing Trustee.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const TOPICS = ["Donation", "CSR / company funding", "School visit", "Other"];

function Contact() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);

  const mapsEmbed =
    "https://www.google.com/maps?q=MJXF%2BX77%20Madurai%20Main%20Rd%20Nagamangalam%20Tiruchirappalli%20Tamil%20Nadu%20620012&output=embed";
  const directions =
    "https://www.google.com/maps/dir/?api=1&destination=MJXF%2BX77%20Madurai%20Main%20Rd%20Nagamangalam%20Tiruchirappalli%20Tamil%20Nadu%20620012";

  return (
    <main>
      <PageHero
        eyebrow="Contact & visit"
        title="Come and see the school."
        titleTa="வந்து பள்ளியைப் பாருங்கள்."
        intro="Write to us about donations, CSR funding, arranging a visit, or anything else — we answer every message."
      />

      <section className="container-x grid gap-10 py-14 lg:grid-cols-2 sm:py-20">
        {/* Form */}
        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <div className="text-4xl">✉️</div>
              <h2 className="mt-3 text-2xl font-bold">Message received</h2>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Thank you for writing about "{topic}". The Trust will reply on the contact details
                you shared. For anything urgent, please call.
              </p>
              <button type="button" className="btn btn-outline mt-6" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-4"
            >
              <h2 className="text-xl font-bold">Write to us</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="c-name">Name</label>
                  <input id="c-name" required className="input" autoComplete="name" />
                </div>
                <div>
                  <label className="label" htmlFor="c-phone">Phone</label>
                  <input id="c-phone" type="tel" className="input" autoComplete="tel" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="c-email">Email</label>
                <input id="c-email" type="email" required className="input" autoComplete="email" />
              </div>
              <div>
                <label className="label" htmlFor="c-topic">What is this about?</label>
                <select id="c-topic" className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="c-message">Message</label>
                <textarea id="c-message" rows={5} required className="input" />
              </div>
              <button type="submit" className="btn btn-primary w-full text-base">
                Send message
              </button>
              <p className="text-xs text-muted-foreground">
                Messages go to the Trust's office. Company and CSR enquiries: please include your
                organisation name and budget range so we can prepare the right materials.
              </p>
            </form>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-bold">Reach us</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-primary">Address</dt>
                <dd className="mt-1 text-muted-foreground">
                  {SITE.address}
                  <br />
                  {SITE.addressNote}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-primary">Contact person</dt>
                <dd className="mt-1 text-muted-foreground">{SITE.contactPerson}</dd>
              </div>
              <div>
                <dt className="font-semibold text-primary">Phone</dt>
                <dd className="mt-1 text-muted-foreground">
                  {SITE.phone} <span className="text-xs">(placeholder — to be confirmed)</span>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-primary">Email</dt>
                <dd className="mt-1 text-muted-foreground">
                  to be confirmed <span className="text-xs">(placeholder)</span>
                </dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="btn btn-outline !min-h-0 px-4 py-2 text-sm">
                Call
              </a>
              <a
                href="https://wa.me/"
                className="btn btn-primary !min-h-0 px-4 py-2 text-sm"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a href={directions} target="_blank" rel="noreferrer" className="btn btn-outline !min-h-0 px-4 py-2 text-sm">
                Get directions
              </a>
            </div>
          </div>

          <div className="card overflow-hidden">
            <iframe
              title="Map — Good Samaritan High School, Nagamangalam, Trichy"
              src={mapsEmbed}
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold">Visiting hours</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              School days, 9:00 am – 4:30 pm (to be confirmed). Please write or call a day ahead so
              someone is free to walk you through the school — and to show you where the new block
              will rise.
            </p>
            <Link to="/donate" className="btn btn-donate mt-5 w-full">
              Donate now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { IMAGES } from "@/lib/content";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Infant Jesus Education Charitable Trust — Trichy" },
      {
        name: "description",
        content:
          "Photos of Good Samaritan High School, Nagamangalam, Trichy — classrooms, students, events and current buildings.",
      },
      { property: "og:title", content: "Gallery — life at Good Samaritan High School" },
      { property: "og:description", content: "Classrooms, students, events and current buildings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

const CATEGORIES = ["All", "Students", "Classrooms", "Current buildings"] as const;

const PHOTOS: {
  src: string;
  alt: string;
  caption: string;
  category: (typeof CATEGORIES)[number];
}[] = [
  {
    src: IMAGES.heroStudents,
    alt: "Schoolchildren in uniform smiling outside the school",
    caption: "Our children, on their way to morning assembly",
    category: "Students",
  },
  {
    src: IMAGES.courtyard,
    alt: "Children playing in the school courtyard",
    caption: "Break time in the courtyard",
    category: "Students",
  },
  {
    src: IMAGES.girlsStudying,
    alt: "Schoolgirls studying attentively in class",
    caption: "144 girls study here — about 60 are ready for Classes 11 and 12",
    category: "Classrooms",
  },
  {
    src: IMAGES.classroom,
    alt: "A modest classroom with worn wooden desks",
    caption: "A classroom today — benches worn by twenty years of learners",
    category: "Classrooms",
  },
  {
    src: IMAGES.schoolBuilding,
    alt: "The existing school building with a tin-sheet roof",
    caption: "The current building — the recognition order asks for RCC roofs",
    category: "Current buildings",
  },
  {
    src: IMAGES.restrooms,
    alt: "The current restroom block",
    caption: "The restrooms today — old, dark, and short of water",
    category: "Current buildings",
  },
  {
    src: IMAGES.scienceLab,
    alt: "Sparse laboratory equipment on a wooden counter",
    caption: "Science, taught today without a proper lab",
    category: "Classrooms",
  },
  {
    src: IMAGES.libraryBooks,
    alt: "A small library with modest shelves",
    caption: "The library — the norm is 5,000 books; we are far below",
    category: "Current buildings",
  },
];

function Gallery() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const photos = PHOTOS.filter((p) => category === "All" || p.category === category);
  const current = lightbox !== null ? photos[lightbox] : null;

  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="See the school for yourself."
        titleTa="பள்ளியை உங்கள் கண்களாலேயே பாருங்கள்."
        intro="Representative photographs until the school's own pictures are added — real children's photos will be published only with parental consent."
      />

      <section className="container-x py-14 sm:py-20">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className="chip !min-h-0 px-4 py-2 text-sm"
              data-active={category === c}
              onClick={() => {
                setCategory(c);
                setLightbox(null);
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p, i) => (
            <button
              key={p.src + p.caption}
              type="button"
              className="group text-left"
              onClick={() => setLightbox(i)}
              aria-label={`Open photo: ${p.caption}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                width={1024}
                height={1024}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover transition group-hover:opacity-90"
              />
              <p className="mt-2 text-sm font-medium text-muted-foreground">{p.caption}</p>
              <span className="text-xs text-muted-foreground/70">{p.category}</span>
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-secondary/70 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold">Visit us instead</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            The best way to know the school is to walk through it. Donors and well-wishers are
            always welcome.
          </p>
          <Link to="/contact" className="btn btn-primary mt-5">
            Arrange a visit
          </Link>
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-primary/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={() => setLightbox(null)}
        >
          <div className="max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} width={1024} height={1024} className="max-h-[80vh] w-auto rounded-xl object-contain" />
            <p className="mt-3 text-center text-sm text-primary-foreground">{current.caption}</p>
            <button
              type="button"
              className="btn btn-outline-light mx-auto mt-3 block !min-h-0 px-4 py-2 text-sm"
              onClick={() => setLightbox(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

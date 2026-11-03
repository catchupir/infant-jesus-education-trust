import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ta";

type Entry = { en: string; ta: string };

const dict: Record<string, Entry> = {
  // Brand
  "brand.name": {
    en: "Infant Jesus Education Charitable Trust",
    ta: "இன்ஃபன்ட் ஜீஸஸ் கல்வி அறக்கட்டளை",
  },
  "brand.short": {
    en: "Infant Jesus Education Trust",
    ta: "இன்ஃபன்ட் ஜீஸஸ் கல்வி அறக்கட்டளை",
  },
  "brand.tagline": {
    en: "Good Samaritan High School · Nagamangalam, Trichy",
    ta: "குட் சாமரிட்டன் மேல்நிலைப் பள்ளி · நாகமங்கலம், திருச்சிராப்பள்ளி",
  },

  // Navigation
  "nav.home": { en: "Home", ta: "முகப்பு" },
  "nav.about": { en: "About Us", ta: "எங்களைப் பற்றி" },
  "nav.impact": { en: "Our Impact", ta: "எங்கள் தாக்கம்" },
  "nav.projects": { en: "Projects", ta: "திட்டங்கள்" },
  "nav.donate": { en: "Donate", ta: "நன்கொடை" },
  "nav.transparency": { en: "Transparency", ta: "வெளிப்படைத்தன்மை" },
  "nav.gallery": { en: "Gallery", ta: "படத்தொகுப்பு" },
  "nav.contact": { en: "Contact", ta: "தொடர்பு" },
  "nav.menu": { en: "Menu", ta: "பட்டியல்" },

  // CTAs
  "cta.donateNow": { en: "Donate Now", ta: "இப்போது நன்கொடை அளிக்க" },
  "cta.donate": { en: "Donate", ta: "நன்கொடை" },
  "cta.seeProjects": { en: "See Our Projects", ta: "எங்கள் திட்டங்களைக் காண்க" },
  "cta.readMore": { en: "Read more", ta: "மேலும் படிக்க" },
  "cta.donateToProject": { en: "Donate to this project", ta: "இந்தத் திட்டத்துக்கு நன்கொடை" },
  "cta.readPlan": { en: "Read the plan", ta: "திட்டத்தைப் படிக்க" },
  "cta.contactUs": { en: "Contact us", ta: "தொடர்பு கொள்ள" },
  "cta.learnMore": { en: "Learn more", ta: "மேலும் அறிக" },

  // Hero
  "hero.title": {
    en: "Every child in our villages deserves to finish school.",
    ta: "நமது கிராமங்களின் ஒவ்வொரு குழந்தையும் பள்ளிப் படிப்பை முடிக்கத் தகுதியுடையவர்.",
  },
  "hero.sub": {
    en: "Good Samaritan High School gives children of poor families in Nagamangalam, Trichy a quality education — with 100% Class 10 results every year.",
    ta: "நாகமங்கலத்தில் வறுமையில் வாழும் குழந்தைகளுக்கு தரமான கல்வியை வழங்குகிறது — 2011 முதல் ஒவ்வொரு ஆண்டும் 10ஆம் வகுப்புத் தேர்வில் 100% தேர்ச்சி.",
  },

  // Girl child banner
  "girl.banner": {
    en: "144 girls study here. About 60 are ready for Class 11 and 12. Help them stay in school.",
    ta: "இங்கே 144 பெண்கள் படிக்கின்றனர். சுமார் 60 பேர் 11ஆம், 12ஆம் வகுப்புக்குத் தயாராக உள்ளனர். பள்ளியில் தொடர உதவுங்கள்.",
  },

  // Final CTA
  "final.cta": {
    en: "₹500 buys a month of books and meals for a child.",
    ta: "₹500 ஆனது ஒரு குழந்தைக்கு ஒரு மாதப் புத்தகங்களும் உணவும் வாங்கும்.",
  },
  "final.help": {
    en: "Your gift keeps a child in school.",
    ta: "உங்கள் நன்கொடை ஒரு குழந்தையைப் பள்ளியில் தொடர உதவும்.",
  },

  // Language toggle
  "lang.label": { en: "Language", ta: "மொழி" },
  "lang.en": { en: "English", ta: "English" },
  "lang.ta": { en: "தமிழ்", ta: "தமிழ்" },

  // Common
  "common.goal": { en: "Goal", ta: "இலக்கு" },
  "common.raised": { en: "Raised so far", ta: "இதுவரை திரட்டியது" },
  "common.amountNeeded": { en: "Needed", ta: "தேவை" },
  "common.students": { en: "Students", ta: "மாணவர்கள்" },
  "common.girls": { en: "Girls", ta: "பெண் மாணவிகள்" },
  "common.results": { en: "Class 10 pass rate", ta: "10ஆம் வகுப்புத் தேர்ச்சி" },
  "common.years": { en: "Years of service", ta: "ஆண்டுகள் சேவை" },
  "common.noGovtAid": { en: "Government grant", ta: "அரசு நிதி" },
  "common.zero": { en: "₹0 — fully self-financed", ta: "₹0 — முற்றிலும் சுயநிதி" },
};

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = "ijt-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ta" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ta" ? "ta" : "en";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable — session-only choice is fine
    }
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === "en" ? "ta" : "en");
  }, [lang, setLang]);

  const t = useCallback(
    (key: string) => {
      const entry = dict[key];
      if (!entry) return key;
      return entry[lang];
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LangContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

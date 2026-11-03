import heroStudents from "@/assets/hero-students.jpg";
import schoolBuilding from "@/assets/school-building.jpg";
import girlsStudying from "@/assets/girls-studying.jpg";
import classroom from "@/assets/classroom.jpg";
import scienceLab from "@/assets/science-lab.jpg";
import libraryBooks from "@/assets/library-books.jpg";
import restrooms from "@/assets/restrooms.jpg";
import courtyard from "@/assets/courtyard.jpg";
import founderPortrait from "@/assets/founder-portrait.jpg";
import logoMark from "@/assets/logo-mark.png";

export const IMAGES = {
  heroStudents,
  schoolBuilding,
  girlsStudying,
  classroom,
  scienceLab,
  libraryBooks,
  restrooms,
  courtyard,
  founderPortrait,
  logoMark,
};

export const SITE = {
  name: "Infant Jesus Education Charitable Trust",
  nameTa: "இன்ஃபன்ட் ஜீஸஸ் கல்வி அறக்கட்டளை",
  school: "Good Samaritan High School",
  address:
    "MJXF+X77, Madurai Main Rd, Nagamangalam, Tiruchirappalli, Tamil Nadu 620012",
  addressNote: "About 8 km from Trichy New Bus Stand towards Madurai",
  // Placeholder details — to be confirmed by the Trust before launch.
  phone: "+91 XXXXX XXXXX",
  email: "info@infantjesus trust.org — placeholder, to be confirmed",
  contactPerson: "Rev. Fr. S. Ignacimuthu, Managing Trustee",
};

export const FACTS = {
  students: 278,
  boys: 134,
  girls: 144,
  classStrength: [
    { cls: "Class 6", total: 49 },
    { cls: "Class 7", total: 49 },
    { cls: "Class 8", total: 58 },
    { cls: "Class 9", total: 65 },
    { cls: "Class 10", total: 57 },
  ],
  staff: "1 Headmaster · 9 B.T. teachers · 4 non-teaching staff",
  founded: 1998,
  trustTakeover: 2011,
  resultsSince: 2011,
  annualRunningCost: "₹16 lakh",
  girlsReadyFor1112: "about 60",
  recognition:
    "Recognised by the Chief Educational Officer, Tiruchirappalli — High School section (Classes 6–10), self-finance basis. Renewal from 2022 onward is in process. The school receives no government aid.",
};

export const RESULT_YEARS = Array.from(
  { length: new Date().getFullYear() - FACTS.resultsSince + 1 },
  (_, i) => FACTS.resultsSince + i,
);

export type Project = {
  slug: string;
  title: string;
  titleTa: string;
  tagline: string;
  taglineTa: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  goal?: number; // in rupees
  raised?: number; // placeholder until the Trust confirms
  amountLabel: string;
  need: string;
  solution: string;
  moneyBuys: { item: string; detail: string }[];
  phases?: { name: string; detail: string }[];
  donorsLabel?: string;
  faqs: { q: string; a: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "higher-secondary-block",
    title: "Higher Secondary Block (Classes 11–12)",
    titleTa: "மேல்நிலை வகுப்புக் கட்டிடம் (11, 12ஆம் வகுப்பு)",
    tagline: "So no child of ours has to stop studying after Class 10.",
    taglineTa: "எங்கள் ஒவ்வொரு குழந்தையும் 10ஆம் வகுப்புக்குப் பிறகு படிப்பை நிறுத்த வேண்டாம்.",
    image: schoolBuilding,
    imageAlt: "The current school building with its tin-sheet roof",
    featured: true,
    goal: 15_000_000,
    raised: 0,
    amountLabel: "₹1.5 crore covers the classroom building",
    need: "After Class 10, the nearest school with Classes 11 and 12 is out of reach. Many of our children — especially girls — drop out and go to work in small factories. We have no building for Classes 11 and 12.",
    solution:
      "Build a higher secondary block of 13 rooms — 8 classrooms, 4 laboratories and 1 office — so our students can complete Classes 11 and 12 in their own school, in their own villages.",
    moneyBuys: [
      { item: "8 classrooms", detail: "RCC-roofed classrooms for Classes 11 and 12" },
      { item: "4 laboratories", detail: "Physics, Chemistry, Biology and Computer Science" },
      { item: "1 office room", detail: "Staff and administration space" },
      { item: "Furniture & electricals", detail: "Benches, tables, fans, lights and wiring (separate estimate)" },
    ],
    phases: [
      { name: "Phase 1 — 8 classrooms", detail: "₹1.5 crore. The first and most urgent step." },
      { name: "Phase 2 — 4 laboratories", detail: "Science and computer labs, equipment and furniture." },
      { name: "Phase 3 — office, restrooms & finishing", detail: "Staff room, safe restrooms, electricals." },
    ],
    donorsLabel: "First donors",
    faqs: [
      {
        q: "What is the total cost?",
        a: "₹1.5 crore covers the classroom building. The laboratories, furniture and restrooms are being estimated separately.",
      },
      {
        q: "Which streams will Classes 11 and 12 offer?",
        a: "Planned streams: Tamil, English, Maths, Computer Science, Physics, Chemistry, Biology, History, Commerce, Economics and Accountancy.",
      },
    ],
  },
  {
    slug: "science-computer-labs",
    title: "Science and Computer Labs",
    titleTa: "அறிவியல் மற்றும் கணினி ஆய்வகங்கள்",
    tagline: "Four real laboratories so science is learnt by doing, not by rote.",
    taglineTa: "அறிவியலை கற்றல் அல்ல, செய்து கற்க நான்கு ஆய்வகங்கள்.",
    image: scienceLab,
    imageAlt: "The school's current sparse laboratory equipment",
    amountLabel: "Estimate being prepared",
    need: "The school has no proper laboratories. Children prepare for board exams in Physics, Chemistry and Biology without ever holding the apparatus.",
    solution:
      "Set up four laboratories — Physics, Chemistry, Biology and Computer — with equipment, work benches, stools and safe storage.",
    moneyBuys: [
      { item: "Lab equipment", detail: "Apparatus and consumables for all three science labs" },
      { item: "Computers", detail: "A computer lab with machines and a printer" },
      { item: "Benches & stools", detail: "Work tables and seating for each lab" },
      { item: "Electricals", detail: "Wiring, fans and lighting" },
    ],
    faqs: [
      {
        q: "Why labs before anything else?",
        a: "Practical work is part of the board exam. Without labs, our children are at a disadvantage in Class 10 itself.",
      },
    ],
  },
  {
    slug: "safe-restrooms",
    title: "Safe Restrooms for Students",
    titleTa: "மாணவர்களுக்கு பாதுகாப்பான கழிவறைகள்",
    tagline: "Separate, safe toilets for girls and boys, with water.",
    taglineTa: "பெண்கள் மற்றும் ஆண்களுக்கு தனித்தனி, பாதுகாப்பான கழிவறைகள், நீர் வசதியுடன்.",
    image: restrooms,
    imageAlt: "The current school restroom block in its existing condition",
    amountLabel: "Estimate being prepared",
    need: "The present restrooms are old, dark and have no reliable water supply. For adolescent girls in particular, this is a daily reason to miss school.",
    solution:
      "Build separate, well-ventilated restrooms for girls and boys with running water, doors that lock, and a maintenance plan.",
    moneyBuys: [
      { item: "Girls' block", detail: "Toilets and washing space with water supply" },
      { item: "Boys' block", detail: "Toilets with water supply" },
      { item: "Water", detail: "Storage tank and plumbing" },
      { item: "Maintenance", detail: "Cleaning arrangement for the first year" },
    ],
    faqs: [
      {
        q: "Why is this urgent?",
        a: "Girls' attendance drops sharply when toilets are unsafe. This is one of the simplest ways to keep 144 girls in school.",
      },
    ],
  },
  {
    slug: "library",
    title: "Library and Learning Resources",
    titleTa: "நூலகம் மற்றும் கற்றல் வளங்கள்",
    tagline: "The government norm is 5,000 books. We are far below it.",
    taglineTa: "அரசு விதி: குறைந்தது 5,000 புத்தகங்கள். நாம் இன்னும் வெகு தொலைவில் உள்ளோம்.",
    image: libraryBooks,
    imageAlt: "The school's small library room with modest shelves",
    amountLabel: "Estimate being prepared",
    need: "The recognition order requires a library of at least 5,000 books. Our current collection is small and worn; most children have never owned a storybook.",
    solution:
      "Build up a lending library of Tamil and English books — stories, encyclopaedias, exam guides — with shelves and a reading table.",
    moneyBuys: [
      { item: "Books", detail: "Tamil and English titles for Classes 6–10" },
      { item: "Shelves", detail: "Steel and wooden shelving" },
      { item: "Reading space", detail: "Tables, chairs and lighting" },
      { item: "Magazine fund", detail: "Children's magazines through the year" },
    ],
    faqs: [
      {
        q: "Can I donate books instead of money?",
        a: "Yes — new or gently used books for readers aged 11–16, in Tamil or English. Write to us to arrange a delivery.",
      },
    ],
  },
  {
    slug: "sponsor-a-child",
    title: "Student Education Support",
    titleTa: "மாணவர் கல்வி ஆதரவு",
    tagline: "Education for children from poor families — no child turned away for lack of fees.",
    taglineTa: "வறுமையில் உள்ள குழந்தைகளுக்குக் கல்வி — கட்டணம் இல்லாததற்காக எந்தக் குழந்தையும் தவிர்க்கப்படமாட்டார்.",
    image: girlsStudying,
    imageAlt: "Schoolgirls studying attentively in a classroom",
    amountLabel: "₹16 lakh keeps the school running each year",
    need: "The school runs on about ₹16 lakh a year — teacher salaries and electricity — with a small student contribution and gifts of friends and well-wishers. There is no government aid.",
    solution:
      "Sponsor a child's education, or support the girl-child scholarship fund, so that no child is ever turned away and running costs are covered.",
    moneyBuys: [
      { item: "Sponsor a child", detail: "Books, uniform support and learning materials for a year" },
      { item: "Girl-child scholarship", detail: "Priority support for girls at risk of dropping out" },
      { item: "Running costs", detail: "Teacher salaries and electricity (₹16 lakh a year)" },
    ],
    faqs: [
      {
        q: "How much does a year of support cost?",
        a: "As a guide, ₹500 covers about a month of books and meals support for one child (placeholder amount — the Trust will confirm exact figures).",
      },
    ],
  },
];

export const MILESTONES = [
  { year: "1998", text: "Fr. Maria Soosai founds the school; Infant Jesus charitable work begins in the villages around Trichy." },
  { year: "2010", text: "The charitable trust is formally registered." },
  { year: "2011", text: "The Trust takes over the school; first 100% Class 10 pass year." },
  { year: "2020", text: "Temporary recognition granted by the Chief Educational Officer, Tiruchirappalli (High School section, self-finance)." },
  { year: "Today", text: "278 children in Classes 6–10; the Trust has supported about 1,000 children's education, given 100 cows to poor families and built 32 houses." },
];

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN");

export const formatINRShort = (n: number) => {
  if (n >= 10_000_000) return "₹" + (n / 10_000_000).toFixed(2).replace(/\.00$/, "") + " crore";
  if (n >= 100_000) return "₹" + (n / 100_000).toFixed(2).replace(/\.00$/, "") + " lakh";
  return formatINR(n);
};

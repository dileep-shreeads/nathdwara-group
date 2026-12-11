import { INSTITUTION_SITES } from "@/data/institutionSites";
import { NGI_INSTITUTIONS, NGI_STATS } from "@/data/ngiData";
import { NAV_GROUPS, SITE_CONTACT } from "@/data/siteConfig";
import type {
  AcademicCalendarEvent,
  CollegeDocument,
  DocumentCategory,
  FooterCmsConfig,
  HeaderCmsConfig,
  MainWebsiteCmsConfig,
  SiteCmsConfig,
} from "./types";

export const DEFAULT_HEADER_CMS: HeaderCmsConfig = {
  brandTitle: "Nathdwara Group of Institutions",
  brandSubtitle: "Upali Odan, Nathdwara · Rajasthan",
  logoSrc: "/ngi-logo.png",
  admissionPhone: SITE_CONTACT.admissionPhone,
  email: SITE_CONTACT.email,
  antiRaggingHelpline: SITE_CONTACT.antiRaggingHelpline,
  utilityLinks: [
    { label: "Mandatory Disclosures", href: "/disclosures" },
    { label: "Academic Calendar", href: "/academic-calendar" },
    { label: "News & Events", href: "/news" },
    { label: "Grievance Redressal", href: "/committees#grievance" },
  ],
  navGroups: NAV_GROUPS.map((group) => ({
    label: group.label,
    match: group.match,
    items: group.items.map((item) =>
      item.label.startsWith("Academic Calendar")
        ? {
            label: "Academic Calendar 2026-27",
            href: "/academic-calendar",
            description: "Session events, exams & schedules",
            external: false,
          }
        : item,
    ),
  })),
  directLinks: [
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  ctaLabel: "Admission 2026-27",
  ctaHref: "/admissions",
  showEnquireButton: true,
};

export const DEFAULT_FOOTER_CMS: FooterCmsConfig = {
  affiliationsText:
    "MLSU Udaipur · Dr. B. R. Ambedkar Law University, Jaipur · Dr. S. R. Rajasthan Ayurved University, Jodhpur · RTU Kota · AICTE · NCTE · BCI · NCVT",
  antiRaggingHelpline: SITE_CONTACT.antiRaggingHelpline,
  brandTitle: "Nathdwara Group",
  brandSubtitle: "of Institutions",
  brandDescription:
    "Six colleges on one campus at Upali Odan, Nathdwara — science and teacher education, law, engineering, medical science, Ayurveda nursing and industrial training.",
  address: SITE_CONTACT.address,
  mapUrl: SITE_CONTACT.mapUrl,
  admissionPhone: SITE_CONTACT.admissionPhone,
  officePhone: SITE_CONTACT.officePhone,
  email: SITE_CONTACT.email,
  whatsapp: SITE_CONTACT.whatsapp,
  columns: [
    {
      title: "Explore",
      links: [
        { label: "About NGI", href: "/about" },
        { label: "All Programmes", href: "/programs" },
        { label: "Facilities", href: "/facilities" },
        { label: "Campus Life", href: "/campus-life" },
        { label: "Gallery & Videos", href: "/gallery" },
        { label: "Placements", href: "/placements" },
        { label: "News & Events", href: "/news" },
      ],
    },
    {
      title: "Admissions",
      links: [
        { label: "Admission Process", href: "/admissions" },
        { label: "Eligibility", href: "/admissions#eligibility" },
        { label: "Scholarships", href: "/admissions#scholarships" },
        { label: "NIBM Fee & Seats", href: "/nibm#fees" },
        { label: "Register Online", href: "/register" },
        { label: "Student Portal", href: "/login" },
      ],
    },
    {
      title: "Key Documents",
      links: [
        { label: "Mandatory Disclosures", href: "/disclosures" },
        { label: "Academic Calendar 2026-27", href: "/academic-calendar" },
        { label: "Committees & Cells", href: "/committees" },
        { label: "Anti-Ragging", href: "/committees#anti-ragging" },
        { label: "Grievance Redressal", href: "/committees#grievance" },
      ],
    },
  ],
  copyrightText: "© 2026 Nathdwara Group of Institutions. All rights reserved.",
  bottomLinks: [
    { label: "Mandatory Disclosures", href: "/disclosures" },
    { label: "Academic Calendar", href: "/academic-calendar" },
    { label: "Grievance Redressal", href: "/committees#grievance" },
    { label: "Anti-Ragging", href: "/committees#anti-ragging" },
    { label: "Contact", href: "/contact" },
  ],
};

export const DEFAULT_MAIN_CMS: MainWebsiteCmsConfig = {
  heroSlides: [
    {
      id: "slide-1",
      eyebrow: "WHERE EDUCATION MEETS INNOVATION",
      heading: "Ancient Wisdom. Modern Technical Ingenuity.",
      highlightText: "One Campus.",
      description:
        "A 30-acre academic destination in Upali Oden, Nathdwara near Udaipur. Home to 6 premier constituent colleges offering AICTE, BCI, NCTE, NCVT approved programs affiliated with RTU Kota, MLSU Udaipur, ALU Jaipur & DSRRAU Jodhpur.",
      primaryCta: "Explore Programmes",
      secondaryCta: "Constituent Colleges",
      primaryLink: "/programs",
      secondaryLink: "#colleges",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1800&q=80",
      tag: "Estd. 2010 • 16+ Years Legacy",
    },
    {
      id: "slide-2",
      eyebrow: "RTU KOTA & AICTE APPROVED ENGINEERING",
      heading: "Nathdwara Institute of Engineering & Technology",
      highlightText: "(NIET)",
      description:
        "Industry-focused B.Tech in Computer Science, Civil, Mechanical, and Electrical Engineering with modern computing labs, IoT and robotics workstations, and active corporate recruitment.",
      primaryCta: "Engineering Degrees",
      secondaryCta: "Advanced Labs",
      primaryLink: "/programs",
      secondaryLink: "/niet",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1800&q=80",
      tag: "High Corporate Employability",
    },
    {
      id: "slide-3",
      eyebrow: "MLSU UDAIPUR AFFILIATED • NIBM",
      heading: "Biotechnology, Computer Applications &",
      highlightText: "Science Programs",
      description:
        "Offering BCA, B.Sc. (PCM/BZC), ITEP B.Sc. B.Ed., Integrated B.Ed., and M.Sc. degrees at NIBM with 11 dedicated laboratories, CBCS curriculum, and DELNET/NDLI digital library.",
      primaryCta: "BCA & Science Programmes",
      secondaryCta: "NIBM Profile",
      primaryLink: "/programs",
      secondaryLink: "/nibm",
      image: "/institutions/nibm-card.jpg",
      tag: "11+ Dedicated Labs & Smart Classes",
    },
    {
      id: "slide-4",
      eyebrow: "CAREER PLACEMENTS & CORPORATE LINKAGES",
      heading: "88.4% Placement Rate with Leading",
      highlightText: "National Recruiters",
      description:
        "Highest package ₹14.5 LPA. Regular on-campus drives with Wonder Cement, Secure Meters, TCS, Ambuja, Pyrotech, and top MNCs across Rajasthan and NCR.",
      primaryCta: "Admissions Open 2026",
      secondaryCta: "Placement Highlights",
      primaryLink: "/admissions",
      secondaryLink: "#placements",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80",
      tag: "₹14.5 LPA Highest Package",
    },
  ],
  heroQuickStats: [
    { value: "16+", label: "Years Academic Legacy" },
    { value: "6", label: "Constituent Colleges" },
    { value: "23+", label: "Degree & Trade Tracks" },
    { value: "30+", label: "Acres Green Campus" },
  ],
  stats: NGI_STATS.map((s) => ({ ...s })),
  collegesSection: {
    badge: "Academic Wings • Nathdwara Campus",
    heading: "Six Constituent Colleges.",
    highlightHeading: "One Standard of Excellence.",
    description:
      "From Engineering and Computer Applications to Law, Medical Science, Ayurveda Nursing, and Industrial Training, each college delivers rigorous academics, dedicated laboratories, and university affiliations.",
  },
  pillarsSection: {
    badge: "THE NGI ADVANTAGE",
    heading: "Built Different,",
    highlightHeading: "On Purpose.",
    description:
      "Why thousands of aspiring engineers, scientists, lawyers, healthcare professionals, and technicians from across Rajasthan and northwest India choose Nathdwara Group of Institutions.",
  },
  placementsSection: {
    badge: "Training & Placement Cell • NGI",
    heading: "Industry Placements & Corporate Success",
    description:
      "The active Training & Placement Cell at Nathdwara Group of Institutions conducts extensive pre-placement training, technical grooming, and campus recruitment drives.",
    highestPackage: "₹14.5 LPA",
    recruitingPartners: "120+",
    placementRate: "88.4%",
    industryMous: "30+ MoUs",
  },
  scholarshipsSection: {
    badge: "Financial Aid • Govt. & Merit Scholarships",
    heading: "Scholarships & Fee Concessions",
    description:
      "Committed to accessible higher education in Rajasthan. Benefit from Rajasthan State Government SJE schemes, board merit awards, and special girl child concessions.",
  },
  aboutSection: {
    badge: "ABOUT NATHDWARA GROUP OF INSTITUTIONS",
    heading: "Rooted in Mewar’s Heritage,",
    highlightHeading: "Committed to Future Excellence.",
    paragraphs: [
      "Established in 2010 under the visionary aegis of the governing trust, Nathdwara Group of Institutions (NGI) has evolved into one of southern Rajasthan's most respected educational clusters. Situated in Upali Oden, Nathdwara, the group hosts six constituent colleges imparting education to students across Mewar and beyond.",
      "With degrees awarded by RTU Kota, MLSU Udaipur, Dr. B. R. Ambedkar Law University Jaipur, and Dr. S. R. Rajasthan Ayurved University Jodhpur, curriculum aligned with NEP 2020, and approvals from AICTE, BCI, NCTE, and NCVT, students gain nationally recognized qualifications coupled with extensive laboratory practice.",
    ],
    campusTag: "Nathdwara · Rajasthan",
    campusHeadline: "One Campus. Six Colleges. Endless Possibilities.",
    campusSummary:
      "A 30-acre academic township in Upali Oden, Nathdwara (near Udaipur), offering engineering, sciences, law, medical sciences, Ayurveda nursing, and industrial training.",
    legacyNumber: "16+",
    legacyLabel: "Years of Legacy",
    image: "/institutions/niet-card.jpg",
  },
  testimonialsSection: {
    badge: "Alumni Voices • NGI Success",
    heading: "Hear from Our Successful Alumni",
    description:
      "Over 8,500+ successful graduates making their mark in leading software companies, educational institutions, government services, and core engineering industries.",
  },
  ctaBand: {
    title: "Admissions for 2026-27 are open.",
    description: "Talk to our admission desk for eligibility, seats and scholarships across all six colleges.",
  },
};

export function effectiveHeaderCms(cms?: SiteCmsConfig): HeaderCmsConfig {
  const h = cms?.header;
  return {
    ...DEFAULT_HEADER_CMS,
    ...h,
    utilityLinks: h?.utilityLinks?.length ? h.utilityLinks : DEFAULT_HEADER_CMS.utilityLinks,
    navGroups: h?.navGroups?.length ? h.navGroups : DEFAULT_HEADER_CMS.navGroups,
    directLinks: h?.directLinks?.length ? h.directLinks : DEFAULT_HEADER_CMS.directLinks,
  };
}

export function effectiveFooterCms(cms?: SiteCmsConfig): FooterCmsConfig {
  const f = cms?.footer;
  return {
    ...DEFAULT_FOOTER_CMS,
    ...f,
    columns: f?.columns?.length ? f.columns : DEFAULT_FOOTER_CMS.columns,
    bottomLinks: f?.bottomLinks?.length ? f.bottomLinks : DEFAULT_FOOTER_CMS.bottomLinks,
  };
}

export function effectiveMainCms(cms?: SiteCmsConfig): MainWebsiteCmsConfig {
  const m = cms?.main;
  return {
    heroSlides: m?.heroSlides?.length ? m.heroSlides : DEFAULT_MAIN_CMS.heroSlides,
    heroQuickStats: m?.heroQuickStats?.length ? m.heroQuickStats : DEFAULT_MAIN_CMS.heroQuickStats,
    stats: m?.stats?.length ? m.stats : DEFAULT_MAIN_CMS.stats,
    collegesSection: { ...DEFAULT_MAIN_CMS.collegesSection, ...m?.collegesSection },
    pillarsSection: { ...DEFAULT_MAIN_CMS.pillarsSection, ...m?.pillarsSection },
    placementsSection: { ...DEFAULT_MAIN_CMS.placementsSection, ...m?.placementsSection },
    scholarshipsSection: { ...DEFAULT_MAIN_CMS.scholarshipsSection, ...m?.scholarshipsSection },
    aboutSection: {
      ...DEFAULT_MAIN_CMS.aboutSection,
      ...m?.aboutSection,
      paragraphs: m?.aboutSection?.paragraphs?.length
        ? m.aboutSection.paragraphs
        : DEFAULT_MAIN_CMS.aboutSection.paragraphs,
    },
    testimonialsSection: { ...DEFAULT_MAIN_CMS.testimonialsSection, ...m?.testimonialsSection },
    ctaBand: { ...DEFAULT_MAIN_CMS.ctaBand, ...m?.ctaBand },
  };
}

function inferDocCategory(label: string): DocumentCategory {
  const t = label.toLowerCase();
  if (/affiliat|recognition|approval|grading|ncte|bci/.test(t)) return "Approval & Affiliation";
  if (/noc|clause|audited|building/.test(t)) return "NOC & Statutory";
  if (/staff|student|admitted/.test(t)) return "Staff & Students";
  if (/committee|council|ragging|harassment|welfare/.test(t)) return "Committee";
  if (/syllabus|calendar|time\s*table|application/.test(t)) return "Academic & Syllabus";
  return "Other";
}

export const SEED_DOCUMENTS: CollegeDocument[] = NGI_INSTITUTIONS.flatMap((inst) => {
  const docs = INSTITUTION_SITES[inst.id]?.documents ?? [];
  return docs.map((doc, idx) => ({
    id: `DOC-${inst.id}-${idx + 1}`,
    collegeId: inst.id,
    label: doc.label,
    category: inferDocCategory(doc.label),
    href: doc.href,
    note: doc.note ?? (doc.href.toLowerCase().endsWith(".pdf") ? "PDF" : "Image"),
    createdAt: "2026-01-01T00:00:00.000Z",
    createdBy: "Official Records",
  }));
});

export const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  "Approval & Affiliation",
  "NOC & Statutory",
  "Staff & Students",
  "Academic & Syllabus",
  "Committee",
  "Other",
];

export const SEED_CALENDAR_EVENTS: AcademicCalendarEvent[] = [
  {
    id: "CAL-01",
    session: "2026-27",
    title: "Online Registration & Fast-Track Admissions Open",
    category: "Admission",
    startDate: "2026-05-15",
    endDate: "2026-07-31",
    description: "Admissions open across NIET, NIBM, NLC, NCAN, VDSMS and NPITI for session 2026-27.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-02",
    session: "2026-27",
    collegeId: "nibm",
    title: "Tentative Academic Calendar 2026-27 Published (NIBM)",
    category: "Academic",
    startDate: "2026-08-01",
    description: "Official tentative calendar of the 2026-27 academic session for NIBM programmes.",
    documentHref: "https://www.nibmedu.com/wp-content/uploads/2026/08/Tentative-Calendar-of-session-2026-2027.pdf",
    createdAt: "2026-08-01T09:00:00.000Z",
    createdBy: "Dr. Sudha Mehta",
  },
  {
    id: "CAL-03",
    session: "2026-27",
    title: "Orientation & Induction Programme (First-Year Batch)",
    category: "Academic",
    startDate: "2026-08-10",
    endDate: "2026-08-12",
    description: "Campus orientation, anti-ragging undertaking briefing, library registration and department welcome.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-04",
    session: "2026-27",
    title: "Independence Day Flag Hoisting & Cultural Assembly",
    category: "Holiday",
    startDate: "2026-08-15",
    description: "Flag hoisting at 8:30 AM at the central NGI lawn followed by student cultural programme.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-05",
    session: "2026-27",
    title: "Internal Mid-Term Assessment (Odd Semester)",
    category: "Exam",
    startDate: "2026-10-12",
    endDate: "2026-10-17",
    description: "First internal assessment / sessional examinations across all constituent colleges.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-06",
    session: "2026-27",
    title: "Navratri Garba Nights & Annual Cultural Fest",
    category: "Event",
    startDate: "2026-10-18",
    endDate: "2026-10-20",
    description: "Annual campus cultural evenings and student performances.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-07",
    session: "2026-27",
    title: "Deepawali Vacation",
    category: "Holiday",
    startDate: "2026-11-05",
    endDate: "2026-11-12",
    description: "Mid-term festive break; administrative admission desk remains open on working days.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-08",
    session: "2026-27",
    collegeId: "niet",
    title: "RTU Kota Odd Semester Theory & Practical Examinations",
    category: "Exam",
    startDate: "2026-12-07",
    endDate: "2026-12-24",
    description: "University theory and practical examination window as per RTU Kota schedule.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-09",
    session: "2026-27",
    title: "Annual Sports Week & Inter-College Meet",
    category: "Event",
    startDate: "2027-01-20",
    endDate: "2027-01-25",
    description: "Cricket, basketball, volleyball, athletics and indoor championships on campus.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
  {
    id: "CAL-10",
    session: "2026-27",
    title: "Even Semester University Examinations",
    category: "Exam",
    startDate: "2027-04-15",
    endDate: "2027-05-20",
    description: "Annual and even-semester examinations across MLSU, RTU, ALU and DSRRAU programmes.",
    createdAt: "2026-05-01T09:00:00.000Z",
    createdBy: "Rahul Joshi",
  },
];

export const CALENDAR_CATEGORIES: AcademicCalendarEvent["category"][] = [
  "Academic",
  "Exam",
  "Admission",
  "Holiday",
  "Event",
];

/** Convert a YouTube watch/share/shorts URL into an embeddable URL, or return null if not YouTube. */
export function youtubeEmbedUrl(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.replace(/^www\./, "");
    let videoId: string | null = null;
    if (host === "youtu.be") {
      videoId = url.pathname.slice(1).split("/")[0] || null;
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else if (url.pathname.startsWith("/embed/") || url.pathname.startsWith("/shorts/")) {
        videoId = url.pathname.split("/")[2] || null;
      }
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  } catch {
    return null;
  }
}

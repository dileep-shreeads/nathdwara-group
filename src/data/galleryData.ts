export type GalleryCategory =
  | "Campus & Infrastructure"
  | "Laboratories & Workshops"
  | "Events & Cultural Fests"
  | "Sports & Activities"
  | "Convocation & Academics";

export interface GalleryItem {
  id: string;
  title: string;
  collegeId: string; // "niet" | "nibm" | "nlc" | "ayurved-nursing" | "vdsms" | "npiti" | "campus"
  collegeName: string;
  category: GalleryCategory;
  image: string;
  caption: string;
  date: string;
  featured?: boolean;
}

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    title: "NIET Engineering Academic Complex",
    collegeId: "niet",
    collegeName: "NIET — Engineering & Technology",
    category: "Campus & Infrastructure",
    image: "/institutions/niet.jpg",
    caption: "Main academic facade of Nathdwara Institute of Engineering & Technology surrounded by the scenic Aravali hills.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-02",
    title: "NIBM Campus & Management Wing",
    collegeId: "nibm",
    collegeName: "NIBM — Biotechnology & Management",
    category: "Campus & Infrastructure",
    image: "/institutions/nibm.jpg",
    caption: "Administrative and lecture halls of NIBM catering to BCA, B.Sc, M.Sc, and Teacher Education programs.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-03",
    title: "Nathdwara Law College (NLC) Moot Court",
    collegeId: "nlc",
    collegeName: "NLC — Nathdwara Law College",
    category: "Campus & Infrastructure",
    image: "/institutions/nlc.jpg",
    caption: "Dedicated legal studies block hosting Bar Council of India approved LL.B programs and legal aid clinic.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-04",
    title: "NCAN Ayurveda Nursing Herbal Garden & Institute",
    collegeId: "ayurved-nursing",
    collegeName: "NCAN — Ayurveda Nursing",
    category: "Campus & Infrastructure",
    image: "/institutions/ayurved-nursing.jpg",
    caption: "Specialized Ayurveda Nursing campus equipped with medicinal botanical gardens and panchakarma practical labs.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-05",
    title: "VDSMS Medical Sciences Pathology Centre",
    collegeId: "vdsms",
    collegeName: "VDSMS — Medical Science",
    category: "Laboratories & Workshops",
    image: "/institutions/vdsms.jpg",
    caption: "Diagnostic testing and histopathology training laboratory for DMLT and paramedical students.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-06",
    title: "NPITI Heavy Machinery & Electrical Workshop",
    collegeId: "npiti",
    collegeName: "NPITI — Industrial Training",
    category: "Laboratories & Workshops",
    image: "/institutions/npiti.jpg",
    caption: "NCVT approved industrial training workshop for Electrician and Fitter trades with modern motor test benches.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-07",
    title: "Advanced Computer & AI Research Lab",
    collegeId: "niet",
    collegeName: "NIET — Engineering & Technology",
    category: "Laboratories & Workshops",
    image: "/institutions/niet-card.jpg",
    caption: "High-speed computing lab featuring dedicated GPU nodes for Machine Learning and Cloud Computing practicals.",
    date: "Nov 2026",
    featured: true,
  },
  {
    id: "gal-08",
    title: "Microbiology & Tissue Culture Laboratory",
    collegeId: "nibm",
    collegeName: "NIBM — Biotechnology & Management",
    category: "Laboratories & Workshops",
    image: "/institutions/nibm-card.jpg",
    caption: "Sterile biosafety cabinets and laminar airflow units for M.Sc and B.Sc Biotechnology research.",
    date: "Oct 2026",
    featured: false,
  },
  {
    id: "gal-09",
    title: "Annual Cultural Fest — Tarang 2026",
    collegeId: "campus",
    collegeName: "NGI Central Campus",
    category: "Events & Cultural Fests",
    image: "/auth/auth-bg.jpg",
    caption: "Students from all constituent colleges gathered at the central open-air amphitheatre for the cultural night.",
    date: "Session 2026",
    featured: true,
  },
  {
    id: "gal-10",
    title: "National Moot Court Competition",
    collegeId: "nlc",
    collegeName: "NLC — Nathdwara Law College",
    category: "Convocation & Academics",
    image: "/institutions/nlc-card.jpg",
    caption: "State-level legal debates and simulation trials organized by the student legal society of NLC.",
    date: "Sep 2026",
    featured: false,
  },
  {
    id: "gal-11",
    title: "Free Rural Health & Ayurveda Camp",
    collegeId: "ayurved-nursing",
    collegeName: "NCAN — Ayurveda Nursing",
    category: "Events & Cultural Fests",
    image: "/institutions/ayurved-nursing-card.jpg",
    caption: "Community wellness outreach program conducted by NCAN staff and nursing trainees in Rajsamand villages.",
    date: "Aug 2026",
    featured: false,
  },
  {
    id: "gal-12",
    title: "Inter-College Sports Tournament — NGI Cup",
    collegeId: "campus",
    collegeName: "NGI Central Campus",
    category: "Sports & Activities",
    image: "/institutions/vdsms-card.jpg",
    caption: "Cricket, volleyball and athletics meets held at the 30-acre sports grounds with over 40 participating teams.",
    date: "Nov 2026",
    featured: true,
  },
];

const STORAGE_KEY = "ngi_gallery_items_v1";

export function loadGalleryItems(): GalleryItem[] {
  if (typeof window === "undefined") return INITIAL_GALLERY_ITEMS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_GALLERY_ITEMS));
      return INITIAL_GALLERY_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_GALLERY_ITEMS;
  } catch {
    return INITIAL_GALLERY_ITEMS;
  }
}

export function saveGalleryItem(item: GalleryItem): GalleryItem[] {
  if (typeof window === "undefined") return INITIAL_GALLERY_ITEMS;
  try {
    const items = loadGalleryItems();
    const exists = items.findIndex((i) => i.id === item.id);
    let updated: GalleryItem[];
    if (exists >= 0) {
      updated = items.map((i) => (i.id === item.id ? item : i));
    } else {
      updated = [item, ...items];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return INITIAL_GALLERY_ITEMS;
  }
}

export function deleteGalleryItem(id: string): GalleryItem[] {
  if (typeof window === "undefined") return INITIAL_GALLERY_ITEMS;
  try {
    const items = loadGalleryItems();
    const updated = items.filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return INITIAL_GALLERY_ITEMS;
  }
}

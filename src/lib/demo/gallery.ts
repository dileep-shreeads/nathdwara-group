import type { GalleryItem } from "./types";

/**
 * Photos published on the colleges' official websites (nibmedu.com and
 * ngi.edu.in), resized into /public/gallery. Titles and dates come from the
 * photos themselves (event banners and camera stamps).
 */
const at = "2026-01-01T00:00:00.000Z";

const fest = (n: number, title: string): GalleryItem => ({
  id: `G-fest-${n}`,
  collegeId: "nibm",
  category: "Events",
  title,
  date: "2024",
  src: `/gallery/nibm-fest-0${n}.jpg`,
  createdAt: at,
});

const sports = (n: number, title: string): GalleryItem => ({
  id: `G-sports-${n}`,
  collegeId: "nibm",
  category: "Sports",
  title,
  date: "Dec 2023",
  src: `/gallery/nibm-sports-0${n}.jpg`,
  createdAt: at,
});

export const SEED_GALLERY: GalleryItem[] = [
  fest(1, "Anugunj Annual Fest — classical dance"),
  fest(2, "Anugunj Annual Fest — stage performance"),
  fest(3, "Anugunj Annual Fest — felicitation"),
  fest(4, "Anugunj Annual Fest — faculty and students"),
  fest(5, "Anugunj Annual Fest — prize distribution"),
  fest(6, "Anugunj Annual Fest — dance performance"),
  fest(7, "Anugunj Annual Fest — participants on stage"),
  fest(8, "Anugunj Annual Fest — duet performance"),
  sports(1, "Basketball court"),
  sports(2, "Basketball game"),
  sports(3, "Sports week — participants"),
  sports(4, "Table tennis"),
  sports(5, "Sports week on the lawn"),
  sports(6, "Outdoor games"),
  sports(7, "Volleyball"),
  { id: "G-npiti-1", collegeId: "npiti", category: "Academics", title: "Trainees with faculty", src: "/gallery/npiti-01.jpg", createdAt: at },
  { id: "G-npiti-2", collegeId: "npiti", category: "Academics", title: "Classroom session", src: "/gallery/npiti-02.jpg", createdAt: at },
  { id: "G-npiti-3", collegeId: "npiti", category: "Events", title: "Cleanliness drive at the NGI gate", src: "/gallery/npiti-03.jpg", createdAt: at },
  { id: "G-campus-nibm", collegeId: "nibm", category: "Campus", title: "NIBM building", src: "/institutions/nibm-card.jpg", createdAt: at },
  { id: "G-campus-niet", collegeId: "niet", category: "Campus", title: "NIET courtyard", src: "/institutions/niet-card.jpg", createdAt: at },
  { id: "G-campus-nlc", collegeId: "nlc", category: "Campus", title: "Nathdwara Law College", src: "/institutions/nlc-card.jpg", createdAt: at },
  { id: "G-campus-npiti", collegeId: "npiti", category: "Campus", title: "NPITI building", src: "/institutions/npiti-card.jpg", createdAt: at },
  { id: "G-campus-sdc", collegeId: "skill-centre", category: "Campus", title: "NGI Skill Development Centre", src: "/institutions/vdsms-card.jpg", createdAt: at },
  { id: "G-campus-ncan", collegeId: "ayurved-nursing", category: "Campus", title: "Ayurved Nursing College", src: "/institutions/ayurved-nursing-card.jpg", createdAt: at },
  { id: "G-campus-nantc", collegeId: "ayurved-training", category: "Campus", title: "Ayurved Nursing Training Centre", src: "/institutions/ayurved-nursing.jpg", createdAt: at },
];

export const GALLERY_CATEGORIES = ["Campus", "Events", "Sports", "Academics"] as const;

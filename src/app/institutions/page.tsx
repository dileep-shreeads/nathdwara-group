import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import InstitutionsDirectory from "@/components/InstitutionsDirectory";

export const metadata: Metadata = {
  title: "Constituent Institutions | Nathdwara Group of Institutions (NGI)",
  description:
    "Explore all seven constituent colleges and training centres of Nathdwara Group of Institutions: NIBM, NLC, NIET, NPITI, NGI Skill Development Centre, NCAN, and NANTC.",
  keywords: [
    "NIET Nathdwara",
    "NIBM Nathdwara",
    "Nathdwara Law College",
    "Nathdwara Ayurveda Nursing",
    "Nathdwara Ayurved Nursing Training Centre",
    "NGI Skill Development Centre",
    "NPITI Nathdwara",
    "Colleges in Rajsamand Udaipur",
  ],
};

export default function InstitutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="NGI Constituent Colleges & Centres · Nathdwara, Rajasthan"
        title="Seven specialized colleges & centres. One thriving campus."
        description="Discover our constituent institutions spanning biotechnology & management, law, engineering & polytechnic, industrial training, skill development, B.Sc. Ayurved nursing, and DAN&P."
        image="/institutions/niet-card.jpg"
      />
      <InstitutionsDirectory />
    </>
  );
}
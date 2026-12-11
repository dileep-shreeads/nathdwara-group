import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, FileText } from "lucide-react";
import AcademicCalendarBrowser from "@/components/AcademicCalendarBrowser";
import PageHero from "@/components/PageHero";
import { CtaBand, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Academic Calendar 2026-27 | Nathdwara Group of Institutions",
  description:
    "Academic session dates, university examination schedules, holidays, admissions and campus events across all six NGI colleges.",
};

export default function AcademicCalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics · Session 2026-27"
        title="Academic calendar"
        description="Important academic dates, university examination windows, holidays, admission milestones and campus events across all NGI colleges."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/programs" },
          { label: "Academic Calendar" },
        ]}
      >
        <Link
          href="/disclosures"
          className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          <FileText className="h-4 w-4 text-accent" /> Official circulars &amp; disclosures
        </Link>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-primary hover:bg-accent-dark"
        >
          <CalendarDays className="h-4 w-4" /> Student portal
        </Link>
      </PageHero>

      <Section>
        <AcademicCalendarBrowser />
      </Section>

      <CtaBand />
    </>
  );
}

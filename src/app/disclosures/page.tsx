import type { Metadata } from "next";
import Link from "next/link";
import DisclosuresBrowser from "@/components/DisclosuresBrowser";
import PageHero from "@/components/PageHero";
import { CtaBand, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mandatory Disclosures | Nathdwara Group of Institutions",
  description:
    "Affiliation orders, NCTE recognition, BCI approval, government NOCs, staff lists and academic documents for each college of the Nathdwara Group.",
};

export default function DisclosuresPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title="Mandatory disclosures"
        description="Approval letters, affiliation orders, NOCs, staff lists and statutory documents published by each NGI college."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Mandatory Disclosures" }]}
      />

      <Section>
        <DisclosuresBrowser />
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Also see" title="Related information" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { href: "/academic-calendar", title: "Academic Calendar 2026-27", text: "Session dates, examinations, holidays and events" },
            { href: "/committees", title: "Committees & Cells", text: "Anti-ragging, ICC, grievance redressal and more" },
            { href: "/about#approvals", title: "Approvals & Affiliations", text: "Universities and regulators for each college" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl border border-line bg-white p-5 hover:border-primary">
              <span className="font-display text-base font-bold text-primary">{item.title}</span>
              <span className="mt-1 block text-sm text-slate-600">{item.text}</span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

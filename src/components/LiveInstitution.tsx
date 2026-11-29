"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Megaphone } from "lucide-react";
import { effectiveContent } from "@/lib/demo/content";
import { SEED_GALLERY } from "@/lib/demo/gallery";
import { useDemoState } from "@/lib/demo/store";
import { Section, SectionHeading } from "@/components/ui";

/**
 * Parts of a college page that staff can edit in Dashboard → Website Content.
 * The server renders the official content; the browser then applies any edits
 * saved in demo mode. With a database, read the edited content on the server instead.
 */
function useContent(collegeId: string) {
  const state = useDemoState();
  return effectiveContent(collegeId, state?.content[collegeId]);
}

export function LiveTagline({ collegeId }: { collegeId: string }) {
  return <>{useContent(collegeId).tagline}</>;
}

export function LiveAnnouncement({ collegeId }: { collegeId: string }) {
  const { announcement } = useContent(collegeId);
  if (!announcement) return null;
  return (
    <div className="border-b border-accent-dark/30 bg-accent/15">
      <p className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3 text-sm font-semibold text-primary sm:px-6 lg:px-8">
        <Megaphone className="h-4 w-4 shrink-0 text-accent-dark" />
        {announcement}
      </p>
    </div>
  );
}

export function LiveAbout({ collegeId }: { collegeId: string }) {
  const { about } = useContent(collegeId);
  return (
    <>
      {about.map((paragraph, index) => (
        <p key={index} className="mt-4 text-base leading-7 text-slate-600 first:mt-0">
          {paragraph}
        </p>
      ))}
    </>
  );
}

export function LiveHighlights({ collegeId }: { collegeId: string }) {
  const { highlights } = useContent(collegeId);
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {highlights.map((highlight, index) => (
        <li key={index} className="flex gap-2.5 rounded-xl border border-line bg-white p-3.5 text-sm leading-6 text-slate-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
          {highlight}
        </li>
      ))}
    </ul>
  );
}

export function CollegeGallery({ collegeId, shortName, tone }: { collegeId: string; shortName: string; tone: "white" | "soft" }) {
  const state = useDemoState();
  const photos = (state?.gallery ?? SEED_GALLERY).filter((g) => g.collegeId === collegeId).slice(0, 8);
  if (photos.length === 0) return null;
  return (
    <Section id="gallery" tone={tone}>
      <SectionHeading eyebrow="Gallery" title={`Life at ${shortName}`} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((photo, index) => (
          <li key={photo.id} className={`group relative overflow-hidden rounded-xl bg-soft ${index === 0 ? "col-span-2 row-span-2" : "aspect-[4/3]"}`}>
            <img src={photo.src} alt={photo.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent opacity-90" />
            <span className="absolute bottom-2 left-3 right-3 truncate text-xs font-semibold text-white">{photo.title}</span>
          </li>
        ))}
      </ul>
      <Link href={`/gallery?college=${collegeId}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-dark">
        See all {shortName} photos <ArrowRight className="h-4 w-4" />
      </Link>
    </Section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, FileText, Megaphone, X } from "lucide-react";
import { MediaThumbnail, MediaViewer } from "@/components/MediaPlayer";
import { Section, SectionHeading } from "@/components/ui";
import { SEED_DOCUMENTS } from "@/lib/demo/cms";
import { effectiveContent } from "@/lib/demo/content";
import { SEED_GALLERY } from "@/lib/demo/gallery";
import { isIdbUrl, openMediaDocument } from "@/lib/demo/mediaStore";
import { useDemoState } from "@/lib/demo/store";
import type { CollegeDocument, GalleryItem } from "@/lib/demo/types";

/**
 * Parts of a college page that staff can edit in Dashboard → Website Content & Documents.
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
  const [active, setActive] = useState<GalleryItem | null>(null);
  const items = (state?.gallery ?? SEED_GALLERY).filter((g) => g.collegeId === collegeId).slice(0, 8);
  if (items.length === 0) return null;

  return (
    <Section id="gallery" tone={tone}>
      <SectionHeading eyebrow="Gallery & Videos" title={`Life at ${shortName}`} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.id} className={index === 0 ? "col-span-2 row-span-2" : "aspect-[4/3]"}>
            <button
              type="button"
              onClick={() => setActive(item)}
              className="group relative block h-full min-h-[160px] w-full overflow-hidden rounded-xl bg-soft text-left"
            >
              <MediaThumbnail
                item={item}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent opacity-90" />
              <span className="pointer-events-none absolute bottom-2 left-3 right-3 truncate text-xs font-semibold text-white">
                {item.title}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Link href={`/gallery?college=${collegeId}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-dark">
        See all {shortName} photos &amp; videos <ArrowRight className="h-4 w-4" />
      </Link>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[80] flex flex-col bg-primary-dark p-4 sm:p-8"
          onClick={(e) => e.target === e.currentTarget && setActive(null)}
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <p className="font-display text-base font-bold">{active.title}</p>
            <button type="button" onClick={() => setActive(null)} aria-label="Close" className="rounded-lg p-2 hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.target === e.currentTarget && setActive(null)}>
            <MediaViewer item={active} />
          </div>
        </div>
      ) : null}
    </Section>
  );
}

export function DocumentLinkCard({ doc }: { doc: CollegeDocument }) {
  const isUploaded = isIdbUrl(doc.href);
  const content = (
    <>
      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" />
      <span className="flex-1 text-sm font-medium leading-6 text-slate-800 group-hover:text-primary">
        {doc.label}
        <span className="block text-xs font-normal text-slate-500">
          {doc.note ?? doc.category}
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary" />
    </>
  );

  if (isUploaded) {
    return (
      <button
        type="button"
        onClick={() => void openMediaDocument(doc.href, doc.fileName || doc.label)}
        className="group flex h-full w-full items-start gap-3 rounded-xl border border-line bg-white p-4 text-left transition-colors hover:border-primary"
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={doc.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full items-start gap-3 rounded-xl border border-line bg-white p-4 transition-colors hover:border-primary"
    >
      {content}
    </a>
  );
}

export function LiveCollegeDocuments({ collegeId, tone }: { collegeId: string; tone: "white" | "soft" }) {
  const state = useDemoState();
  const docs = (state?.documents ?? SEED_DOCUMENTS).filter((d) => d.collegeId === collegeId || d.collegeId === "ngi");

  return (
    <Section id="documents" tone={tone}>
      <SectionHeading
        eyebrow="Mandatory disclosure"
        title="Approvals & official documents"
        description="Official approval orders, NOCs, staff lists and documents published for this college."
      />
      {docs.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((doc) => (
            <li key={doc.id}>
              <DocumentLinkCard doc={doc} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-line bg-white p-5 text-sm text-slate-500">
          No documents are published online for this college yet. View{" "}
          <Link href={`/disclosures#docs-${collegeId}`} className="font-semibold text-primary underline underline-offset-2">
            Mandatory Disclosures
          </Link>{" "}
          or contact the college office.
        </p>
      )}
    </Section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { MediaThumbnail, MediaViewer } from "@/components/MediaPlayer";
import { NGI_INSTITUTIONS } from "@/data/ngiData";
import { GALLERY_CATEGORIES, SEED_GALLERY } from "@/lib/demo/gallery";
import { useDemoState } from "@/lib/demo/store";

const SHORT = Object.fromEntries(NGI_INSTITUTIONS.map((i) => [i.id, i.shortName]));

export default function GalleryBrowser() {
  const state = useDemoState();
  const items = state?.gallery ?? SEED_GALLERY;
  const [college, setCollege] = useState("all");
  const [category, setCategory] = useState("all");
  const [mediaFilter, setMediaFilter] = useState<"all" | "image" | "video">("all");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const preset = new URLSearchParams(window.location.search).get("college");
    if (preset && SHORT[preset]) {
      const timer = setTimeout(() => setCollege(preset), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const colleges = NGI_INSTITUTIONS.filter((i) => items.some((p) => p.collegeId === i.id));
  const visible = useMemo(
    () =>
      items.filter(
        (p) =>
          (college === "all" || p.collegeId === college) &&
          (category === "all" || p.category === category) &&
          (mediaFilter === "all" || (mediaFilter === "video" ? p.mediaType === "video" : p.mediaType !== "video")),
      ),
    [items, college, category, mediaFilter],
  );
  const current = open !== null ? visible[open] : undefined;
  const hasVideos = items.some((i) => i.mediaType === "video");

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % visible.length));
      if (event.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, visible.length]);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-primary text-white" : "border border-line bg-white text-slate-700 hover:border-primary hover:text-primary"}`;

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="College">
          <button type="button" className={chip(college === "all")} aria-pressed={college === "all"} onClick={() => setCollege("all")}>
            All colleges
          </button>
          {colleges.map((c) => (
            <button key={c.id} type="button" className={chip(college === c.id)} aria-pressed={college === c.id} onClick={() => setCollege(c.id)}>
              {c.shortName}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {hasVideos ? (
            <div className="flex gap-1 rounded-lg bg-soft p-1" role="group" aria-label="Media type">
              {(
                [
                  { id: "all", label: "All Media" },
                  { id: "image", label: "Photos" },
                  { id: "video", label: "Videos" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mediaFilter === m.id}
                  onClick={() => setMediaFilter(m.id)}
                  className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${mediaFilter === m.id ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex gap-1 overflow-x-auto rounded-lg bg-soft p-1" role="group" aria-label="Category">
            {["all", ...GALLERY_CATEGORIES].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${category === c ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-primary"}`}
              >
                {c === "all" ? "All" : c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-line p-10 text-center text-sm text-slate-500">
          No photos or videos in this selection yet.
        </p>
      ) : (
        <ul className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {visible.map((item, index) => (
            <li key={item.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(index)}
                className="group block w-full overflow-hidden rounded-xl bg-soft text-left focus-visible:outline-offset-2"
              >
                <span className={`relative block overflow-hidden ${item.mediaType === "video" ? "aspect-video bg-primary-dark" : ""}`}>
                  <MediaThumbnail
                    item={item}
                    className={
                      item.mediaType === "video"
                        ? "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        : "block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                    }
                  />
                  <span className="absolute left-2 top-2 rounded-md bg-primary/85 px-2 py-0.5 text-[11px] font-bold text-white">
                    {SHORT[item.collegeId]}
                  </span>
                  {item.mediaType === "video" ? (
                    <span className="absolute right-2 top-2 rounded-md bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                      Video
                    </span>
                  ) : null}
                </span>
                <span className="block px-3 py-2.5">
                  <span className="block text-sm font-semibold text-primary">{item.title}</span>
                  <span className="text-xs text-slate-500">
                    {item.category}
                    {item.date ? ` · ${item.date}` : ""}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[80] flex flex-col bg-primary-dark p-4 sm:p-8"
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <p className="min-w-0">
              <span className="block truncate font-display text-base font-bold">{current.title}</span>
              <span className="text-xs text-white/60">
                {SHORT[current.collegeId]} · {current.category}
                {current.date ? ` · ${current.date}` : ""} · {open! + 1} of {visible.length}
              </span>
            </p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="rounded-lg p-2 hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
            <MediaViewer item={current} />
            {visible.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous item"
                  onClick={() => setOpen((open! - 1 + visible.length) % visible.length)}
                  className="absolute left-0 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next item"
                  onClick={() => setOpen((open! + 1) % visible.length)}
                  className="absolute right-0 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { Play } from "lucide-react";
import { youtubeEmbedUrl } from "@/lib/demo/cms";
import { useResolvedMediaUrl } from "@/lib/demo/mediaStore";
import type { GalleryItem } from "@/lib/demo/types";

/** Renders a photo thumbnail or a video preview tile (resolves idb:// blobs and YouTube URLs). */
export function MediaThumbnail({
  item,
  className = "absolute inset-0 h-full w-full object-cover",
}: {
  item: Pick<GalleryItem, "mediaType" | "src" | "posterSrc" | "title" | "durationLabel">;
  className?: string;
}) {
  const resolvedSrc = useResolvedMediaUrl(item.src);
  const ytEmbed = item.mediaType === "video" ? youtubeEmbedUrl(item.src) : null;

  if (item.mediaType === "video") {
    const ytId = ytEmbed ? ytEmbed.split("/embed/")[1]?.split("?")[0] : null;
    const poster = item.posterSrc || (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : undefined);
    return (
      <>
        {poster ? (
          <img src={poster} alt={item.title} className={className} loading="lazy" />
        ) : resolvedSrc ? (
          <video src={`${resolvedSrc}#t=0.5`} muted playsInline preload="metadata" className={className} />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-primary-dark text-white/60">
            <Play className="h-8 w-8" />
          </div>
        )}
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary-dark/25 transition-colors group-hover:bg-primary-dark/40">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </span>
        {item.durationLabel ? (
          <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {item.durationLabel}
          </span>
        ) : null}
      </>
    );
  }

  return <img src={resolvedSrc || item.src} alt={item.title} className={className} loading="lazy" />;
}

/** Full-size photo or interactive video player for modals and lightboxes. */
export function MediaViewer({
  item,
  className = "max-h-full max-w-full rounded-lg object-contain shadow-2xl",
}: {
  item: Pick<GalleryItem, "mediaType" | "src" | "posterSrc" | "title">;
  className?: string;
}) {
  const resolvedSrc = useResolvedMediaUrl(item.src);
  const ytEmbed = item.mediaType === "video" ? youtubeEmbedUrl(item.src) : null;

  if (item.mediaType === "video") {
    if (ytEmbed) {
      return (
        <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            src={`${ytEmbed}?autoplay=1`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      );
    }
    return resolvedSrc ? (
      <video
        src={resolvedSrc}
        poster={item.posterSrc}
        controls
        autoPlay
        playsInline
        className="max-h-[75vh] w-full max-w-4xl rounded-xl bg-black shadow-2xl"
      />
    ) : (
      <p className="text-sm text-white/70">Loading video…</p>
    );
  }

  return <img src={resolvedSrc || item.src} alt={item.title} className={className} />;
}

"use client";

import { useState } from "react";
import { Film, ImagePlus, Link2, Pencil, Trash2, Upload, Video } from "lucide-react";
import { MediaThumbnail, MediaViewer } from "@/components/MediaPlayer";
import { Badge, Button, Card, EmptyState, Field, FilterTabs, FormError, Input, Modal, Select, toast } from "@/components/dashboard/ui";
import { youtubeEmbedUrl } from "@/lib/demo/cms";
import { GALLERY_CATEGORIES } from "@/lib/demo/gallery";
import { IDB_PREFIX, saveMediaBlob } from "@/lib/demo/mediaStore";
import type { GalleryCategory, GalleryItem, MediaType } from "@/lib/demo/types";
import { addGalleryItem, deleteGalleryItem, updateGalleryItem } from "@/lib/services";

const MAX_VIDEO_BYTES = 80 * 1024 * 1024; // 80 MB for IndexedDB demo store

/** Downscale an uploaded photo so it fits comfortably in browser storage. */
async function resizeImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  let maxSide = 1280;
  let quality = 0.82;
  for (let attempt = 0; attempt < 5; attempt++) {
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL("image/jpeg", quality);
    if (url.length < 450_000 * 1.37) return url;
    maxSide = Math.round(maxSide * 0.8);
    quality -= 0.08;
  }
  throw new Error("too large");
}

function readVideoDuration(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      const secs = Math.round(video.duration);
      URL.revokeObjectURL(url);
      if (!Number.isFinite(secs) || secs <= 0) return resolve(undefined);
      const mins = Math.floor(secs / 60);
      const rem = secs % 60;
      resolve(`${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`);
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(undefined);
    };
    video.src = url;
  });
}

export function MediaManager({ collegeId, items }: { collegeId: string; items: GalleryItem[] }) {
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [editing, setEditing] = useState<GalleryItem | { newType: MediaType } | null>(null);
  const [deleting, setDeleting] = useState<GalleryItem | null>(null);
  const [previewing, setPreviewing] = useState<GalleryItem | null>(null);

  const photosCount = items.filter((i) => i.mediaType !== "video").length;
  const videosCount = items.filter((i) => i.mediaType === "video").length;
  const visible = items.filter((i) =>
    filter === "all" ? true : filter === "video" ? i.mediaType === "video" : i.mediaType !== "video",
  );

  return (
    <Card
      title="Photos & Videos Gallery"
      description="Photos and videos appear on the public Gallery page and on this college's website."
      actions={
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={() => setEditing({ newType: "video" })}>
            <Video className="h-4 w-4" /> Upload video
          </Button>
          <Button size="sm" onClick={() => setEditing({ newType: "image" })}>
            <ImagePlus className="h-4 w-4" /> Add photo
          </Button>
        </div>
      }
    >
      <div className="mb-4">
        <FilterTabs
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All Media", count: items.length },
            { value: "image", label: "Photos", count: photosCount },
            { value: "video", label: "Videos", count: videosCount },
          ]}
        />
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="No media yet"
          description="Add campus photos or upload event videos for this college."
          action={
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setEditing({ newType: "video" })}>
                Upload video
              </Button>
              <Button onClick={() => setEditing({ newType: "image" })}>Add photo</Button>
            </div>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-xl border border-line bg-white">
              <button
                type="button"
                onClick={() => setPreviewing(item)}
                className="group relative block aspect-[4/3] w-full bg-soft text-left"
              >
                <MediaThumbnail item={item} />
                <span className="absolute left-2 top-2 flex gap-1">
                  <Badge tone="navy">{item.category}</Badge>
                  {item.mediaType === "video" ? <Badge tone="amber">Video</Badge> : null}
                </span>
              </button>
              <div className="flex items-start justify-between gap-2 p-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-primary">{item.title}</span>
                  <span className="text-xs text-slate-500">
                    {item.date ?? "—"}
                    {item.uploaded ? " · uploaded" : ""}
                  </span>
                </span>
                <span className="flex shrink-0">
                  <Button size="sm" variant="ghost" aria-label={`Edit ${item.title}`} onClick={() => setEditing(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" aria-label={`Delete ${item.title}`} onClick={() => setDeleting(item)}>
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing ? (
        <MediaModal
          key={"newType" in editing ? `new-${editing.newType}` : editing.id}
          collegeId={collegeId}
          initialType={"newType" in editing ? editing.newType : editing.mediaType ?? "image"}
          item={"newType" in editing ? null : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}

      <Modal open={previewing !== null} onClose={() => setPreviewing(null)} title={previewing?.title ?? ""} wide>
        {previewing ? (
          <div className="flex justify-center">
            <MediaViewer item={previewing} className="max-h-[70vh] max-w-full rounded-lg object-contain" />
          </div>
        ) : null}
      </Modal>

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={`Delete ${deleting?.mediaType === "video" ? "video" : "photo"}?`}
        description={deleting?.title}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={async () => {
                if (!deleting) return;
                const result = await deleteGalleryItem(deleting.id);
                setDeleting(null);
                toast(result.ok ? "Media deleted" : result.error, result.ok ? "success" : "error");
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">It will be removed from the public gallery and college page.</p>
      </Modal>
    </Card>
  );
}

function MediaModal({
  collegeId,
  initialType,
  item,
  onClose,
}: {
  collegeId: string;
  initialType: MediaType;
  item: GalleryItem | null;
  onClose: () => void;
}) {
  const isVideo = (item?.mediaType ?? initialType) === "video";
  const [videoMode, setVideoMode] = useState<"upload" | "url">("upload");
  const [form, setForm] = useState({
    title: item?.title ?? "",
    category: (item?.category ?? "Events") as GalleryCategory,
    date: item?.date ?? "",
    src: item?.src ?? "",
    durationLabel: item?.durationLabel ?? "",
    videoUrl: item?.mediaType === "video" && !item.src.startsWith(IDB_PREFIX) ? item.src : "",
  });
  const [pendingVideoFile, setPendingVideoFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pickImage = async (file?: File) => {
    if (!file) return;
    setError(null);
    if (!file.type.startsWith("image/")) return setError("Choose an image file (JPG, PNG or WebP).");
    try {
      const src = await resizeImage(file);
      setForm((f) => ({ ...f, src, title: f.title || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") }));
    } catch {
      setError("Couldn't read this image. Try a different photo.");
    }
  };

  const pickVideo = async (file?: File) => {
    if (!file) return;
    setError(null);
    if (!file.type.startsWith("video/")) return setError("Choose a video file (MP4, WebM or MOV).");
    if (file.size > MAX_VIDEO_BYTES) return setError("Video must be 80 MB or smaller in demo storage.");
    const duration = await readVideoDuration(file);
    setPendingVideoFile(file);
    setForm((f) => ({
      ...f,
      durationLabel: duration ?? f.durationLabel,
      title: f.title || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
    }));
  };

  const save = async () => {
    setError(null);
    if (item) {
      setBusy(true);
      const result = await updateGalleryItem(item.id, {
        title: form.title,
        category: form.category,
        date: form.date || undefined,
      });
      setBusy(false);
      if (!result.ok) return setError(result.error);
      toast(isVideo ? "Video updated" : "Photo updated");
      return onClose();
    }

    if (!isVideo) {
      if (!form.src) return setError("Choose a photo to upload.");
      setBusy(true);
      const result = await addGalleryItem({
        collegeId,
        mediaType: "image",
        title: form.title,
        category: form.category,
        date: form.date || undefined,
        src: form.src,
      });
      setBusy(false);
      if (!result.ok) return setError(result.error);
      toast("Photo added to the gallery");
      return onClose();
    }

    // Video creation
    setBusy(true);
    let finalSrc = form.videoUrl.trim();
    if (videoMode === "upload") {
      if (!pendingVideoFile) {
        setBusy(false);
        return setError("Choose a video file to upload.");
      }
      const mediaId = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        await saveMediaBlob(mediaId, pendingVideoFile, {
          name: pendingVideoFile.name,
          type: pendingVideoFile.type,
          size: pendingVideoFile.size,
        });
        finalSrc = `${IDB_PREFIX}${mediaId}`;
      } catch {
        setBusy(false);
        return setError("Could not store the video in browser storage.");
      }
    } else {
      if (!finalSrc) {
        setBusy(false);
        return setError("Paste a YouTube link or direct MP4 video URL.");
      }
      if (!youtubeEmbedUrl(finalSrc) && !/^https?:\/\//i.test(finalSrc)) {
        setBusy(false);
        return setError("Enter a valid http(s) YouTube or MP4 URL.");
      }
    }

    const result = await addGalleryItem({
      collegeId,
      mediaType: "video",
      title: form.title,
      category: form.category,
      date: form.date || undefined,
      durationLabel: form.durationLabel || undefined,
      src: finalSrc,
    });
    setBusy(false);
    if (!result.ok) return setError(result.error);
    toast("Video added to the gallery");
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={item ? (isVideo ? "Edit video" : "Edit photo") : isVideo ? "Upload video" : "Add photo"}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy}>
            {item ? "Save" : "Add to gallery"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {!item && !isVideo ? (
          <>
            {form.src ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-soft">
                <img src={form.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ) : null}
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line px-4 py-6 text-center hover:border-primary">
              <Upload className="h-5 w-5 text-primary" />
              <span className="text-sm font-semibold text-primary">{form.src ? "Choose a different photo" : "Choose a photo"}</span>
              <span className="text-xs text-slate-500">JPG, PNG or WebP. Large photos are resized automatically.</span>
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickImage(e.target.files?.[0])} />
            </label>
          </>
        ) : null}

        {!item && isVideo ? (
          <div className="space-y-3">
            <div className="flex gap-2 rounded-lg bg-soft p-1">
              <button
                type="button"
                onClick={() => setVideoMode("upload")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                  videoMode === "upload" ? "bg-white text-primary shadow-sm" : "text-slate-600"
                }`}
              >
                <Upload className="h-3.5 w-3.5" /> Upload Video File
              </button>
              <button
                type="button"
                onClick={() => setVideoMode("url")}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                  videoMode === "url" ? "bg-white text-primary shadow-sm" : "text-slate-600"
                }`}
              >
                <Link2 className="h-3.5 w-3.5" /> YouTube / Video URL
              </button>
            </div>

            {videoMode === "upload" ? (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line px-4 py-6 text-center hover:border-primary">
                <Film className="h-6 w-6 text-primary" />
                <span className="text-sm font-semibold text-primary">
                  {pendingVideoFile ? pendingVideoFile.name : "Choose a video file (MP4, WebM, MOV)"}
                </span>
                <span className="text-xs text-slate-500">
                  {pendingVideoFile
                    ? `${(pendingVideoFile.size / (1024 * 1024)).toFixed(1)} MB${form.durationLabel ? ` · ${form.durationLabel}` : ""}`
                    : "Stored locally in browser IndexedDB (up to 80 MB)."}
                </span>
                <input type="file" accept="video/*" className="sr-only" onChange={(e) => pickVideo(e.target.files?.[0])} />
              </label>
            ) : (
              <Field label="YouTube or MP4 URL" required hint="Supports YouTube watch/share/shorts links or direct MP4 URLs.">
                {(id) => (
                  <Input
                    id={id}
                    value={form.videoUrl}
                    placeholder="https://www.youtube.com/watch?v=... or https://.../campus.mp4"
                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                  />
                )}
              </Field>
            )}
          </div>
        ) : null}

        <Field label={isVideo ? "Video title" : "Caption"} required>
          {(id) => <Input id={id} value={form.title} maxLength={90} onChange={(e) => setForm({ ...form, title: e.target.value })} />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            {(id) => (
              <Select
                id={id}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as GalleryCategory })}
                options={GALLERY_CATEGORIES.map((c) => ({ value: c, label: c }))}
              />
            )}
          </Field>
          <Field label="Date" hint="e.g. Feb 2026">
            {(id) => <Input id={id} value={form.date} maxLength={30} onChange={(e) => setForm({ ...form, date: e.target.value })} />}
          </Field>
        </div>
        <FormError message={error} />
      </div>
    </Modal>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, ImagePlus, Pencil, RotateCcw, Trash2, Upload } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { Badge, Button, Card, EmptyState, Field, FilterTabs, FormError, Input, Modal, PageHeader, Select, Textarea, toast } from "@/components/dashboard/ui";
import { effectiveContent } from "@/lib/demo/content";
import { GALLERY_CATEGORIES } from "@/lib/demo/gallery";
import { formatDateTime } from "@/lib/demo/selectors";
import type { GalleryCategory, GalleryItem } from "@/lib/demo/types";
import { addGalleryItem, deleteGalleryItem, resetContent, saveContent, updateGalleryItem } from "@/lib/services";

export default function ContentPage() {
  const { user, state } = useDashboard();
  const colleges = user.collegeId ? state.colleges.filter((c) => c.id === user.collegeId) : state.colleges;
  const [collegeId, setCollegeId] = useState(colleges[0].id);
  const [tab, setTab] = useState<"page" | "gallery">("page");
  const college = state.colleges.find((c) => c.id === collegeId)!;
  const photos = state.gallery.filter((g) => g.collegeId === collegeId);

  return (
    <>
      <PageHeader
        title="Website content"
        description="Edit the main content of each college's public page and its photo gallery."
        actions={
          <Link href={`/${collegeId}`} target="_blank" className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:bg-soft">
            View {college.shortName} page <ExternalLink className="h-4 w-4" />
          </Link>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {colleges.length > 1 ? (
          <Select aria-label="College" value={collegeId} onChange={(e) => setCollegeId(e.target.value)} options={colleges.map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` }))} className="sm:max-w-md" />
        ) : (
          <p className="text-sm font-semibold text-primary">{college.name}</p>
        )}
        <FilterTabs value={tab} onChange={setTab} options={[{ value: "page", label: "Page content" }, { value: "gallery", label: "Gallery", count: photos.length }]} />
      </div>

      {tab === "page" ? <PageContentForm key={collegeId} collegeId={collegeId} /> : <GalleryManager collegeId={collegeId} photos={photos} />}
    </>
  );
}

function PageContentForm({ collegeId }: { collegeId: string }) {
  const { state } = useDashboard();
  const override = state.content[collegeId];
  const current = effectiveContent(collegeId, override);
  const [form, setForm] = useState({
    tagline: current.tagline,
    announcement: current.announcement,
    about: current.about.join("\n\n"),
    highlights: current.highlights.join("\n"),
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const save = async () => {
    setError(null);
    setBusy("save");
    const result = await saveContent(collegeId, {
      tagline: form.tagline.trim(),
      announcement: form.announcement.trim(),
      about: form.about.split(/\n\s*\n/),
      highlights: form.highlights.split("\n"),
    });
    setBusy(null);
    if (!result.ok) return setError(result.error);
    toast("Saved — the college page is updated");
  };

  const restore = async () => {
    setBusy("reset");
    await resetContent(collegeId);
    const fresh = effectiveContent(collegeId);
    setForm({ tagline: fresh.tagline, announcement: "", about: fresh.about.join("\n\n"), highlights: fresh.highlights.join("\n") });
    setBusy(null);
    toast("Official content restored");
  };

  return (
    <Card
      title="Page content"
      description={override?.updatedAt ? `Last edited by ${override.updatedBy} · ${formatDateTime(override.updatedAt)}` : "Showing the official content from the college website."}
      actions={override ? <Badge tone="amber">Edited</Badge> : <Badge tone="green">Official</Badge>}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Field label="Tagline" required hint="Shown under the college name at the top of the page.">
            {(id) => <Input id={id} value={form.tagline} maxLength={120} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />}
          </Field>
          <Field label="Announcement banner" hint="Optional. Appears as a highlighted strip on the college page — leave empty to hide.">
            {(id) => <Input id={id} value={form.announcement} maxLength={160} placeholder="e.g. Admissions open for 2026-27 — apply before 30 June" onChange={(e) => setForm({ ...form, announcement: e.target.value })} />}
          </Field>
          <Field label="Key highlights" hint="One per line. Shown as tick marks beside the photo.">
            {(id) => <Textarea id={id} rows={7} value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />}
          </Field>
        </div>
        <Field label="About the college" required hint="Separate paragraphs with an empty line.">
          {(id) => <Textarea id={id} rows={16} value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} />}
        </Field>
      </div>
      <div className="mt-4">
        <FormError message={error} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={save} loading={busy === "save"}>
          Save & publish
        </Button>
        {override ? (
          <Button variant="secondary" onClick={restore} loading={busy === "reset"}>
            <RotateCcw className="h-4 w-4" /> Restore official content
          </Button>
        ) : null}
      </div>
    </Card>
  );
}

function GalleryManager({ collegeId, photos }: { collegeId: string; photos: GalleryItem[] }) {
  const [editing, setEditing] = useState<GalleryItem | "new" | null>(null);
  const [deleting, setDeleting] = useState<GalleryItem | null>(null);

  return (
    <Card
      title="Gallery"
      description="Photos appear on the public Gallery page and on this college's page."
      actions={
        <Button size="sm" onClick={() => setEditing("new")}>
          <ImagePlus className="h-4 w-4" /> Add photo
        </Button>
      }
    >
      {photos.length === 0 ? (
        <EmptyState title="No photos yet" description="Add campus, event or sports photos for this college." action={<Button onClick={() => setEditing("new")}>Add photo</Button>} />
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.id} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="relative aspect-[4/3] bg-soft">
                <img src={photo.src} alt={photo.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-2 top-2">
                  <Badge tone="navy">{photo.category}</Badge>
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 p-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-primary">{photo.title}</span>
                  <span className="text-xs text-slate-500">{photo.date ?? "—"}{photo.uploaded ? " · uploaded" : ""}</span>
                </span>
                <span className="flex shrink-0">
                  <Button size="sm" variant="ghost" aria-label={`Edit ${photo.title}`} onClick={() => setEditing(photo)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" aria-label={`Delete ${photo.title}`} onClick={() => setDeleting(photo)}>
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing ? <PhotoModal key={editing === "new" ? "new" : editing.id} collegeId={collegeId} photo={editing === "new" ? null : editing} onClose={() => setEditing(null)} /> : null}
      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Delete photo?"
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
                toast(result.ok ? "Photo deleted" : result.error, result.ok ? "success" : "error");
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">It will be removed from the public gallery.</p>
      </Modal>
    </Card>
  );
}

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

function PhotoModal({ collegeId, photo, onClose }: { collegeId: string; photo: GalleryItem | null; onClose: () => void }) {
  const [form, setForm] = useState({ title: photo?.title ?? "", category: (photo?.category ?? "Events") as GalleryCategory, date: photo?.date ?? "", src: photo?.src ?? "" });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pickFile = async (file?: File) => {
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

  const save = async () => {
    setError(null);
    if (!form.src) return setError("Choose a photo to upload.");
    setBusy(true);
    const result = photo
      ? await updateGalleryItem(photo.id, { title: form.title, category: form.category, date: form.date || undefined })
      : await addGalleryItem({ collegeId, title: form.title, category: form.category, date: form.date || undefined, src: form.src });
    setBusy(false);
    if (!result.ok) return setError(result.error);
    toast(photo ? "Photo updated" : "Photo added to the gallery");
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={photo ? "Edit photo" : "Add photo"}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy}>
            {photo ? "Save" : "Add to gallery"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {form.src ? (
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-soft">
            <img src={form.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        ) : null}
        {!photo ? (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line px-4 py-6 text-center hover:border-primary">
            <Upload className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary">{form.src ? "Choose a different photo" : "Choose a photo"}</span>
            <span className="text-xs text-slate-500">JPG, PNG or WebP. Large photos are resized automatically.</span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
        ) : null}
        <Field label="Caption" required>
          {(id) => <Input id={id} value={form.title} maxLength={90} onChange={(e) => setForm({ ...form, title: e.target.value })} />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            {(id) => <Select id={id} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as GalleryCategory })} options={GALLERY_CATEGORIES.map((c) => ({ value: c, label: c }))} />}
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

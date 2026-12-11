"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, ExternalLink, FileCheck2, RotateCcw } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { MediaManager } from "@/components/dashboard/MediaManager";
import { HeaderFooterCmsEditor, MainWebsiteCmsEditor } from "@/components/dashboard/SiteCmsEditors";
import { Badge, Button, Card, Field, FilterTabs, FormError, Input, PageHeader, Select, Textarea, toast } from "@/components/dashboard/ui";
import { canManageSiteCms, effectiveContent } from "@/lib/demo/content";
import { formatDateTime } from "@/lib/demo/selectors";
import { resetContent, saveContent } from "@/lib/services";

type ContentTab = "main" | "chrome" | "college" | "media";

export default function ContentPage() {
  const { user, state } = useDashboard();
  const isSuper = canManageSiteCms(user);
  const colleges = user.collegeId ? state.colleges.filter((c) => c.id === user.collegeId) : state.colleges;
  const [collegeId, setCollegeId] = useState(colleges[0].id);
  const [tab, setTab] = useState<ContentTab>(isSuper ? "main" : "college");
  const college = state.colleges.find((c) => c.id === collegeId)!;
  const media = state.gallery.filter((g) => g.collegeId === collegeId);

  const tabOptions: { value: ContentTab; label: string; count?: number }[] = isSuper
    ? [
        { value: "main", label: "Main Website" },
        { value: "chrome", label: "Header & Footer" },
        { value: "college", label: "College Pages" },
        { value: "media", label: "Gallery & Videos", count: media.length },
      ]
    : [
        { value: "college", label: "Page content" },
        { value: "media", label: "Gallery & Videos", count: media.length },
      ];

  return (
    <>
      <PageHeader
        title="Website content & CMS"
        description={
          isSuper
            ? "Manage the homepage, header, footer, individual college pages, photos and uploaded videos."
            : "Edit your college's public page, photos and videos."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/dashboard/documents"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-primary hover:bg-soft"
            >
              <FileCheck2 className="h-4 w-4 text-accent-dark" /> Documents
            </Link>
            <Link
              href="/dashboard/calendar"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-primary hover:bg-soft"
            >
              <CalendarDays className="h-4 w-4 text-accent-dark" /> Academic Calendar
            </Link>
            <Link
              href={tab === "main" || tab === "chrome" ? "/" : `/${collegeId}`}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-semibold text-primary hover:bg-soft"
            >
              View {tab === "main" || tab === "chrome" ? "Website" : college.shortName} <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs value={tab} onChange={setTab} options={tabOptions} />

        {(tab === "college" || tab === "media") && colleges.length > 1 ? (
          <Select
            aria-label="College"
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
            options={colleges.map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` }))}
            className="sm:max-w-md"
          />
        ) : tab === "college" || tab === "media" ? (
          <p className="text-sm font-semibold text-primary">{college.name}</p>
        ) : null}
      </div>

      {tab === "main" && isSuper ? <MainWebsiteCmsEditor /> : null}
      {tab === "chrome" && isSuper ? <HeaderFooterCmsEditor /> : null}
      {tab === "college" ? <PageContentForm key={collegeId} collegeId={collegeId} /> : null}
      {tab === "media" ? <MediaManager collegeId={collegeId} items={media} /> : null}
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
      title="College page content"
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
          Save &amp; publish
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

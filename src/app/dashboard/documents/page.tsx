"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ExternalLink, FileText, Link2, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { Badge, Button, Card, EmptyState, Field, FilterTabs, FormError, Input, Modal, PageHeader, SearchBox, Select, toast } from "@/components/dashboard/ui";
import { DOCUMENT_CATEGORIES } from "@/lib/demo/cms";
import { IDB_PREFIX, openMediaDocument, saveMediaBlob } from "@/lib/demo/mediaStore";
import { formatDate, lookups } from "@/lib/demo/selectors";
import type { CollegeDocument, DocumentCategory } from "@/lib/demo/types";
import { deleteDocument, saveDocument } from "@/lib/services";

const MAX_DOC_BYTES = 25 * 1024 * 1024; // 25 MB

export default function DocumentsPage() {
  const { user, state } = useDashboard();
  const { college } = lookups(state);
  const colleges = user.collegeId ? state.colleges.filter((c) => c.id === user.collegeId) : state.colleges;
  const [collegeFilter, setCollegeFilter] = useState(user.collegeId ?? "all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<CollegeDocument | "new" | null>(null);
  const [deleting, setDeleting] = useState<CollegeDocument | null>(null);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.documents.filter((doc) => {
      if (user.collegeId && doc.collegeId !== user.collegeId) return false;
      if (collegeFilter !== "all" && doc.collegeId !== collegeFilter) return false;
      if (categoryFilter !== "all" && doc.category !== categoryFilter) return false;
      if (q && !doc.label.toLowerCase().includes(q) && !(doc.note ?? "").toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.documents, user.collegeId, collegeFilter, categoryFilter, search]);

  const previewHref =
    collegeFilter !== "all" && collegeFilter !== "ngi" ? `/disclosures#docs-${collegeFilter}` : "/disclosures";

  return (
    <>
      <PageHeader
        title="Documents & disclosures"
        description="Upload or link statutory disclosures, approval letters, NOCs, staff lists and circulars. Updates appear across Mandatory Disclosures and every college page."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href={previewHref}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:bg-soft"
            >
              View Disclosures <ExternalLink className="h-4 w-4" />
            </Link>
            <Button onClick={() => setEditing("new")}>
              <Plus className="h-4 w-4" /> Add document
            </Button>
          </div>
        }
      />

      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {colleges.length > 1 ? (
            <Select
              aria-label="Filter by college"
              value={collegeFilter}
              onChange={(e) => setCollegeFilter(e.target.value)}
              options={[
                { value: "all", label: "All colleges & NGI Group" },
                { value: "ngi", label: "NGI Group-wide" },
                ...colleges.map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` })),
              ]}
              className="sm:w-72"
            />
          ) : null}
          <SearchBox value={search} onChange={setSearch} placeholder="Search document title…" />
        </div>
        <FilterTabs
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[{ value: "all", label: "All", count: visible.length }, ...DOCUMENT_CATEGORIES.map((c) => ({ value: c, label: c }))]}
        />
      </div>

      <Card>
        {visible.length === 0 ? (
          <EmptyState
            title="No documents match"
            description="Upload a PDF/image or paste a document link for this college."
            action={<Button onClick={() => setEditing("new")}>Add document</Button>}
          />
        ) : (
          <ul className="divide-y divide-line">
            {visible.map((doc) => (
              <li key={doc.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft text-accent-dark">
                    <FileText className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-primary">{doc.label}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Badge tone="navy">{doc.collegeId === "ngi" ? "NGI Group" : college(doc.collegeId)?.shortName ?? doc.collegeId}</Badge>
                      <Badge tone="slate">{doc.category}</Badge>
                      {doc.note ? <span>{doc.note}</span> : null}
                      {doc.uploaded ? <Badge tone="green">Uploaded</Badge> : null}
                      <span>· {formatDate(doc.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => void openMediaDocument(doc.href, doc.fileName || doc.label)}
                  >
                    Open <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" aria-label={`Edit ${doc.label}`} onClick={() => setEditing(doc)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" aria-label={`Delete ${doc.label}`} onClick={() => setDeleting(doc)}>
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {editing ? (
        <DocumentModal
          key={editing === "new" ? "new" : editing.id}
          doc={editing === "new" ? null : editing}
          defaultCollegeId={user.collegeId ?? (collegeFilter !== "all" ? collegeFilter : "skill-centre")}
          onClose={() => setEditing(null)}
        />
      ) : null}

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Delete document?"
        description={deleting?.label}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={async () => {
                if (!deleting) return;
                const res = await deleteDocument(deleting.id);
                setDeleting(null);
                toast(res.ok ? "Document deleted" : res.error, res.ok ? "success" : "error");
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">It will be removed from Mandatory Disclosures and the college page.</p>
      </Modal>
    </>
  );
}

function DocumentModal({
  doc,
  defaultCollegeId,
  onClose,
}: {
  doc: CollegeDocument | null;
  defaultCollegeId: string;
  onClose: () => void;
}) {
  const { user, state } = useDashboard();
  const [sourceMode, setSourceMode] = useState<"upload" | "url">(doc && !doc.href.startsWith(IDB_PREFIX) ? "url" : "upload");
  const [form, setForm] = useState({
    collegeId: doc?.collegeId ?? defaultCollegeId,
    label: doc?.label ?? "",
    category: (doc?.category ?? "Approval & Affiliation") as DocumentCategory,
    note: doc?.note ?? "",
    href: doc?.href ?? "",
  });
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pickFile = (file?: File) => {
    if (!file) return;
    setError(null);
    if (file.size > MAX_DOC_BYTES) return setError("Document must be 25 MB or smaller in demo storage.");
    setPendingFile(file);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
    setForm((f) => ({
      ...f,
      label: f.label || file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      note: f.note || `${ext} · ${sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`}`,
    }));
  };

  const save = async () => {
    setError(null);
    setBusy(true);
    let finalHref = form.href.trim();
    let fileName = doc?.fileName;
    let fileType = doc?.fileType;
    let uploaded = doc?.uploaded ?? false;

    if (sourceMode === "upload" && pendingFile) {
      const mediaId = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      try {
        await saveMediaBlob(mediaId, pendingFile, {
          name: pendingFile.name,
          type: pendingFile.type,
          size: pendingFile.size,
        });
        finalHref = `${IDB_PREFIX}${mediaId}`;
        fileName = pendingFile.name;
        fileType = pendingFile.type;
        uploaded = true;
      } catch {
        setBusy(false);
        return setError("Could not store file in browser storage.");
      }
    } else if (sourceMode === "upload" && !finalHref) {
      setBusy(false);
      return setError("Choose a file to upload.");
    } else if (sourceMode === "url") {
      if (!/^https?:\/\//i.test(finalHref) && !finalHref.startsWith("/")) {
        setBusy(false);
        return setError("Enter a valid URL starting with https:// or /.");
      }
      uploaded = false;
    }

    const res = await saveDocument({
      id: doc?.id,
      collegeId: form.collegeId,
      label: form.label,
      category: form.category,
      note: form.note.trim() || undefined,
      href: finalHref,
      fileName,
      fileType,
      uploaded,
    });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    toast(doc ? "Document updated" : "Document published");
    onClose();
  };

  const collegeOptions = user.collegeId
    ? state.colleges.filter((c) => c.id === user.collegeId).map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` }))
    : [
        { value: "ngi", label: "NGI — Group-Wide Statutory Document" },
        ...state.colleges.map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` })),
      ];

  return (
    <Modal
      open
      onClose={onClose}
      title={doc ? "Edit document" : "Add document"}
      wide
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy}>
            {doc ? "Save changes" : "Publish document"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="College / Scope" required>
            {(id) => (
              <Select
                id={id}
                value={form.collegeId}
                disabled={Boolean(user.collegeId)}
                onChange={(e) => setForm({ ...form, collegeId: e.target.value })}
                options={collegeOptions}
              />
            )}
          </Field>
          <Field label="Category" required>
            {(id) => (
              <Select
                id={id}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as DocumentCategory })}
                options={DOCUMENT_CATEGORIES.map((c) => ({ value: c, label: c }))}
              />
            )}
          </Field>
        </div>

        <Field label="Document title" required>
          {(id) => (
            <Input
              id={id}
              value={form.label}
              placeholder="e.g. Affiliation Order 2026-27 / RANC Approval Letter"
              onChange={(e) => setForm({ ...form, label: e.target.value })}
            />
          )}
        </Field>

        <div className="flex gap-2 rounded-lg bg-soft p-1">
          <button
            type="button"
            onClick={() => setSourceMode("upload")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
              sourceMode === "upload" ? "bg-white text-primary shadow-sm" : "text-slate-600"
            }`}
          >
            <Upload className="h-3.5 w-3.5" /> Upload PDF / Image
          </button>
          <button
            type="button"
            onClick={() => setSourceMode("url")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
              sourceMode === "url" ? "bg-white text-primary shadow-sm" : "text-slate-600"
            }`}
          >
            <Link2 className="h-3.5 w-3.5" /> External Document URL
          </button>
        </div>

        {sourceMode === "upload" ? (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line px-4 py-6 text-center hover:border-primary">
            <Upload className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary">
              {pendingFile ? pendingFile.name : doc?.fileName ? `Current: ${doc.fileName} (click to replace)` : "Choose PDF, DOC or Image file"}
            </span>
            <span className="text-xs text-slate-500">PDF, JPG, PNG, DOC/DOCX up to 25 MB.</span>
            <input type="file" accept=".pdf,image/*,.doc,.docx" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
        ) : (
          <Field label="Document URL" required hint="Direct link to PDF, image or web page.">
            {(id) => (
              <Input
                id={id}
                value={form.href}
                placeholder="https://www.nibmedu.com/wp-content/uploads/..."
                onChange={(e) => setForm({ ...form, href: e.target.value })}
              />
            )}
          </Field>
        )}

        <Field label="Format / Note" hint="Optional short label, e.g. PDF, Image, Session 2026-27">
          {(id) => <Input id={id} value={form.note} maxLength={50} onChange={(e) => setForm({ ...form, note: e.target.value })} />}
        </Field>
        <FormError message={error} />
      </div>
    </Modal>
  );
}

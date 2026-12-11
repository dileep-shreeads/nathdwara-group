"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink, Plus } from "lucide-react";
import AcademicCalendarBrowser from "@/components/AcademicCalendarBrowser";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { Button, Field, FormError, Input, Modal, PageHeader, Select, Textarea, toast } from "@/components/dashboard/ui";
import { CALENDAR_CATEGORIES } from "@/lib/demo/cms";
import { CAN } from "@/lib/demo/permissions";
import type { AcademicCalendarCategory, AcademicCalendarEvent } from "@/lib/demo/types";
import { deleteCalendarEvent, saveCalendarEvent } from "@/lib/services";

export default function DashboardCalendarPage() {
  const { user } = useDashboard();
  const canEdit = CAN.editCalendar(user.role);
  const [editing, setEditing] = useState<AcademicCalendarEvent | "new" | null>(null);
  const [deleting, setDeleting] = useState<AcademicCalendarEvent | null>(null);

  return (
    <>
      <PageHeader
        title="Academic calendar"
        description={
          canEdit
            ? "Publish academic milestones, exam dates, holidays and events. Changes appear immediately on the public Academic Calendar and student portal."
            : "Session dates, examinations, holidays and events for your college."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/academic-calendar"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:bg-soft"
            >
              View public calendar <ExternalLink className="h-4 w-4" />
            </Link>
            {canEdit ? (
              <Button onClick={() => setEditing("new")}>
                <Plus className="h-4 w-4" /> Add event
              </Button>
            ) : null}
          </div>
        }
      />

      <AcademicCalendarBrowser
        lockedCollegeId={user.collegeId}
        canManage={canEdit}
        onEdit={(ev) => setEditing(ev)}
        onDelete={(ev) => setDeleting(ev)}
      />

      {editing ? (
        <CalendarEventModal
          key={editing === "new" ? "new" : editing.id}
          event={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      ) : null}

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title="Delete calendar event?"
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
                const res = await deleteCalendarEvent(deleting.id);
                setDeleting(null);
                toast(res.ok ? "Event deleted" : res.error, res.ok ? "success" : "error");
              }}
            >
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">It will be removed from the public and portal calendars.</p>
      </Modal>
    </>
  );
}

function CalendarEventModal({ event, onClose }: { event: AcademicCalendarEvent | null; onClose: () => void }) {
  const { user, state } = useDashboard();
  const [form, setForm] = useState({
    title: event?.title ?? "",
    session: event?.session ?? "2026-27",
    collegeId: event?.collegeId ?? user.collegeId ?? "",
    category: (event?.category ?? "Academic") as AcademicCalendarCategory,
    startDate: event?.startDate ?? "2026-08-01",
    endDate: event?.endDate ?? "",
    description: event?.description ?? "",
    documentHref: event?.documentHref ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setError(null);
    setBusy(true);
    const res = await saveCalendarEvent({
      id: event?.id,
      title: form.title,
      session: form.session.trim() || "2026-27",
      collegeId: form.collegeId || undefined,
      category: form.category,
      startDate: form.startDate,
      endDate: form.endDate || undefined,
      description: form.description.trim() || undefined,
      documentHref: form.documentHref.trim() || undefined,
    });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    toast(event ? "Calendar event updated" : "Calendar event published");
    onClose();
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={event ? "Edit calendar event" : "Add academic calendar event"}
      wide
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy}>
            {event ? "Save changes" : "Publish event"}
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Event or milestone title" required>
            {(id) => (
              <Input
                id={id}
                value={form.title}
                placeholder="e.g. Odd Semester Mid-Term Assessment"
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            )}
          </Field>
        </div>
        <Field label="Session">
          {(id) => <Input id={id} value={form.session} placeholder="2026-27" onChange={(e) => setForm({ ...form, session: e.target.value })} />}
        </Field>
        <Field label="Category">
          {(id) => (
            <Select
              id={id}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as AcademicCalendarCategory })}
              options={CALENDAR_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
          )}
        </Field>
        <Field label="College / Scope">
          {(id) => (
            <Select
              id={id}
              value={form.collegeId}
              disabled={Boolean(user.collegeId)}
              onChange={(e) => setForm({ ...form, collegeId: e.target.value })}
              placeholder="All colleges (Group-wide)"
              options={state.colleges.map((c) => ({ value: c.id, label: `${c.shortName} — ${c.name}` }))}
            />
          )}
        </Field>
        <Field label="Related circular / PDF URL" hint="Optional link to a notice or PDF">
          {(id) => (
            <Input
              id={id}
              value={form.documentHref}
              placeholder="https://..."
              onChange={(e) => setForm({ ...form, documentHref: e.target.value })}
            />
          )}
        </Field>
        <Field label="Start date" required>
          {(id) => <Input id={id} type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />}
        </Field>
        <Field label="End date" hint="Optional for multi-day events">
          {(id) => <Input id={id} type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />}
        </Field>
        <div className="sm:col-span-2">
          <Field label="Details">
            {(id) => (
              <Textarea
                id={id}
                rows={3}
                value={form.description}
                placeholder="Instructions, timings, or examination notes..."
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            )}
          </Field>
        </div>
      </div>
      <div className="mt-3">
        <FormError message={error} />
      </div>
    </Modal>
  );
}

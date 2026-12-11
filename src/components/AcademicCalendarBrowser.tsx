"use client";

import { useMemo, useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Download, ExternalLink, List, Pencil, Trash2 } from "lucide-react";
import { NGI_INSTITUTIONS } from "@/data/ngiData";
import { CALENDAR_CATEGORIES, SEED_CALENDAR_EVENTS } from "@/lib/demo/cms";
import { openMediaDocument } from "@/lib/demo/mediaStore";
import { downloadFile, formatDate } from "@/lib/demo/selectors";
import { useDemoState } from "@/lib/demo/store";
import type { AcademicCalendarCategory, AcademicCalendarEvent } from "@/lib/demo/types";

const SHORT = Object.fromEntries(NGI_INSTITUTIONS.map((i) => [i.id, i.shortName]));

const CAT_BADGE: Record<AcademicCalendarCategory, string> = {
  Academic: "bg-blue-50 text-blue-800 ring-blue-200",
  Exam: "bg-rose-50 text-rose-800 ring-rose-200",
  Admission: "bg-amber-50 text-amber-800 ring-amber-200",
  Holiday: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Event: "bg-violet-50 text-violet-800 ring-violet-200",
};

function formatRange(start: string, end?: string) {
  if (!end || end === start) return formatDate(start);
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function monthKey(isoDate: string) {
  return isoDate.slice(0, 7); // YYYY-MM
}

function monthLabel(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function toIcs(events: AcademicCalendarEvent[]) {
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NGI//Academic Calendar//EN"];
  events.forEach((ev) => {
    const start = ev.startDate.replace(/-/g, "");
    const endRaw = ev.endDate ?? ev.startDate;
    const endDate = new Date(`${endRaw}T00:00:00Z`);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    const end = endDate.toISOString().slice(0, 10).replace(/-/g, "");
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${ev.id}@nathdwarainstitute.com`);
    lines.push(`DTSTART;VALUE=DATE:${start}`);
    lines.push(`DTEND;VALUE=DATE:${end}`);
    lines.push(`SUMMARY:${esc(ev.title)}`);
    if (ev.description) lines.push(`DESCRIPTION:${esc(ev.description)}`);
    lines.push(`CATEGORIES:${ev.category}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export default function AcademicCalendarBrowser({
  lockedCollegeId,
  canManage = false,
  onEdit,
  onDelete,
}: {
  lockedCollegeId?: string;
  canManage?: boolean;
  onEdit?: (ev: AcademicCalendarEvent) => void;
  onDelete?: (ev: AcademicCalendarEvent) => void;
}) {
  const state = useDemoState();
  const allEvents = state?.calendarEvents ?? SEED_CALENDAR_EVENTS;

  const sessions = useMemo(
    () => Array.from(new Set(allEvents.map((e) => e.session))).sort().reverse(),
    [allEvents],
  );
  const [session, setSession] = useState<string>("all");
  const [collegeId, setCollegeId] = useState<string>(lockedCollegeId ?? "all");
  const [category, setCategory] = useState<string>("all");
  const [view, setView] = useState<"list" | "month">("list");
  const [activeYm, setActiveYm] = useState<string>("2026-08");

  const filtered = useMemo(() => {
    return allEvents
      .filter((ev) => {
        if (session !== "all" && ev.session !== session) return false;
        if (lockedCollegeId) {
          if (ev.collegeId && ev.collegeId !== lockedCollegeId) return false;
        } else if (collegeId !== "all") {
          if (collegeId === "ngi" ? Boolean(ev.collegeId) : ev.collegeId && ev.collegeId !== collegeId) return false;
        }
        if (category !== "all" && ev.category !== category) return false;
        return true;
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [allEvents, session, collegeId, lockedCollegeId, category]);

  const groupedByMonth = useMemo(() => {
    const groups = new Map<string, AcademicCalendarEvent[]>();
    filtered.forEach((ev) => {
      const ym = monthKey(ev.startDate);
      const list = groups.get(ym) ?? [];
      list.push(ev);
      groups.set(ym, list);
    });
    return Array.from(groups.entries());
  }, [filtered]);

  // Monthly grid computation
  const [gridYear, gridMonth] = activeYm.split("-").map(Number);
  const firstDay = new Date(gridYear, gridMonth - 1, 1);
  const startOffset = firstDay.getDay(); // 0 = Sun
  const daysInMonth = new Date(gridYear, gridMonth, 0).getDate();

  const shiftMonth = (delta: number) => {
    const d = new Date(gridYear, gridMonth - 1 + delta, 1);
    setActiveYm(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  };

  const eventsOnDay = (day: number) => {
    const iso = `${gridYear}-${String(gridMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return filtered.filter((ev) => ev.startDate <= iso && (ev.endDate ?? ev.startDate) >= iso);
  };

  return (
    <div className="space-y-6">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Academic session"
            value={session}
            onChange={(e) => setSession(e.target.value)}
            className="rounded-lg border border-line bg-soft px-3 py-2 text-xs font-semibold text-primary focus:border-primary focus:outline-none"
          >
            <option value="all">All sessions</option>
            {sessions.map((s) => (
              <option key={s} value={s}>
                Session {s}
              </option>
            ))}
          </select>

          {!lockedCollegeId ? (
            <select
              aria-label="College"
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              className="rounded-lg border border-line bg-soft px-3 py-2 text-xs font-semibold text-primary focus:border-primary focus:outline-none"
            >
              <option value="all">All NGI colleges</option>
              <option value="ngi">Group-wide events only</option>
              {NGI_INSTITUTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortName} — {c.name}
                </option>
              ))}
            </select>
          ) : null}

          <div className="flex flex-wrap gap-1 rounded-lg bg-soft p-1">
            {["all", ...CALENDAR_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  category === cat ? "bg-white text-primary shadow-sm" : "text-slate-600 hover:text-primary"
                }`}
              >
                {cat === "all" ? "All" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg bg-soft p-1">
            <button
              type="button"
              onClick={() => setView("list")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                view === "list" ? "bg-white text-primary shadow-sm" : "text-slate-600"
              }`}
            >
              <List className="h-3.5 w-3.5" /> Schedule
            </button>
            <button
              type="button"
              onClick={() => setView("month")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                view === "month" ? "bg-white text-primary shadow-sm" : "text-slate-600"
              }`}
            >
              <CalendarIcon className="h-3.5 w-3.5" /> Month grid
            </button>
          </div>
          {filtered.length > 0 ? (
            <button
              type="button"
              onClick={() => downloadFile("ngi-academic-calendar.ics", toIcs(filtered), "text/calendar")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-primary hover:bg-soft"
            >
              <Download className="h-3.5 w-3.5 text-accent-dark" /> Export .ics
            </button>
          ) : null}
        </div>
      </div>

      {view === "list" ? (
        groupedByMonth.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center text-sm text-slate-500">
            No academic calendar events match your selection.
          </div>
        ) : (
          <div className="space-y-6">
            {groupedByMonth.map(([ym, events]) => (
              <section key={ym} className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <header className="flex items-center justify-between border-b border-line bg-soft/70 px-5 py-3">
                  <h3 className="font-display text-base font-bold text-primary">{monthLabel(ym)}</h3>
                  <span className="text-xs font-semibold text-slate-500">
                    {events.length} {events.length === 1 ? "event" : "events"}
                  </span>
                </header>
                <ul className="divide-y divide-line">
                  {events.map((ev) => {
                    const editable = canManage && (!lockedCollegeId || ev.collegeId === lockedCollegeId);
                    return (
                      <li key={ev.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${CAT_BADGE[ev.category]}`}>
                              {ev.category}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                              {ev.collegeId ? SHORT[ev.collegeId] ?? ev.collegeId : "All Colleges"}
                            </span>
                            <span className="text-xs font-semibold text-accent-dark">{formatRange(ev.startDate, ev.endDate)}</span>
                          </div>
                          <h4 className="mt-1.5 font-display text-base font-bold text-primary">{ev.title}</h4>
                          {ev.description ? <p className="mt-1 text-sm leading-relaxed text-slate-600">{ev.description}</p> : null}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {ev.documentHref ? (
                            <button
                              type="button"
                              onClick={() => void openMediaDocument(ev.documentHref!, ev.title)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-primary hover:border-primary"
                            >
                              Circular / PDF <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                          ) : null}
                          {editable && onEdit ? (
                            <button
                              type="button"
                              aria-label={`Edit ${ev.title}`}
                              onClick={() => onEdit(ev)}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-soft hover:text-primary"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                          ) : null}
                          {editable && onDelete ? (
                            <button
                              type="button"
                              aria-label={`Delete ${ev.title}`}
                              onClick={() => onDelete(ev)}
                              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )
      ) : (
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-line bg-soft/70 px-5 py-3">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="rounded-lg border border-line bg-white p-1.5 text-primary hover:bg-soft"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="font-display text-base font-bold text-primary">{monthLabel(activeYm)}</h3>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="rounded-lg border border-line bg-white p-1.5 text-primary hover:bg-soft"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-7 border-b border-line bg-soft/30 text-center text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-line">
            {Array.from({ length: startOffset }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[84px] bg-soft/30 p-1.5" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dayEvents = eventsOnDay(day);
              return (
                <div key={day} className="min-h-[84px] p-1.5 sm:min-h-[100px] sm:p-2">
                  <span className="inline-block text-xs font-bold text-slate-700">{day}</span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <div
                        key={ev.id}
                        title={`${ev.title}${ev.description ? ` — ${ev.description}` : ""}`}
                        className={`truncate rounded px-1.5 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${CAT_BADGE[ev.category]}`}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 ? (
                      <span className="block text-[10px] font-semibold text-slate-400">+{dayEvents.length - 3} more</span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

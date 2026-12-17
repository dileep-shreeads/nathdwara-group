"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Info, Search } from "lucide-react";
import { DocumentLinkCard } from "@/components/LiveInstitution";
import { NGI_INSTITUTIONS } from "@/data/ngiData";
import { DOCUMENT_CATEGORIES, SEED_DOCUMENTS } from "@/lib/demo/cms";
import { useDemoState } from "@/lib/demo/store";

export default function DisclosuresBrowser() {
  const state = useDemoState();
  const allDocs = state?.documents ?? SEED_DOCUMENTS;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allDocs.filter((doc) => {
      const matchCat = category === "all" || doc.category === category;
      const matchQ =
        !q ||
        doc.label.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        (doc.note ?? "").toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [allDocs, query, category]);

  const colleges = NGI_INSTITUTIONS.map((institution) => ({
    institution,
    documents: filteredDocs.filter((d) => d.collegeId === institution.id),
  })).sort((a, b) => b.documents.length - a.documents.length);

  const groupDocs = filteredDocs.filter((d) => d.collegeId === "ngi");

  return (
    <>
      <div className="mb-6 flex gap-3 rounded-xl border border-line bg-soft p-4 text-sm leading-6 text-slate-600">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p>
          Documents open directly in a new tab. Staff can upload or update documents for any college from the{" "}
          <Link href="/dashboard/documents" className="font-semibold text-primary underline underline-offset-2">
            Admin Dashboard
          </Link>
          . If a document you need is not listed, contact the college office.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search disclosures & orders..."
            aria-label="Search documents"
            className="w-full rounded-lg border border-line bg-white py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {["all", ...DOCUMENT_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-primary text-white"
                  : "border border-line bg-white text-slate-600 hover:border-primary hover:text-primary"
              }`}
            >
              {cat === "all" ? "All categories" : cat}
            </button>
          ))}
        </div>
      </div>

      <nav aria-label="Colleges" className="mb-10 flex flex-wrap gap-2">
        {colleges.map(({ institution, documents }) => (
          <a
            key={institution.id}
            href={`#docs-${institution.id}`}
            className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary"
          >
            {institution.shortName}
            <span className="ml-1.5 text-xs text-slate-400">{documents.length}</span>
          </a>
        ))}
        {groupDocs.length > 0 ? (
          <a
            href="#docs-ngi"
            className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:border-primary hover:text-primary"
          >
            NGI Group
            <span className="ml-1.5 text-xs text-slate-400">{groupDocs.length}</span>
          </a>
        ) : null}
      </nav>

      <div className="space-y-10">
        {groupDocs.length > 0 ? (
          <section id="docs-ngi" className="scroll-mt-32">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-dark">NGI</p>
                <h2 className="font-display text-xl font-bold text-primary md:text-2xl">
                  Group-Wide Statutory Documents
                </h2>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {groupDocs.map((doc) => (
                <li key={doc.id}>
                  <DocumentLinkCard doc={doc} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {colleges.map(({ institution, documents }) => (
          <section key={institution.id} id={`docs-${institution.id}`} className="scroll-mt-32">
            {institution.id === "skill-centre" ? <span id="docs-vdsms" className="scroll-mt-32" /> : null}
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-dark">{institution.shortName}</p>
                <h2 className="font-display text-xl font-bold text-primary md:text-2xl">{institution.name}</h2>
              </div>
              <Link href={`/${institution.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-accent-dark">
                College website <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            {documents.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {documents.map((doc) => (
                  <li key={doc.id}>
                    <DocumentLinkCard doc={doc} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-xl border border-dashed border-line p-5 text-sm text-slate-500">
                No documents published in this view for {institution.shortName} yet. Request copies from the college office.
              </p>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

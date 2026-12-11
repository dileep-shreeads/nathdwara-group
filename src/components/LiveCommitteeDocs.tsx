"use client";

import { DocumentLinkCard } from "@/components/LiveInstitution";
import { SEED_DOCUMENTS } from "@/lib/demo/cms";
import { useDemoState } from "@/lib/demo/store";

export default function LiveCommitteeDocs() {
  const state = useDemoState();
  const docs = (state?.documents ?? SEED_DOCUMENTS).filter(
    (doc) => doc.category === "Committee" || (doc.collegeId === "nlc" && doc.href.endsWith(".jpg")),
  );

  if (docs.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {docs.map((doc) => (
        <DocumentLinkCard key={doc.id} doc={doc} />
      ))}
    </div>
  );
}

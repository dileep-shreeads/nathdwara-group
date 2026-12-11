"use client";

import { useEffect, useState } from "react";

/**
 * Browser IndexedDB blob store for uploaded videos, PDFs, and large documents.
 * Using IndexedDB prevents blowing up the ~5 MB localStorage quota while keeping
 * the zero-backend demo portal working across page reloads.
 */

const DB_NAME = "ngi-demo-media";
const DB_VERSION = 1;
const STORE_NAME = "files";

export const IDB_PREFIX = "idb://";

interface StoredMediaRecord {
  id: string;
  blob: Blob;
  name?: string;
  type?: string;
  size?: number;
  createdAt: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open IndexedDB"));
  });
}

export function isIdbUrl(src?: string): src is string {
  return Boolean(src && src.startsWith(IDB_PREFIX));
}

export function idbMediaId(src: string): string {
  return src.slice(IDB_PREFIX.length);
}

export async function saveMediaBlob(
  id: string,
  blob: Blob,
  meta?: { name?: string; type?: string; size?: number },
): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const record: StoredMediaRecord = {
      id,
      blob,
      name: meta?.name,
      type: meta?.type || blob.type,
      size: meta?.size ?? blob.size,
      createdAt: new Date().toISOString(),
    };
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error("Failed to save media"));
  });
  db.close();
}

export async function getMediaRecord(id: string): Promise<StoredMediaRecord | null> {
  const db = await openDb();
  const result = await new Promise<StoredMediaRecord | null>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve((req.result as StoredMediaRecord | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error("Failed to read media"));
  });
  db.close();
  return result;
}

export async function deleteMediaBlob(id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Failed to delete media"));
    });
    db.close();
  } catch {
    /* ignore cleanup failure */
  }
}

export async function clearAllMediaBlobs(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Failed to clear media"));
    });
    db.close();
  } catch {
    /* ignore cleanup failure */
  }
}

/** Resolve normal URLs directly and "idb://<id>" records into temporary Object URLs. */
export function useResolvedMediaUrl(src?: string): string | undefined {
  const isIdb = isIdbUrl(src);
  const [objectUrl, setObjectUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!isIdb || !src) return;
    let active = true;
    let createdUrl: string | undefined;

    getMediaRecord(idbMediaId(src))
      .then((rec) => {
        if (!active || !rec?.blob) return;
        createdUrl = URL.createObjectURL(rec.blob);
        setObjectUrl(createdUrl);
      })
      .catch(() => {
        if (active) setObjectUrl(undefined);
      });

    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [isIdb, src]);

  if (!src) return undefined;
  return isIdb ? objectUrl : src;
}

/** Open a document URL (supports both external URLs and idb:// uploaded PDFs/images). */
export async function openMediaDocument(src: string, fallbackName = "document") {
  if (!isIdbUrl(src)) {
    window.open(src, "_blank", "noopener,noreferrer");
    return;
  }
  const rec = await getMediaRecord(idbMediaId(src));
  if (!rec?.blob) return;
  const blobUrl = URL.createObjectURL(rec.blob);
  const win = window.open(blobUrl, "_blank", "noopener,noreferrer");
  if (!win) {
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = rec.name || fallbackName;
    a.click();
  }
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
}

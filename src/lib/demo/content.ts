import { INSTITUTION_SITES } from "@/data/institutionSites";
import type { ContentOverride, User } from "./types";

export interface EffectiveContent {
  tagline: string;
  announcement: string;
  about: string[];
  highlights: string[];
}

/** Official content from institutionSites.ts, with any edits from Website Content applied. */
export function effectiveContent(collegeId: string, override?: ContentOverride): EffectiveContent {
  const site = INSTITUTION_SITES[collegeId];
  return {
    tagline: override?.tagline ?? site?.tagline ?? "",
    announcement: override?.announcement ?? "",
    about: override?.about ?? site?.welcome ?? [],
    highlights: override?.highlights ?? site?.highlights ?? [],
  };
}

export function canManageContent(user: User | undefined, collegeId: string) {
  if (!user) return false;
  if (user.role === "super_admin") return true;
  if (collegeId === "ngi" || !collegeId) return false;
  return user.role === "college_admin" && user.collegeId === collegeId;
}

export function canManageSiteCms(user: User | undefined) {
  return user?.role === "super_admin";
}

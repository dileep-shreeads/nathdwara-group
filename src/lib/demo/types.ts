/**
 * Data contracts for the NGI admin/student portal.
 * These mirror what the database tables will hold once Postgres is connected,
 * so screens built against them keep working when the data source changes.
 */

export type Role = "super_admin" | "college_admin" | "counsellor" | "accounts" | "student";

export interface College {
  id: string;
  name: string;
  shortName: string;
  affiliation: string;
  category: string;
  principal: string;
  phone: string;
}

export interface Programme {
  id: string;
  collegeId: string;
  name: string;
  level: "UG" | "PG" | "Integrated" | "Diploma" | "Vocational";
  duration: string;
  seats: number;
  annualFee: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  /** College-level staff only see their own college's records */
  collegeId?: string;
  /** Set for student logins */
  studentId?: string;
  applicationId?: string;
  status: "Active" | "Inactive";
  /** Demo only — the real backend must store a salted hash, never the password */
  password: string;
  lastLoginAt?: string;
  createdAt: string;
}

export type EnquiryStatus = "New" | "Contacted" | "Follow-up" | "Converted" | "Closed";
export type EnquirySource =
  | "Website form"
  | "Walk-in"
  | "Phone call"
  | "Social media"
  | "Referral"
  | "Education fair";

export interface Note {
  at: string;
  by: string;
  text: string;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  town: string;
  collegeId: string;
  programmeId?: string;
  courseLabel?: string;
  source: EnquirySource;
  status: EnquiryStatus;
  assignedTo?: string;
  followUpAt?: string;
  notes: Note[];
  createdAt: string;
}

export type ApplicationStage =
  | "Submitted"
  | "Documents Verified"
  | "Provisionally Admitted"
  | "Enrolled"
  | "Rejected";

export interface DocumentItem {
  name: string;
  required: boolean;
  verified: boolean;
}

export interface Application {
  id: string;
  candidateName: string;
  gender: "Male" | "Female";
  dob: string;
  phone: string;
  email: string;
  town: string;
  category: "General" | "OBC" | "SC" | "ST" | "EWS";
  collegeId: string;
  programmeId: string;
  qualifyingMarks: number;
  stage: ApplicationStage;
  documents: DocumentItem[];
  enquiryId?: string;
  studentId?: string;
  notes: Note[];
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  gender: "Male" | "Female";
  phone: string;
  email: string;
  guardianName: string;
  town: string;
  category: Application["category"];
  collegeId: string;
  programmeId: string;
  year: number;
  admissionDate: string;
  attendance: number;
  status: "Active" | "On Leave" | "Passed Out";
  applicationId?: string;
}

export type PaymentMode = "UPI" | "Cash" | "Bank transfer" | "Demand draft";

export interface Payment {
  id: string;
  receiptNo: string;
  amount: number;
  mode: PaymentMode;
  reference?: string;
  paidAt: string;
  recordedBy: string;
}

export interface Invoice {
  id: string;
  studentId: string;
  collegeId: string;
  title: string;
  session: string;
  amount: number;
  scholarship: number;
  dueDate: string;
  payments: Payment[];
  createdAt: string;
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  audience: "Everyone" | "Students" | "Staff";
  collegeId?: string;
  pinned: boolean;
  publishedAt: string;
  publishedBy: string;
}

export interface Activity {
  id: string;
  at: string;
  by: string;
  text: string;
  href?: string;
}

export type GalleryCategory = "Campus" | "Events" | "Sports" | "Academics";
export type MediaType = "image" | "video";

export interface GalleryItem {
  id: string;
  collegeId: string;
  category: GalleryCategory;
  mediaType?: MediaType;
  title: string;
  /** Free text such as "Feb 2024" */
  date?: string;
  /** URL, data URL, or "idb://<mediaId>" for uploaded media */
  src: string;
  /** Optional thumbnail URL for videos */
  posterSrc?: string;
  /** Optional duration badge such as "01:45" */
  durationLabel?: string;
  /** Added by staff through Website Content (stored in browser/IndexedDB in demo mode) */
  uploaded?: boolean;
  createdAt: string;
}

/** Fields a college can edit on its public page. Missing fields fall back to the official content. */
export interface ContentOverride {
  tagline?: string;
  announcement?: string;
  about?: string[];
  highlights?: string[];
  updatedAt?: string;
  updatedBy?: string;
}

export interface CmsLinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface CmsNavGroup {
  label: string;
  match: string[];
  items: CmsLinkItem[];
}

export interface HeaderCmsConfig {
  brandTitle: string;
  brandSubtitle: string;
  logoSrc: string;
  admissionPhone: string;
  email: string;
  antiRaggingHelpline: string;
  utilityLinks: CmsLinkItem[];
  navGroups: CmsNavGroup[];
  directLinks: CmsLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  showEnquireButton: boolean;
}

export interface FooterColumnCms {
  title: string;
  links: CmsLinkItem[];
}

export interface FooterCmsConfig {
  affiliationsText: string;
  antiRaggingHelpline: string;
  brandTitle: string;
  brandSubtitle: string;
  brandDescription: string;
  address: string;
  mapUrl: string;
  admissionPhone: string;
  officePhone: string;
  email: string;
  whatsapp: string;
  columns: FooterColumnCms[];
  copyrightText: string;
  bottomLinks: CmsLinkItem[];
}

export interface HeroSlideCms {
  id: string;
  eyebrow: string;
  heading: string;
  highlightText: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  primaryLink: string;
  secondaryLink: string;
  image: string;
  tag: string;
}

export interface MainStatCms {
  number: string;
  label: string;
  description: string;
  iconName: string;
}

export interface MainWebsiteCmsConfig {
  heroSlides: HeroSlideCms[];
  heroQuickStats: { value: string; label: string }[];
  stats: MainStatCms[];
  collegesSection: {
    badge: string;
    heading: string;
    highlightHeading: string;
    description: string;
  };
  pillarsSection: {
    badge: string;
    heading: string;
    highlightHeading: string;
    description: string;
  };
  placementsSection: {
    badge: string;
    heading: string;
    description: string;
    highestPackage: string;
    recruitingPartners: string;
    placementRate: string;
    industryMous: string;
  };
  scholarshipsSection: {
    badge: string;
    heading: string;
    description: string;
  };
  aboutSection: {
    badge: string;
    heading: string;
    highlightHeading: string;
    paragraphs: string[];
    campusTag: string;
    campusHeadline: string;
    campusSummary: string;
    legacyNumber: string;
    legacyLabel: string;
    image: string;
  };
  testimonialsSection: {
    badge: string;
    heading: string;
    description: string;
  };
  ctaBand: {
    title: string;
    description: string;
  };
}

export interface SiteCmsConfig {
  header?: Partial<HeaderCmsConfig>;
  footer?: Partial<FooterCmsConfig>;
  main?: Partial<MainWebsiteCmsConfig>;
  updatedAt?: string;
  updatedBy?: string;
}

export type DocumentCategory =
  | "Approval & Affiliation"
  | "NOC & Statutory"
  | "Staff & Students"
  | "Academic & Syllabus"
  | "Committee"
  | "Other";

export interface CollegeDocument {
  id: string;
  /** College ID ("nibm", "niet", "nlc", "npiti", "vdsms", "ayurved-nursing") or "ngi" for group-wide */
  collegeId: string;
  label: string;
  category: DocumentCategory;
  /** External URL or "idb://<mediaId>" for files uploaded from Dashboard */
  href: string;
  note?: string;
  fileName?: string;
  fileType?: string;
  uploaded?: boolean;
  createdAt: string;
  createdBy?: string;
}

export type AcademicCalendarCategory = "Academic" | "Exam" | "Admission" | "Holiday" | "Event";

export interface AcademicCalendarEvent {
  id: string;
  session: string;
  /** Omit or empty for all colleges (Group-wide) */
  collegeId?: string;
  title: string;
  category: AcademicCalendarCategory;
  /** YYYY-MM-DD */
  startDate: string;
  /** Optional YYYY-MM-DD */
  endDate?: string;
  description?: string;
  /** Optional link or uploaded document href (including idb://...) */
  documentHref?: string;
  createdAt: string;
  createdBy: string;
}

export interface DemoState {
  version: number;
  seededAt: string;
  colleges: College[];
  programmes: Programme[];
  users: User[];
  enquiries: Enquiry[];
  applications: Application[];
  students: Student[];
  invoices: Invoice[];
  notices: Notice[];
  activity: Activity[];
  gallery: GalleryItem[];
  content: Record<string, ContentOverride>;
  siteCms: SiteCmsConfig;
  documents: CollegeDocument[];
  calendarEvents: AcademicCalendarEvent[];
  counters: Record<string, number>;
}

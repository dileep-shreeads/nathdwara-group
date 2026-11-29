"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  ExternalLink,
  Eye,
  Filter,
  Image as ImageIcon,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import {
  Badge,
  Button,
  Card,
  Field,
  FormError,
  Input,
  Modal,
  PageHeader,
  Select,
  toast,
} from "@/components/dashboard/ui";
import {
  deleteGalleryItem,
  GalleryCategory,
  GalleryItem,
  loadGalleryItems,
  saveGalleryItem,
} from "@/data/galleryData";

const CATEGORIES: GalleryCategory[] = [
  "Campus & Infrastructure",
  "Laboratories & Workshops",
  "Events & Cultural Fests",
  "Sports & Activities",
  "Convocation & Academics",
];

const PRESET_IMAGE_OPTIONS = [
  { label: "Engineering Campus (NIET)", value: "/institutions/niet.jpg" },
  { label: "Biotechnology & Mgmt (NIBM)", value: "/institutions/nibm.jpg" },
  { label: "Law College Moot Court (NLC)", value: "/institutions/nlc.jpg" },
  { label: "Ayurveda Nursing Building (NCAN)", value: "/institutions/ayurved-nursing.jpg" },
  { label: "Medical Science Diagnostics (VDSMS)", value: "/institutions/vdsms.jpg" },
  { label: "ITI Industrial Workshop (NPITI)", value: "/institutions/npiti.jpg" },
  { label: "Central Campus Open Amphitheatre", value: "/auth/auth-bg.jpg" },
  { label: "Advanced Computer Research Lab", value: "/institutions/niet-card.jpg" },
  { label: "Biotech Clean Lab Facility", value: "/institutions/nibm-card.jpg" },
  { label: "Law Library & Seminar Hall", value: "/institutions/nlc-card.jpg" },
  { label: "Ayurveda Herbal Garden Outreach", value: "/institutions/ayurved-nursing-card.jpg" },
  { label: "Paramedical Pathology Lab", value: "/institutions/vdsms-card.jpg" },
];

export default function DashboardGalleryPage() {
  const { user, state } = useDashboard();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCollegeId, setSelectedCollegeId] = useState<string>(user.collegeId ?? "all");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  // Form State for Adding Photo
  const [formTitle, setFormTitle] = useState("");
  const [formCollegeId, setFormCollegeId] = useState(user.collegeId ?? "niet");
  const [formCategory, setFormCategory] = useState<GalleryCategory>("Campus & Infrastructure");
  const [formImage, setFormImage] = useState("/institutions/niet.jpg");
  const [formCustomUrl, setFormCustomUrl] = useState("");
  const [formCaption, setFormCaption] = useState("");
  const [formDate, setFormDate] = useState("Nov 2026");
  const [formFeatured, setFormFeatured] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    setItems(loadGalleryItems());
  }, []);

  const collegesList = state.colleges;

  // Filter items
  const filtered = useMemo(() => {
    return items.filter((item) => {
      // Role lock: college admin sees only their college
      if (user.collegeId && item.collegeId !== user.collegeId && item.collegeId !== "campus") {
        return false;
      }

      const matchCollege =
        selectedCollegeId === "all" || item.collegeId === selectedCollegeId;
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchQuery =
        search === "" ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.caption.toLowerCase().includes(search.toLowerCase()) ||
        item.collegeName.toLowerCase().includes(search.toLowerCase());

      return matchCollege && matchCat && matchQuery;
    });
  }, [items, user.collegeId, selectedCollegeId, selectedCategory, search]);

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}" from the gallery?`)) {
      const updated = deleteGalleryItem(id);
      setItems(updated);
      toast(`Deleted "${title}"`);
    }
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formTitle.trim()) {
      return setFormError("Please enter a photo title.");
    }

    const finalImage = formCustomUrl.trim() || formImage;
    if (!finalImage) {
      return setFormError("Please select or enter an image URL.");
    }

    const targetCollege = collegesList.find((c) => c.id === formCollegeId);
    const collegeName =
      formCollegeId === "campus"
        ? "NGI Central Campus"
        : targetCollege
        ? `${targetCollege.shortName} — ${targetCollege.name}`
        : formCollegeId.toUpperCase();

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: formTitle.trim(),
      collegeId: formCollegeId,
      collegeName,
      category: formCategory,
      image: finalImage,
      caption: formCaption.trim() || `${formTitle} at ${collegeName}`,
      date: formDate.trim() || "Session 2026",
      featured: formFeatured,
    };

    const updated = saveGalleryItem(newItem);
    setItems(updated);
    toast(`Added "${newItem.title}" to ${targetCollege?.shortName ?? "College"} Gallery`);
    setModalOpen(false);

    // Reset Form
    setFormTitle("");
    setFormCaption("");
    setFormCustomUrl("");
    setFormFeatured(false);
  };

  return (
    <>
      <PageHeader
        title="College Gallery Manager"
        description="Add, organize, and publish photographs for your college campus, laboratories, cultural fests, and workshops."
        actions={
          <div className="flex items-center gap-2">
            <Link
              href="/gallery"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-primary hover:bg-soft transition"
            >
              <span>Public Gallery View</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Button onClick={() => setModalOpen(true)}>
              <Plus className="h-4 w-4" /> Add Photo
            </Button>
          </div>
        }
      />

      {/* Stats Summary Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card padded>
          <dt className="text-xs text-slate-500">Total Photographs</dt>
          <dd className="mt-1 text-2xl font-bold text-primary">{items.length}</dd>
        </Card>
        <Card padded>
          <dt className="text-xs text-slate-500">Filtered View</dt>
          <dd className="mt-1 text-2xl font-bold text-primary">{filtered.length}</dd>
        </Card>
        <Card padded>
          <dt className="text-xs text-slate-500">Featured Showcase</dt>
          <dd className="mt-1 text-2xl font-bold text-amber-600">
            {items.filter((i) => i.featured).length}
          </dd>
        </Card>
        <Card padded>
          <dt className="text-xs text-slate-500">Constituent Colleges</dt>
          <dd className="mt-1 text-2xl font-bold text-primary">6 Institutes</dd>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card padded className="mb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            {/* College Filter */}
            {!user.collegeId ? (
              <div className="w-full sm:w-56">
                <Select
                  value={selectedCollegeId}
                  onChange={(e) => setSelectedCollegeId(e.target.value)}
                  options={[
                    { value: "all", label: "All Constituent Colleges" },
                    ...collegesList.map((c) => ({
                      value: c.id,
                      label: `${c.shortName} — ${c.name}`,
                    })),
                    { value: "campus", label: "NGI Central Campus" },
                  ]}
                />
              </div>
            ) : null}

            {/* Category Filter */}
            <div className="w-full sm:w-52">
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                options={[
                  { value: "All", label: "All Categories" },
                  ...CATEGORIES.map((cat) => ({ value: cat, label: cat })),
                ]}
              />
            </div>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search photo titles..."
              className="pl-9"
            />
          </div>
        </div>
      </Card>

      {/* Photo Cards Grid */}
      {filtered.length === 0 ? (
        <Card padded className="text-center py-12">
          <ImageIcon className="mx-auto h-12 w-12 text-slate-300 mb-2" />
          <h3 className="text-sm font-bold text-primary">No photographs found</h3>
          <p className="text-xs text-slate-500 mt-1">
            No photos match your current filters. Click &ldquo;Add Photo&rdquo; to publish a new memory.
          </p>
          <Button className="mt-4" onClick={() => setModalOpen(true)}>
            <Plus className="h-4 w-4" /> Add First Photo
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <Card key={item.id} padded={false} className="overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-[16/10] bg-slate-900 group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <Badge tone="blue">{item.collegeName.split("—")[0].trim()}</Badge>
                  {item.featured && (
                    <Badge tone="amber">
                      <Sparkles className="w-2.5 h-2.5 inline mr-1" /> Featured
                    </Badge>
                  )}
                </div>

                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setPreviewItem(item)}
                    className="p-1.5 rounded-lg bg-white/90 text-primary hover:bg-white transition text-xs shadow-sm"
                    title="Preview Image"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition text-xs shadow-sm"
                    title="Delete Image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <Calendar className="w-3 h-3 text-amber-500" />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-primary line-clamp-1">{item.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs">
                  <span className="text-slate-400 truncate pr-2 text-[11px]">{item.collegeName}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewItem(item)}
                      className="text-primary hover:underline font-semibold text-xs"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="text-rose-600 hover:text-rose-800 font-semibold text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Photo Modal */}
      {modalOpen && (
        <Modal
          open
          onClose={() => setModalOpen(false)}
          title="Add New College Photograph"
          description="Upload or link photos of institutional infrastructure, labs, workshops, celebrations, and sports."
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSavePhoto}>Publish to Gallery</Button>
            </>
          }
        >
          <form onSubmit={handleSavePhoto} className="space-y-4">
            <Field label="Photograph Title" required>
              {(id) => (
                <Input
                  id={id}
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Mechanical CAD/CAM Lab Inauguration"
                />
              )}
            </Field>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="College / Wing" required>
                {(id) => (
                  <Select
                    id={id}
                    value={formCollegeId}
                    onChange={(e) => setFormCollegeId(e.target.value)}
                    disabled={!!user.collegeId}
                    options={collegesList
                      .map((c) => ({
                        value: c.id,
                        label: `${c.shortName} — ${c.name}`,
                      }))
                      .concat([{ value: "campus", label: "NGI Central Campus" }])}
                  />
                )}
              </Field>

              <Field label="Category" required>
                {(id) => (
                  <Select
                    id={id}
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as GalleryCategory)}
                    options={CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
                  />
                )}
              </Field>
            </div>

            <Field label="Select from Institution Images Preset">
              {(id) => (
                <Select
                  id={id}
                  value={formImage}
                  onChange={(e) => {
                    setFormImage(e.target.value);
                    setFormCustomUrl("");
                  }}
                  options={PRESET_IMAGE_OPTIONS}
                />
              )}
            </Field>

            <Field label="Or Custom Image URL / Path">
              {(id) => (
                <Input
                  id={id}
                  value={formCustomUrl}
                  onChange={(e) => setFormCustomUrl(e.target.value)}
                  placeholder="https://example.com/photo.jpg or /institutions/photo.jpg"
                />
              )}
            </Field>

            {/* Live Thumbnail Preview */}
            <div className="rounded-xl border border-line bg-soft p-3">
              <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">Image Preview</span>
              <div className="relative aspect-[16/9] w-full max-w-xs mx-auto rounded-lg overflow-hidden bg-slate-900 border border-slate-700">
                <img
                  src={formCustomUrl.trim() || formImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <Field label="Caption / Description">
              {(id) => (
                <textarea
                  id={id}
                  rows={2}
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Briefly describe the equipment, event, or facility..."
                  className="w-full rounded-lg border border-line p-2 text-sm focus:border-primary focus:outline-none"
                />
              )}
            </Field>

            <div className="grid gap-3 sm:grid-cols-2 items-center">
              <Field label="Date / Session Tag">
                {(id) => (
                  <Input
                    id={id}
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    placeholder="e.g. Nov 2026 or Session 2026-27"
                  />
                )}
              </Field>

              <div className="flex items-center gap-2 pt-5">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <label htmlFor="featured-check" className="text-xs font-semibold text-slate-700 select-none">
                  Highlight as Featured Photo
                </label>
              </div>
            </div>

            <FormError message={formError} />
          </form>
        </Modal>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <Modal
          open
          onClose={() => setPreviewItem(null)}
          title={previewItem.title}
          description={`${previewItem.collegeName} · ${previewItem.category}`}
          footer={
            <Button onClick={() => setPreviewItem(null)}>Close Preview</Button>
          }
        >
          <div className="space-y-3">
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-950">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{previewItem.caption}</p>
            <div className="text-[11px] text-slate-400">Date recorded: {previewItem.date}</div>
          </div>
        </Modal>
      )}
    </>
  );
}

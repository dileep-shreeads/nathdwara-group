"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronRight,
  Expand,
  Filter,
  Image as ImageIcon,
  Layers,
  Search,
  Sparkles,
  UploadCloud,
  X,
  ZoomIn,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  GalleryCategory,
  GalleryItem,
  INITIAL_GALLERY_ITEMS,
  loadGalleryItems,
} from "@/data/galleryData";

const COLLEGES: { id: string; name: string; shortName: string }[] = [
  { id: "all", name: "All Colleges", shortName: "All" },
  { id: "niet", name: "NIET — Engineering & Technology", shortName: "NIET" },
  { id: "nibm", name: "NIBM — Biotechnology & Management", shortName: "NIBM" },
  { id: "nlc", name: "NLC — Nathdwara Law College", shortName: "NLC" },
  { id: "ayurved-nursing", name: "NCAN — Ayurveda Nursing", shortName: "NCAN" },
  { id: "vdsms", name: "VDSMS — Medical Science", shortName: "VDSMS" },
  { id: "npiti", name: "NPITI — Industrial Training", shortName: "NPITI" },
  { id: "campus", name: "NGI Central Campus", shortName: "Campus Life" },
];

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Campus & Infrastructure",
  "Laboratories & Workshops",
  "Events & Cultural Fests",
  "Sports & Activities",
  "Convocation & Academics",
];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [selectedCollege, setSelectedCollege] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    setItems(loadGalleryItems());
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCollege = selectedCollege === "all" || item.collegeId === selectedCollege;
      const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.collegeName.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCollege && matchCategory && matchSearch;
    });
  }, [items, selectedCollege, selectedCategory, searchQuery]);

  const activeIndex = activeItem ? filteredItems.findIndex((i) => i.id === activeItem.id) : -1;

  const handleNext = () => {
    if (activeIndex >= 0 && activeIndex < filteredItems.length - 1) {
      setActiveItem(filteredItems[activeIndex + 1]);
    } else {
      setActiveItem(filteredItems[0]);
    }
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveItem(filteredItems[activeIndex - 1]);
    } else {
      setActiveItem(filteredItems[filteredItems.length - 1]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeItem) return;
      if (e.key === "Escape") setActiveItem(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, activeIndex, filteredItems]);

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageHero
        eyebrow="Campus Moments & Facilities"
        title="Institutional Photo Gallery"
        description="Experience the vibrant student life, state-of-the-art laboratories, technical workshops, sports arena, and cultural celebrations across all constituent colleges of Nathdwara Group of Institutions."
        image="/institutions/niet.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Gallery" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Top Control Bar: Search + Quick Stats */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200/80 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-50 text-amber-700">
                <Camera className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-primary">Browse Campus Photography</h2>
                <p className="text-xs text-slate-500">
                  Showing <span className="font-bold text-primary">{filteredItems.length}</span> of {items.length} verified photographs
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search labs, campus, events..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-slate-50/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  &times;
                </button>
              )}
            </div>

            <Link
              href="/dashboard/gallery"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-light transition shrink-0"
            >
              <UploadCloud className="w-3.5 h-3.5 text-accent" />
              <span>Add Photos (Staff)</span>
            </Link>
          </div>
        </div>

        {/* College Filter Tabs */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Building2 className="w-3.5 h-3.5" />
            <span>Select College / Institute</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {COLLEGES.map((c) => {
              const active = selectedCollege === c.id;
              const count =
                c.id === "all"
                  ? items.length
                  : items.filter((i) => i.collegeId === c.id).length;

              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCollege(c.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    active
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80"
                  }`}
                >
                  <span>{c.shortName}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Filter className="w-3.5 h-3.5" />
            <span>Category Filter</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    active
                      ? "bg-amber-100 text-amber-900 border border-amber-300 font-semibold"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/70"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
            <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-primary">No photographs match your filter</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try switching the college selection or clearing the search query to view more campus photos.
            </p>
            <button
              onClick={() => {
                setSelectedCollege("all");
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* College Tag Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-white/95 text-primary backdrop-blur-sm shadow-sm uppercase tracking-wider">
                      {item.collegeName.split("—")[0].trim()}
                    </span>
                    {item.featured && (
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-500 text-white shadow-sm flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" /> Featured
                      </span>
                    )}
                  </div>

                  {/* Date Tag */}
                  <div className="absolute bottom-3 left-3 text-[11px] font-medium text-white/90 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-accent" />
                    <span>{item.date}</span>
                  </div>

                  {/* Hover Expand Icon */}
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0">
                    <Expand className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded inline-block mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-primary group-hover:text-accent-dark transition line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                    <span className="truncate pr-2">{item.collegeName}</span>
                    <span className="text-primary font-bold group-hover:translate-x-0.5 transition-transform shrink-0 flex items-center gap-0.5">
                      View <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Staff Upload Callout Container */}
        <div className="mt-14 bg-gradient-to-br from-primary via-primary-dark to-royal rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-accent border border-white/10 inline-flex items-center gap-1.5 mb-3">
                <Building2 className="w-3.5 h-3.5" /> College Administration & Media Cell
              </span>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Are you an institution coordinator or faculty?
              </h3>
              <p className="text-xs sm:text-sm text-white/70 mt-2 leading-relaxed">
                Add official photographs for your respective college, laboratories, workshops, sports achievements, and campus events directly from your dashboard module.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/gallery"
                className="px-5 py-3 rounded-xl bg-accent text-primary font-bold text-xs hover:bg-accent-dark transition shadow-md inline-flex items-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Open Dashboard Gallery Manager</span>
              </Link>
              <Link
                href="/dashboard/college-content"
                className="px-5 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 font-bold text-xs transition inline-flex items-center gap-2"
              >
                <Layers className="w-4 h-4" />
                <span>College Content Manager</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950/60">
              <div className="flex items-center gap-2 truncate pr-4">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {activeItem.category}
                </span>
                <h4 className="text-sm font-bold text-white truncate">{activeItem.title}</h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
                  aria-label="Close viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Image View */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain"
              />

              {/* Prev / Next navigation buttons */}
              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/60 hover:bg-slate-900 text-white backdrop-blur-sm transition border border-white/10"
                aria-label="Previous photo"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/60 hover:bg-slate-900 text-white backdrop-blur-sm transition border border-white/10"
                aria-label="Next photo"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption & Details */}
            <div className="p-5 bg-slate-950/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800">
              <div>
                <span className="text-xs font-semibold text-accent block">{activeItem.collegeName}</span>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">
                  {activeItem.caption}
                </p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[11px] text-slate-400 font-medium block">Recorded Date: {activeItem.date}</span>
                <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">
                  Photo {activeIndex + 1} of {filteredItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { useDashboard } from "@/components/dashboard/DashboardShell";
import { Badge, Button, Card, Field, FormError, Input, Select, Textarea, toast } from "@/components/dashboard/ui";
import { effectiveFooterCms, effectiveHeaderCms, effectiveMainCms } from "@/lib/demo/cms";
import { formatDateTime } from "@/lib/demo/selectors";
import type { CmsLinkItem, FooterCmsConfig, HeaderCmsConfig, MainWebsiteCmsConfig } from "@/lib/demo/types";
import { resetSiteCms, saveFooterCms, saveHeaderCms, saveMainCms } from "@/lib/services";

export function HeaderFooterCmsEditor() {
  const { state } = useDashboard();
  const cms = state.siteCms;
  const [header, setHeader] = useState<HeaderCmsConfig>(() => effectiveHeaderCms(cms));
  const [footer, setFooter] = useState<FooterCmsConfig>(() => effectiveFooterCms(cms));
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSaveHeader = async () => {
    setError(null);
    setBusy("header");
    const res = await saveHeaderCms(header);
    setBusy(null);
    if (!res.ok) return setError(res.error);
    toast("Header saved — live on the public website");
  };

  const handleResetHeader = async () => {
    setBusy("reset-header");
    await resetSiteCms("header");
    setHeader(effectiveHeaderCms(undefined));
    setBusy(null);
    toast("Official header restored");
  };

  const handleSaveFooter = async () => {
    setError(null);
    setBusy("footer");
    const res = await saveFooterCms(footer);
    setBusy(null);
    if (!res.ok) return setError(res.error);
    toast("Footer saved — live on the public website");
  };

  const handleResetFooter = async () => {
    setBusy("reset-footer");
    await resetSiteCms("footer");
    setFooter(effectiveFooterCms(undefined));
    setBusy(null);
    toast("Official footer restored");
  };

  const updateUtilityLink = (idx: number, patch: Partial<CmsLinkItem>) => {
    setHeader((prev) => ({
      ...prev,
      utilityLinks: prev.utilityLinks.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const updateDirectLink = (idx: number, patch: Partial<CmsLinkItem>) => {
    setHeader((prev) => ({
      ...prev,
      directLinks: prev.directLinks.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const updateGroupLink = (groupIdx: number, linkIdx: number, patch: Partial<CmsLinkItem>) => {
    setHeader((prev) => ({
      ...prev,
      navGroups: prev.navGroups.map((g, gi) =>
        gi === groupIdx
          ? { ...g, items: g.items.map((item, li) => (li === linkIdx ? { ...item, ...patch } : item)) }
          : g,
      ),
    }));
  };

  const updateFooterColLink = (colIdx: number, linkIdx: number, patch: Partial<CmsLinkItem>) => {
    setFooter((prev) => ({
      ...prev,
      columns: prev.columns.map((c, ci) =>
        ci === colIdx ? { ...c, links: c.links.map((item, li) => (li === linkIdx ? { ...item, ...patch } : item)) } : c,
      ),
    }));
  };

  return (
    <div className="space-y-6">
      {error ? <FormError message={error} /> : null}

      <Card
        title="Website Header"
        description={cms.updatedAt ? `Last updated by ${cms.updatedBy} · ${formatDateTime(cms.updatedAt)}` : "Top utility bar, brand identity, navigation menus and primary CTA."}
        actions={cms.header ? <Badge tone="amber">Edited</Badge> : <Badge tone="green">Official</Badge>}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Brand title" required>
            {(id) => <Input id={id} value={header.brandTitle} onChange={(e) => setHeader({ ...header, brandTitle: e.target.value })} />}
          </Field>
          <Field label="Brand subtitle">
            {(id) => <Input id={id} value={header.brandSubtitle} onChange={(e) => setHeader({ ...header, brandSubtitle: e.target.value })} />}
          </Field>
          <Field label="Logo image URL">
            {(id) => <Input id={id} value={header.logoSrc} onChange={(e) => setHeader({ ...header, logoSrc: e.target.value })} />}
          </Field>
          <Field label="Admission helpline phone">
            {(id) => <Input id={id} value={header.admissionPhone} onChange={(e) => setHeader({ ...header, admissionPhone: e.target.value })} />}
          </Field>
          <Field label="Header email">
            {(id) => <Input id={id} value={header.email} onChange={(e) => setHeader({ ...header, email: e.target.value })} />}
          </Field>
          <Field label="Anti-Ragging helpline">
            {(id) => <Input id={id} value={header.antiRaggingHelpline} onChange={(e) => setHeader({ ...header, antiRaggingHelpline: e.target.value })} />}
          </Field>
          <Field label="CTA button label">
            {(id) => <Input id={id} value={header.ctaLabel} onChange={(e) => setHeader({ ...header, ctaLabel: e.target.value })} />}
          </Field>
          <Field label="CTA button link">
            {(id) => <Input id={id} value={header.ctaHref} onChange={(e) => setHeader({ ...header, ctaHref: e.target.value })} />}
          </Field>
          <div className="flex items-end pb-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={header.showEnquireButton}
                onChange={(e) => setHeader({ ...header, showEnquireButton: e.target.checked })}
                className="h-4 w-4 rounded border-line accent-primary"
              />
              Show &ldquo;Enquire&rdquo; popup button
            </label>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-soft/50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary">Top Utility Links</h3>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setHeader({ ...header, utilityLinks: [...header.utilityLinks, { label: "New Link", href: "/" }] })}
              >
                <Plus className="h-3.5 w-3.5" /> Add link
              </Button>
            </div>
            <div className="space-y-2.5">
              {header.utilityLinks.map((item, idx) => (
                <div key={idx} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                  <Input aria-label="Label" placeholder="Label" value={item.label} onChange={(e) => updateUtilityLink(idx, { label: e.target.value })} />
                  <Input aria-label="URL" placeholder="/path or https://..." value={item.href} onChange={(e) => updateUtilityLink(idx, { href: e.target.value })} />
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label="Remove utility link"
                    onClick={() => setHeader({ ...header, utilityLinks: header.utilityLinks.filter((_, i) => i !== idx) })}
                  >
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-soft/50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary">Direct Top-Bar Links</h3>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setHeader({ ...header, directLinks: [...header.directLinks, { label: "New Page", href: "/" }] })}
              >
                <Plus className="h-3.5 w-3.5" /> Add link
              </Button>
            </div>
            <div className="space-y-2.5">
              {header.directLinks.map((item, idx) => (
                <div key={idx} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                  <Input aria-label="Label" placeholder="Label" value={item.label} onChange={(e) => updateDirectLink(idx, { label: e.target.value })} />
                  <Input aria-label="URL" placeholder="/path" value={item.href} onChange={(e) => updateDirectLink(idx, { href: e.target.value })} />
                  <Button
                    size="sm"
                    variant="ghost"
                    aria-label="Remove direct link"
                    onClick={() => setHeader({ ...header, directLinks: header.directLinks.filter((_, i) => i !== idx) })}
                  >
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="mb-3 text-sm font-bold text-primary">Dropdown Navigation Menus</h3>
          <div className="grid gap-4 lg:grid-cols-2">
            {header.navGroups.map((group, gIdx) => (
              <div key={gIdx} className="rounded-xl border border-line p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Input
                    aria-label="Menu group title"
                    value={group.label}
                    onChange={(e) =>
                      setHeader({
                        ...header,
                        navGroups: header.navGroups.map((g, i) => (i === gIdx ? { ...g, label: e.target.value } : g)),
                      })
                    }
                    className="max-w-xs font-semibold"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() =>
                      setHeader({
                        ...header,
                        navGroups: header.navGroups.map((g, i) =>
                          i === gIdx ? { ...g, items: [...g.items, { label: "New Item", href: "/", description: "" }] } : g,
                        ),
                      })
                    }
                  >
                    <Plus className="h-3.5 w-3.5" /> Item
                  </Button>
                </div>
                <div className="space-y-2">
                  {group.items.map((link, lIdx) => (
                    <div key={lIdx} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                      <Input placeholder="Label" value={link.label} onChange={(e) => updateGroupLink(gIdx, lIdx, { label: e.target.value })} />
                      <Input placeholder="/href" value={link.href} onChange={(e) => updateGroupLink(gIdx, lIdx, { href: e.target.value })} />
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-label="Remove nav item"
                        onClick={() =>
                          setHeader({
                            ...header,
                            navGroups: header.navGroups.map((g, i) =>
                              i === gIdx ? { ...g, items: g.items.filter((_, li) => li !== lIdx) } : g,
                            ),
                          })
                        }
                      >
                        <Trash2 className="h-4 w-4 text-rose-600" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={handleSaveHeader} loading={busy === "header"}>
            Save &amp; publish header
          </Button>
          {cms.header ? (
            <Button variant="secondary" onClick={handleResetHeader} loading={busy === "reset-header"}>
              <RotateCcw className="h-4 w-4" /> Restore official header
            </Button>
          ) : null}
        </div>
      </Card>

      <Card
        title="Website Footer"
        description="Affiliations bar, campus contact details, footer columns and legal links."
        actions={cms.footer ? <Badge tone="amber">Edited</Badge> : <Badge tone="green">Official</Badge>}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <Field label="Affiliations & recognitions strip">
              {(id) => <Input id={id} value={footer.affiliationsText} onChange={(e) => setFooter({ ...footer, affiliationsText: e.target.value })} />}
            </Field>
          </div>
          <Field label="Footer brand title">
            {(id) => <Input id={id} value={footer.brandTitle} onChange={(e) => setFooter({ ...footer, brandTitle: e.target.value })} />}
          </Field>
          <Field label="Footer brand subtitle">
            {(id) => <Input id={id} value={footer.brandSubtitle} onChange={(e) => setFooter({ ...footer, brandSubtitle: e.target.value })} />}
          </Field>
          <Field label="Anti-Ragging helpline">
            {(id) => <Input id={id} value={footer.antiRaggingHelpline} onChange={(e) => setFooter({ ...footer, antiRaggingHelpline: e.target.value })} />}
          </Field>
          <div className="sm:col-span-2 lg:col-span-3">
            <Field label="Campus summary">
              {(id) => <Textarea id={id} rows={2} value={footer.brandDescription} onChange={(e) => setFooter({ ...footer, brandDescription: e.target.value })} />}
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Campus address" required>
              {(id) => <Input id={id} value={footer.address} onChange={(e) => setFooter({ ...footer, address: e.target.value })} />}
            </Field>
          </div>
          <Field label="Google Maps URL">
            {(id) => <Input id={id} value={footer.mapUrl} onChange={(e) => setFooter({ ...footer, mapUrl: e.target.value })} />}
          </Field>
          <Field label="Admission phone">
            {(id) => <Input id={id} value={footer.admissionPhone} onChange={(e) => setFooter({ ...footer, admissionPhone: e.target.value })} />}
          </Field>
          <Field label="Office phone">
            {(id) => <Input id={id} value={footer.officePhone} onChange={(e) => setFooter({ ...footer, officePhone: e.target.value })} />}
          </Field>
          <Field label="Email">
            {(id) => <Input id={id} value={footer.email} onChange={(e) => setFooter({ ...footer, email: e.target.value })} />}
          </Field>
          <Field label="WhatsApp number (with country code)">
            {(id) => <Input id={id} value={footer.whatsapp} onChange={(e) => setFooter({ ...footer, whatsapp: e.target.value })} />}
          </Field>
          <div className="sm:col-span-2">
            <Field label="Copyright line">
              {(id) => <Input id={id} value={footer.copyrightText} onChange={(e) => setFooter({ ...footer, copyrightText: e.target.value })} />}
            </Field>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {footer.columns.map((col, cIdx) => (
            <div key={cIdx} className="rounded-xl border border-line p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <Input
                  aria-label="Column heading"
                  value={col.title}
                  onChange={(e) =>
                    setFooter({
                      ...footer,
                      columns: footer.columns.map((c, i) => (i === cIdx ? { ...c, title: e.target.value } : c)),
                    })
                  }
                  className="font-semibold"
                />
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    setFooter({
                      ...footer,
                      columns: footer.columns.map((c, i) =>
                        i === cIdx ? { ...c, links: [...c.links, { label: "New Link", href: "/" }] } : c,
                      ),
                    })
                  }
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="space-y-2">
                {col.links.map((link, lIdx) => (
                  <div key={lIdx} className="grid grid-cols-[1fr_1fr_auto] items-center gap-1.5">
                    <Input placeholder="Label" value={link.label} onChange={(e) => updateFooterColLink(cIdx, lIdx, { label: e.target.value })} />
                    <Input placeholder="/href" value={link.href} onChange={(e) => updateFooterColLink(cIdx, lIdx, { href: e.target.value })} />
                    <Button
                      size="sm"
                      variant="ghost"
                      aria-label="Remove footer link"
                      onClick={() =>
                        setFooter({
                          ...footer,
                          columns: footer.columns.map((c, i) =>
                            i === cIdx ? { ...c, links: c.links.filter((_, li) => li !== lIdx) } : c,
                          ),
                        })
                      }
                    >
                      <Trash2 className="h-4 w-4 text-rose-600" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={handleSaveFooter} loading={busy === "footer"}>
            Save &amp; publish footer
          </Button>
          {cms.footer ? (
            <Button variant="secondary" onClick={handleResetFooter} loading={busy === "reset-footer"}>
              <RotateCcw className="h-4 w-4" /> Restore official footer
            </Button>
          ) : null}
        </div>
      </Card>
    </div>
  );
}

export function MainWebsiteCmsEditor() {
  const { state } = useDashboard();
  const cms = state.siteCms;
  const [main, setMain] = useState<MainWebsiteCmsConfig>(() => effectiveMainCms(cms));
  const [slideIdx, setSlideIdx] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const safeSlideIdx = Math.min(slideIdx, main.heroSlides.length - 1);
  const activeSlide = main.heroSlides[safeSlideIdx];

  const handleSave = async () => {
    setError(null);
    setBusy("save");
    const res = await saveMainCms({
      ...main,
      aboutSection: {
        ...main.aboutSection,
        paragraphs: main.aboutSection.paragraphs.map((p) => p.trim()).filter(Boolean),
      },
    });
    setBusy(null);
    if (!res.ok) return setError(res.error);
    toast("Main website content published");
  };

  const handleReset = async () => {
    setBusy("reset");
    await resetSiteCms("main");
    setMain(effectiveMainCms(undefined));
    setSlideIdx(0);
    setBusy(null);
    toast("Official homepage content restored");
  };

  const updateSlide = (patch: Partial<MainWebsiteCmsConfig["heroSlides"][number]>) => {
    setMain((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s, idx) => (idx === safeSlideIdx ? { ...s, ...patch } : s)),
    }));
  };

  return (
    <div className="space-y-6">
      {error ? <FormError message={error} /> : null}

      <Card
        title="Homepage Hero Slides & Quick Stats"
        description="Edit the main hero carousel slides, headlines, CTAs, background images, and quick stats."
        actions={cms.main ? <Badge tone="amber">Edited</Badge> : <Badge tone="green">Official</Badge>}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {main.heroSlides.map((s, idx) => (
              <Button
                key={s.id}
                size="sm"
                variant={idx === safeSlideIdx ? "primary" : "secondary"}
                onClick={() => setSlideIdx(idx)}
              >
                Slide {idx + 1}
              </Button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                const nextId = `slide-${Date.now()}`;
                setMain((prev) => ({
                  ...prev,
                  heroSlides: [
                    ...prev.heroSlides,
                    {
                      id: nextId,
                      eyebrow: "NATHDWARA GROUP OF INSTITUTIONS",
                      heading: "New Announcement Headline",
                      highlightText: "2026-27",
                      description: "Add a concise description for this hero slide.",
                      primaryCta: "Apply Now",
                      secondaryCta: "Explore Programmes",
                      primaryLink: "/admissions",
                      secondaryLink: "/programs",
                      image: "/institutions/nibm-card.jpg",
                      tag: "Admissions Open",
                    },
                  ],
                }));
                setSlideIdx(main.heroSlides.length);
              }}
            >
              <Plus className="h-3.5 w-3.5" /> Add slide
            </Button>
            {main.heroSlides.length > 1 ? (
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  setMain((prev) => ({
                    ...prev,
                    heroSlides: prev.heroSlides.filter((_, i) => i !== safeSlideIdx),
                  }));
                  setSlideIdx(0);
                }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete slide
              </Button>
            ) : null}
          </div>
        </div>

        {activeSlide ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eyebrow badge">
              {(id) => <Input id={id} value={activeSlide.eyebrow} onChange={(e) => updateSlide({ eyebrow: e.target.value })} />}
            </Field>
            <Field label="Slide tag">
              {(id) => <Input id={id} value={activeSlide.tag} onChange={(e) => updateSlide({ tag: e.target.value })} />}
            </Field>
            <Field label="Main heading">
              {(id) => <Input id={id} value={activeSlide.heading} onChange={(e) => updateSlide({ heading: e.target.value })} />}
            </Field>
            <Field label="Highlighted heading suffix">
              {(id) => <Input id={id} value={activeSlide.highlightText} onChange={(e) => updateSlide({ highlightText: e.target.value })} />}
            </Field>
            <div className="sm:col-span-2">
              <Field label="Slide description">
                {(id) => <Textarea id={id} rows={2} value={activeSlide.description} onChange={(e) => updateSlide({ description: e.target.value })} />}
              </Field>
            </div>
            <Field label="Primary CTA label">
              {(id) => <Input id={id} value={activeSlide.primaryCta} onChange={(e) => updateSlide({ primaryCta: e.target.value })} />}
            </Field>
            <Field label="Primary CTA link">
              {(id) => <Input id={id} value={activeSlide.primaryLink} onChange={(e) => updateSlide({ primaryLink: e.target.value })} />}
            </Field>
            <Field label="Secondary CTA label">
              {(id) => <Input id={id} value={activeSlide.secondaryCta} onChange={(e) => updateSlide({ secondaryCta: e.target.value })} />}
            </Field>
            <Field label="Secondary CTA link">
              {(id) => <Input id={id} value={activeSlide.secondaryLink} onChange={(e) => updateSlide({ secondaryLink: e.target.value })} />}
            </Field>
            <div className="sm:col-span-2">
              <Field label="Background image URL">
                {(id) => <Input id={id} value={activeSlide.image} onChange={(e) => updateSlide({ image: e.target.value })} />}
              </Field>
            </div>
          </div>
        ) : null}

        <div className="mt-6 border-t border-line pt-5">
          <h3 className="mb-3 text-sm font-bold text-primary">Hero Quick Facts (4 tiles)</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {main.heroQuickStats.map((qs, idx) => (
              <div key={idx} className="space-y-2 rounded-xl border border-line bg-soft/50 p-3">
                <Input
                  aria-label="Stat value"
                  value={qs.value}
                  onChange={(e) =>
                    setMain({
                      ...main,
                      heroQuickStats: main.heroQuickStats.map((x, i) => (i === idx ? { ...x, value: e.target.value } : x)),
                    })
                  }
                  className="font-bold"
                />
                <Input
                  aria-label="Stat label"
                  value={qs.label}
                  onChange={(e) =>
                    setMain({
                      ...main,
                      heroQuickStats: main.heroQuickStats.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)),
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card title="Key Statistics Strip" description="Six KPI cards displayed below the homepage hero.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {main.stats.map((st, idx) => (
            <div key={idx} className="space-y-2 rounded-xl border border-line p-4">
              <div className="grid grid-cols-2 gap-2">
                <Input
                  aria-label="Number"
                  value={st.number}
                  onChange={(e) =>
                    setMain({ ...main, stats: main.stats.map((x, i) => (i === idx ? { ...x, number: e.target.value } : x)) })
                  }
                  className="font-bold"
                />
                <Select
                  aria-label="Icon"
                  value={st.iconName}
                  onChange={(e) =>
                    setMain({ ...main, stats: main.stats.map((x, i) => (i === idx ? { ...x, iconName: e.target.value } : x)) })
                  }
                  options={["Award", "Building2", "GraduationCap", "Users", "Briefcase", "TreePine"].map((ic) => ({ value: ic, label: ic }))}
                />
              </div>
              <Input
                aria-label="Label"
                value={st.label}
                onChange={(e) =>
                  setMain({ ...main, stats: main.stats.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)) })
                }
              />
              <Textarea
                aria-label="Description"
                rows={2}
                value={st.description}
                onChange={(e) =>
                  setMain({ ...main, stats: main.stats.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)) })
                }
              />
            </div>
          ))}
        </div>
      </Card>

      <Card title="About NGI Section & Placements Metrics" description="Edit the main About NGI block and placement highlight figures.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="About badge">
            {(id) => (
              <Input
                id={id}
                value={main.aboutSection.badge}
                onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, badge: e.target.value } })}
              />
            )}
          </Field>
          <Field label="About image URL">
            {(id) => (
              <Input
                id={id}
                value={main.aboutSection.image}
                onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, image: e.target.value } })}
              />
            )}
          </Field>
          <Field label="About heading">
            {(id) => (
              <Input
                id={id}
                value={main.aboutSection.heading}
                onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, heading: e.target.value } })}
              />
            )}
          </Field>
          <Field label="About highlighted heading">
            {(id) => (
              <Input
                id={id}
                value={main.aboutSection.highlightHeading}
                onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, highlightHeading: e.target.value } })}
              />
            )}
          </Field>
          <div className="sm:col-span-2">
            <Field label="About paragraphs" hint="Separate paragraphs with a blank line.">
              {(id) => (
                <Textarea
                  id={id}
                  rows={5}
                  value={main.aboutSection.paragraphs.join("\n\n")}
                  onChange={(e) =>
                    setMain({
                      ...main,
                      aboutSection: { ...main.aboutSection, paragraphs: e.target.value.split(/\n\s*\n/) },
                    })
                  }
                />
              )}
            </Field>
          </div>
          <Field label="Campus card headline">
            {(id) => (
              <Input
                id={id}
                value={main.aboutSection.campusHeadline}
                onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, campusHeadline: e.target.value } })}
              />
            )}
          </Field>
          <Field label="Legacy badge number & label">
            {() => (
              <div className="grid grid-cols-2 gap-2">
                <Input
                  value={main.aboutSection.legacyNumber}
                  onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, legacyNumber: e.target.value } })}
                />
                <Input
                  value={main.aboutSection.legacyLabel}
                  onChange={(e) => setMain({ ...main, aboutSection: { ...main.aboutSection, legacyLabel: e.target.value } })}
                />
              </div>
            )}
          </Field>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <h3 className="mb-3 text-sm font-bold text-primary">Placements Section &amp; Metrics</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Highest package">
              {(id) => (
                <Input
                  id={id}
                  value={main.placementsSection.highestPackage}
                  onChange={(e) =>
                    setMain({ ...main, placementsSection: { ...main.placementsSection, highestPackage: e.target.value } })
                  }
                />
              )}
            </Field>
            <Field label="Recruiting partners">
              {(id) => (
                <Input
                  id={id}
                  value={main.placementsSection.recruitingPartners}
                  onChange={(e) =>
                    setMain({ ...main, placementsSection: { ...main.placementsSection, recruitingPartners: e.target.value } })
                  }
                />
              )}
            </Field>
            <Field label="Placement rate">
              {(id) => (
                <Input
                  id={id}
                  value={main.placementsSection.placementRate}
                  onChange={(e) =>
                    setMain({ ...main, placementsSection: { ...main.placementsSection, placementRate: e.target.value } })
                  }
                />
              )}
            </Field>
            <Field label="Industry MoUs">
              {(id) => (
                <Input
                  id={id}
                  value={main.placementsSection.industryMous}
                  onChange={(e) =>
                    setMain({ ...main, placementsSection: { ...main.placementsSection, industryMous: e.target.value } })
                  }
                />
              )}
            </Field>
          </div>
        </div>
      </Card>

      <Card title="Section Headings & Call-to-Action Band" description="Edit headings across homepage sections and the bottom CTA banner.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Colleges section heading">
            {(id) => (
              <Input
                id={id}
                value={`${main.collegesSection.heading} ${main.collegesSection.highlightHeading}`.trim()}
                onChange={(e) =>
                  setMain({ ...main, collegesSection: { ...main.collegesSection, heading: e.target.value, highlightHeading: "" } })
                }
              />
            )}
          </Field>
          <Field label="Pillars section heading">
            {(id) => (
              <Input
                id={id}
                value={`${main.pillarsSection.heading} ${main.pillarsSection.highlightHeading}`.trim()}
                onChange={(e) =>
                  setMain({ ...main, pillarsSection: { ...main.pillarsSection, heading: e.target.value, highlightHeading: "" } })
                }
              />
            )}
          </Field>
          <Field label="Scholarships section heading">
            {(id) => (
              <Input
                id={id}
                value={main.scholarshipsSection.heading}
                onChange={(e) =>
                  setMain({ ...main, scholarshipsSection: { ...main.scholarshipsSection, heading: e.target.value } })
                }
              />
            )}
          </Field>
          <Field label="Testimonials section heading">
            {(id) => (
              <Input
                id={id}
                value={main.testimonialsSection.heading}
                onChange={(e) =>
                  setMain({ ...main, testimonialsSection: { ...main.testimonialsSection, heading: e.target.value } })
                }
              />
            )}
          </Field>
          <Field label="CTA Band title">
            {(id) => (
              <Input id={id} value={main.ctaBand.title} onChange={(e) => setMain({ ...main, ctaBand: { ...main.ctaBand, title: e.target.value } })} />
            )}
          </Field>
          <Field label="CTA Band description">
            {(id) => (
              <Input
                id={id}
                value={main.ctaBand.description}
                onChange={(e) => setMain({ ...main, ctaBand: { ...main.ctaBand, description: e.target.value } })}
              />
            )}
          </Field>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={handleSave} loading={busy === "save"}>
            Save &amp; publish main website
          </Button>
          {cms.main ? (
            <Button variant="secondary" onClick={handleReset} loading={busy === "reset"}>
              <RotateCcw className="h-4 w-4" /> Restore official content
            </Button>
          ) : null}
        </div>
      </Card>
    </div>
  );
}

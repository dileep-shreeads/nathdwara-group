"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { NGI_INSTITUTIONS } from "@/data/ngiData";
import { telHref } from "@/data/siteConfig";
import { effectiveFooterCms } from "@/lib/demo/cms";
import { useDemoState } from "@/lib/demo/store";

export default function Footer() {
  const state = useDemoState();
  const footer = effectiveFooterCms(state?.siteCms);

  return (
    <footer className="bg-primary-dark text-white/75">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 py-4 text-xs sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            <span className="font-semibold text-accent">Affiliations &amp; recognitions:</span> {footer.affiliationsText}
          </p>
          <p className="flex items-center gap-1.5 font-medium text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            Anti-Ragging Helpline {footer.antiRaggingHelpline}
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="rounded-lg bg-white p-1.5">
              <img src="/ngi-logo.png" alt="" className="h-11 w-auto object-contain" />
            </span>
            <span className="font-display text-lg font-bold leading-tight text-white">
              {footer.brandTitle}
              <span className="block text-sm font-medium text-white/60">{footer.brandSubtitle}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{footer.brandDescription}</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={footer.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {footer.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <a href={telHref(footer.admissionPhone)} className="font-semibold text-white hover:text-accent">
                  {footer.admissionPhone}
                </a>
                <span className="text-white/40"> · </span>
                <a href={telHref(footer.officePhone)} className="font-semibold text-white hover:text-accent">
                  {footer.officePhone}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={`mailto:${footer.email}`} className="break-all hover:text-white">
                {footer.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href={`https://wa.me/${footer.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp the admission desk
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Colleges</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NGI_INSTITUTIONS.map((institution) => (
              <li key={institution.id}>
                <Link href={`/${institution.id}`} className="hover:text-accent">
                  {institution.shortName}
                  <span className="block text-xs text-white/45">{institution.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {footer.columns.map((column) => (
          <div key={column.title} className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={`${column.title}-${link.href}-${link.label}`}>
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                      {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-accent">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{footer.copyrightText}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {footer.bottomLinks.map((link) => (
              <Link key={`${link.href}-${link.label}`} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

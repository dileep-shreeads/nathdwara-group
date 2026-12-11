import type { Metadata } from "next";
import GalleryBrowser from "@/components/GalleryBrowser";
import PageHero from "@/components/PageHero";
import { CtaBand, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery & Videos | Nathdwara Group of Institutions",
  description: "Photos and videos of campus life, events, sports and academics across the colleges of the Nathdwara Group of Institutions.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus life"
        title="Gallery & videos"
        description="Annual fest, sports week, classrooms, campus photos and event videos — moments from across the NGI colleges at Upali Odan, Nathdwara."
        image="/gallery/nibm-fest-07.jpg"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Campus", href: "/campus-life" }, { label: "Gallery & Videos" }]}
      />
      <Section>
        <GalleryBrowser />
      </Section>
      <CtaBand title="See the campus in person." description="Visit Upali Odan, Nathdwara — talk to the admission desk to plan your campus tour." />
    </>
  );
}

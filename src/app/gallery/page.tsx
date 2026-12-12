import GalleryShowcase from "@/components/GalleryShowcase";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Water Zone — Visual Showcase",
  description:
    "Explore Water Zone's curated visual gallery of residential, commercial, and architectural RO water purification installations.",
};

export default function GalleryPage() {
  return (
    <div className="wz-page-col-gallery">
      <GalleryShowcase />
    </div>
  );
}

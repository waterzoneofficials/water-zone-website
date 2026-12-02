import BlogsClient from "@/components/BlogsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs | Water Zone — Hydration & Purity Journal",
  description:
    "Evidence-based insights on drinking water science, home wellness, environmental toxicology, and smart kitchen architecture.",
};

export default function BlogsPage() {
  return (
    <div className="flex flex-col w-full">
      <BlogsClient />
    </div>
  );
}

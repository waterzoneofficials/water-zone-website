"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, { type DataTableColumn } from "@/components/DataTable";
import { DEALER_IMAGES_DATA, type DealerImageItem } from "../dealerData";
import { deleteStoredImage, getStoredImages } from "./imageStorage";

const CATEGORY_BADGE_MAP: Record<DealerImageItem["category"], string> = {
  Installations: "bg-blue-50 text-blue-700",
  Products: "bg-emerald-50 text-emerald-700",
  Spares: "bg-amber-50 text-amber-700",
  Certificates: "bg-purple-50 text-purple-700",
};

export default function DealerImagesPage() {
  const [images, setImages] = useState<DealerImageItem[]>(DEALER_IMAGES_DATA);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedImage, setSelectedImage] = useState<DealerImageItem | null>(
    null
  );

  useEffect(() => {
    setImages(getStoredImages());
  }, []);

  function handleDelete(img: DealerImageItem) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove media asset "${img.title}"?`)
    ) {
      return;
    }
    const updated = deleteStoredImage(img.id);
    setImages(updated);
    if (selectedImage?.id === img.id) {
      setSelectedImage(null);
    }
  }

  const totalCount = images.length;
  const installationCount = images.filter(
    (i) => i.category === "Installations"
  ).length;
  const productSpareCount = images.filter(
    (i) => i.category === "Products" || i.category === "Spares"
  ).length;
  const certCount = images.filter((i) => i.category === "Certificates").length;

  const filteredImages = images.filter((img) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      img.title.toLowerCase().includes(q) ||
      img.location.toLowerCase().includes(q) ||
      img.category.toLowerCase().includes(q) ||
      img.id.toLowerCase().includes(q);
    const matchesCategory =
      activeCategory === "All" || img.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const columns: DataTableColumn<DealerImageItem>[] = [
    {
      key: "sno",
      header: "S.No",
      align: "center",
      className: "text-slate-500 font-medium w-16",
      headerClassName: "w-16",
      render: (_row, index) => index + 1,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      className: "w-28",
      headerClassName: "w-28",
      render: (img) => (
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            title="Preview Image"
            aria-label={`Preview ${img.title}`}
            onClick={() => setSelectedImage(img)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-sky-50/90 border border-sky-200/80 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/images/new?id=${encodeURIComponent(img.id)}`}
            title="Edit Asset"
            aria-label={`Edit ${img.title}`}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-blue-50/90 border border-blue-200/80 text-primary-blue hover:bg-primary-blue hover:text-white hover:border-primary-blue shadow-2xs transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              edit
            </span>
          </Link>

          <button
            type="button"
            title="Delete Asset"
            aria-label={`Delete ${img.title}`}
            onClick={() => handleDelete(img)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-rose-50/90 border border-rose-200/80 text-rose-500 hover:bg-rose-500 hover:text-white hover:border-rose-500 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              delete
            </span>
          </button>
        </div>
      ),
    },
    {
      key: "asset",
      header: "Asset Title",
      render: (img) => (
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => setSelectedImage(img)}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/70 p-1 flex items-center justify-center shrink-0 overflow-hidden cursor-pointer hover:border-primary-blue/50 transition-colors"
          >
            <img
              src={img.imageUrl}
              alt={img.title}
              onError={(e) => {
                e.currentTarget.src = "/water-zone.png";
              }}
              className="max-w-full max-h-full object-contain"
            />
          </button>
          <div className="min-w-0">
            <span className="font-semibold text-slate-900 block">
              {img.title}
            </span>
            <span className="text-xs text-slate-400">{img.id}</span>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      align: "center",
      render: (img) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${
            CATEGORY_BADGE_MAP[img.category] || "bg-slate-100 text-slate-700"
          }`}
        >
          {img.category}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      className: "text-slate-600",
      render: (img) => img.location,
    },
    {
      key: "date",
      header: "Upload Date",
      className: "text-slate-600",
      render: (img) => img.date,
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Media Assets",
      value: totalCount,
      icon: "photo_library",
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Installations",
      value: installationCount,
      icon: "engineering",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Products & Spares",
      value: productSpareCount,
      icon: "inventory_2",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "Certificates",
      value: certCount,
      icon: "verified",
      iconWrap: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Upload Image Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Product &amp; Installation Media
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-primary-blue">
              Verified Assets
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">
            Field engineer installation records, purifier showroom shots, spare
            components, and authorized certificates.
          </p>
        </div>

        <Link
          href="/dealer/images/new"
          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            cloud_upload
          </span>
          <span>Upload Image</span>
        </Link>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {SUMMARY_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-5 flex flex-col justify-between gap-4"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconWrap}`}
            >
              <span className="material-symbols-outlined text-[21px]">
                {card.icon}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter Pills & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
          {["All", "Installations", "Products", "Spares", "Certificates"].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-primary-blue text-white shadow-xs"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search asset title, location..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* Global Reusable DataTable */}
      <DataTable
        data={filteredImages}
        columns={columns}
        keyExtractor={(img) => img.id}
        pageSize={10}
        emptyTitle="No matching media assets"
        emptyDescription="Upload a new image or adjust your category filter."
      />

      {/* Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedImage.title}
                </h3>
                <span className="text-xs text-slate-500">
                  {selectedImage.location} • {selectedImage.date}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="h-72 w-full flex items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-100">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                onError={(e) => {
                  e.currentTarget.src = "/water-zone.png";
                }}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  CATEGORY_BADGE_MAP[selectedImage.category] ||
                  "bg-slate-100 text-slate-700"
                }`}
              >
                {selectedImage.category}
              </span>
              <div className="flex items-center gap-2">
                <Link
                  href={`/dealer/images/new?id=${encodeURIComponent(
                    selectedImage.id
                  )}`}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">
                    edit
                  </span>
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

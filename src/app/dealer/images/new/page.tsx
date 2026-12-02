"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { DealerImageItem } from "../../dealerData";
import {
  generateNextImageId,
  getStoredImages,
  upsertStoredImage,
} from "../imageStorage";

const CATEGORY_OPTIONS: DealerImageItem["category"][] = [
  "Installations",
  "Products",
  "Spares",
  "Certificates",
];

function UploadImageFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<DealerImageItem["category"]>("Installations");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("/water-purifier-plant.jpg");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const all = getStoredImages();
    if (editingId) {
      const found = all.find((item) => item.id === editingId);
      if (found) {
        setTitle(found.title);
        setCategory(found.category);
        setLocation(found.location);
        setDate(found.date);
        setImageUrl(found.imageUrl);
      }
    } else {
      const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setDate(today);
    }
  }, [editingId]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !location.trim()) {
      setError("Please fill in Asset Title and Location.");
      return;
    }

    const existing = getStoredImages();
    const record: DealerImageItem = {
      id: editingId || generateNextImageId(existing),
      title: title.trim(),
      category,
      location: location.trim(),
      date: date.trim() || "Today",
      imageUrl: imageUrl.trim() || "/water-purifier-plant.jpg",
    };

    upsertStoredImage(record);
    router.push("/dealer/images");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <Link
          href="/dealer/images"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:underline mb-2"
        >
          <span className="material-symbols-outlined text-base">
            arrow_back
          </span>
          <span>Back to Media Assets List</span>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {editingId ? "Edit Media Asset" : "Upload New Image"}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {editingId
            ? `Updating media asset record ${editingId}.`
            : "Add a field installation photo, purifier catalog image, spare component, or certificate."}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_16px_rgba(15,23,42,0.03)] p-6 sm:p-8 space-y-6"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Asset Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Commercial 500 LPH RO Installation — Saravanampatti"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as DealerImageItem["category"])
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Location <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Tatabad, Coimbatore"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Upload Image File
            </label>
            <label className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:border-primary-blue text-sm text-slate-600 cursor-pointer transition-colors">
              <span className="flex items-center gap-2 truncate">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  cloud_upload
                </span>
                <span className="truncate">
                  {fileName || "Choose JPG, PNG, or WebP..."}
                </span>
              </span>
              <span className="text-xs font-semibold text-primary-blue shrink-0">
                Browse
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Upload Date
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          {/* Image URL Fallback + Live Preview */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-2">
            <div className="sm:col-span-8">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Image URL (Auto-filled on Upload or Custom Path)
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/water-purifier-plant.jpg"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div className="sm:col-span-4 flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 border border-slate-200/80 h-28">
              <img
                src={imageUrl || "/water-zone.png"}
                alt="Preview"
                onError={(e) => {
                  e.currentTarget.src = "/water-zone.png";
                }}
                className="max-h-20 max-w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/dealer/images"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              cloud_upload
            </span>
            <span>{editingId ? "Update Image" : "Save Image"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function UploadImagePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-8 text-sm text-slate-500">
          Loading upload form...
        </div>
      }
    >
      <UploadImageFormContent />
    </Suspense>
  );
}

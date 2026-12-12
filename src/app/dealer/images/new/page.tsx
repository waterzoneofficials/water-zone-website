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
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/dealer/images" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Media Assets List</span>
          </Link>
          <h1 className="df-header-title">
            {editingId ? "Edit Media Asset" : "Upload New Image"}
          </h1>
          <p className="df-header-subtitle">
            {editingId
              ? `Updating media asset record ${editingId}.`
              : "Add a field installation photo, purifier catalog image, spare component, or certificate."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="df-form-card">
        {error && (
          <div className="df-form-error">
            <span className="material-symbols-outlined df-ic-16">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="df-form-grid">
          <div className="df-form-full">
            <label className="df-field-label">
              Asset Title <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Commercial 500 LPH RO Installation — Saravanampatti"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Category</label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as DealerImageItem["category"])
              }
              className="df-select"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="df-field-label">
              Location <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Tatabad, Coimbatore"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Upload Image File</label>
            <label className="df-file-drop">
              <span className="df-file-drop-left">
                <span className="material-symbols-outlined df-ic-18 df-ic-primary">
                  cloud_upload
                </span>
                <span className="df-file-drop-name">
                  {fileName || "Choose JPG, PNG, or WebP..."}
                </span>
              </span>
              <span className="df-file-browse">Browse</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="df-hidden-input"
              />
            </label>
          </div>

          <div>
            <label className="df-field-label">Upload Date</label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="df-input"
            />
          </div>

          <div className="df-form-full df-image-preview-row">
            <div className="df-image-preview-left">
              <label className="df-field-label">
                Image URL (Auto-filled on Upload or Custom Path)
              </label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/water-purifier-plant.jpg"
                className="df-input"
              />
            </div>

            <div className="df-image-preview-box">
              <img
                src={imageUrl || "/water-zone.png"}
                alt="Preview"
                onError={(e) => {
                  e.currentTarget.src = "/water-zone.png";
                }}
                className="df-image-preview-img"
              />
            </div>
          </div>
        </div>

        <div className="df-form-actions">
          <Link href="/dealer/images" className="df-btn-outline df-btn-md">
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-18">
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
        <div className="df-loading-box">Loading upload form...</div>
      }
    >
      <UploadImageFormContent />
    </Suspense>
  );
}

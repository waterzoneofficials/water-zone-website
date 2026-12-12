"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { FranchiseImageItem } from "../../franchiseData";
import {
  franchiseImagesStore,
  generateNextPrefixedId,
} from "../../franchiseStorage";

const CATEGORY_OPTIONS: FranchiseImageItem["category"][] = [
  "Installations",
  "Products",
  "Spares",
  "Certificates",
];

function FranchiseUploadImageFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<FranchiseImageItem["category"]>("Installations");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("/water-purifier-plant.jpg");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const all = franchiseImagesStore.getAll();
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

    const existing = franchiseImagesStore.getAll();
    const record: FranchiseImageItem = {
      id: editingId || generateNextPrefixedId(existing, "FIMG-", 4, 2),
      title: title.trim(),
      category,
      location: location.trim(),
      date: date.trim() || "Today",
      imageUrl: imageUrl.trim() || "/water-purifier-plant.jpg",
    };

    franchiseImagesStore.upsert(record);
    router.push("/franchise/images");
  }

  return (
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/franchise/images" className="df-back-link">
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
              placeholder="e.g., Aura Pro Kitchen Installation — RS Puram"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Category</label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as FranchiseImageItem["category"])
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
              placeholder="e.g., RS Puram, Coimbatore"
              className="df-input"
            />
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

          <div>
            <label className="df-field-label">Select Image File</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="df-file-native"
            />
            {fileName && (
              <span className="df-file-selected">Selected: {fileName}</span>
            )}
          </div>
        </div>

        <div className="df-form-actions">
          <Link href="/franchise/images" className="df-btn-outline df-btn-md">
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-16">save</span>
            <span>{editingId ? "Update Image" : "Save Image"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function NewFranchiseImagePage() {
  return (
    <Suspense
      fallback={<div className="df-loading-box">Loading upload form...</div>}
    >
      <FranchiseUploadImageFormContent />
    </Suspense>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, { type DataTableColumn } from "@/components/DataTable";
import { DEALER_IMAGES_DATA, type DealerImageItem } from "../dealerData";
import { deleteStoredImage, getStoredImages } from "./imageStorage";

const CATEGORY_BADGE_MAP: Record<DealerImageItem["category"], string> = {
  Installations: "df-pill-blue",
  Products: "df-pill-emerald",
  Spares: "df-pill-amber",
  Certificates: "df-pill-purple",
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
      className: "df-col-sno",
      headerClassName: "df-col-sno",
      render: (_row, index) => index + 1,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      className: "df-col-actions",
      headerClassName: "df-col-actions",
      render: (img) => (
        <div className="df-table-actions">
          <button
            type="button"
            title="Preview Image"
            aria-label={`Preview ${img.title}`}
            onClick={() => setSelectedImage(img)}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/images/new?id=${encodeURIComponent(img.id)}`}
            title="Edit Asset"
            aria-label={`Edit ${img.title}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Asset"
            aria-label={`Delete ${img.title}`}
            onClick={() => handleDelete(img)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
          </button>
        </div>
      ),
    },
    {
      key: "asset",
      header: "Asset Title",
      render: (img) => (
        <div className="df-media-row">
          <button
            type="button"
            onClick={() => setSelectedImage(img)}
            className="df-media-thumb-btn"
          >
            <img
              src={img.imageUrl}
              alt={img.title}
              onError={(e) => {
                e.currentTarget.src = "/water-zone.png";
              }}
              className="df-media-thumb-img"
            />
          </button>
          <div className="df-media-meta">
            <span className="df-media-title">{img.title}</span>
            <span className="df-media-id">{img.id}</span>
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
          className={`df-pill ${
            CATEGORY_BADGE_MAP[img.category] || "df-pill-slate"
          }`}
        >
          {img.category}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      className: "df-cell-muted",
      render: (img) => img.location,
    },
    {
      key: "date",
      header: "Upload Date",
      className: "df-cell-muted",
      render: (img) => img.date,
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Media Assets",
      value: totalCount,
      icon: "photo_library",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Installations",
      value: installationCount,
      icon: "engineering",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Products & Spares",
      value: productSpareCount,
      icon: "inventory_2",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Certificates",
      value: certCount,
      icon: "verified",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <div className="df-header-title-row">
            <h1 className="df-header-title">Product &amp; Installation Media</h1>
            <span className="df-header-badge">Verified Assets</span>
          </div>
          <p className="df-header-subtitle">
            Field engineer installation records, purifier showroom shots, spare
            components, and authorized certificates.
          </p>
        </div>

        <Link
          href="/dealer/images/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">
            cloud_upload
          </span>
          <span>Upload Image</span>
        </Link>
      </div>

      <div className="df-stats-grid">
        {SUMMARY_CARDS.map((card) => (
          <div key={card.label} className="df-stat-card">
            <div className={`df-stat-icon ${card.iconWrap}`}>
              <span className="material-symbols-outlined df-ic-21">
                {card.icon}
              </span>
            </div>

            <div>
              <p className="df-stat-label">{card.label}</p>
              <p className="df-stat-value">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="df-toolbar">
        <div className="df-filter-tabs">
          {["All", "Installations", "Products", "Spares", "Certificates"].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`df-filter-tab ${
                  activeCategory === cat ? "df-filter-tab-active" : ""
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search asset title, location..."
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredImages}
        columns={columns}
        keyExtractor={(img) => img.id}
        pageSize={10}
        emptyTitle="No matching media assets"
        emptyDescription="Upload a new image or adjust your category filter."
      />

      {selectedImage && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="df-modal-preview-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="df-preview-stage">
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="df-preview-close"
              >
                <span className="material-symbols-outlined df-ic-20">close</span>
              </button>
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                onError={(e) => {
                  e.currentTarget.src = "/water-zone.png";
                }}
                className="df-preview-img"
              />
            </div>

            <div className="df-preview-footer">
              <div>
                <div className="df-preview-badge-wrap">
                  <span
                    className={`df-pill-sm ${
                      CATEGORY_BADGE_MAP[selectedImage.category] ||
                      "df-pill-slate"
                    }`}
                  >
                    {selectedImage.category}
                  </span>
                </div>
                <h3 className="df-preview-title">{selectedImage.title}</h3>
                <p className="df-preview-meta">
                  {selectedImage.location} • {selectedImage.date}
                </p>
              </div>

              <div className="df-preview-actions">
                <Link
                  href={`/dealer/images/new?id=${encodeURIComponent(
                    selectedImage.id
                  )}`}
                  className="df-btn-outline df-btn-sm"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    edit
                  </span>
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="df-btn-primary df-btn-sm"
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

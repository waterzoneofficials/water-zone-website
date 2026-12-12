"use client";

import React, { useState } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  className?: string;
  headerClassName?: string;
  render: (row: T, index: number) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  keyExtractor: (row: T, index: number) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: string;
  onRowClick?: (row: T) => void;
  minWidthClassName?: string;
  pageSize?: number;
  className?: string;
}

const AVATAR_PALETTES = [
  "wz-dt-av-blue",
  "wz-dt-av-emerald",
  "wz-dt-av-purple",
  "wz-dt-av-amber",
  "wz-dt-av-cyan",
  "wz-dt-av-rose",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function DataTableAvatar({
  name,
  index = 0,
  subtitle,
}: {
  name: string;
  index?: number;
  subtitle?: string;
}) {
  const palette = AVATAR_PALETTES[index % AVATAR_PALETTES.length];
  return (
    <div className="wz-dt-av-row">
      <div className={`wz-dt-av-circle ${palette}`}>{getInitials(name)}</div>
      <div className="wz-dt-av-meta">
        <span className="wz-dt-av-name">{name}</span>
        {subtitle ? <span className="wz-dt-av-sub">{subtitle}</span> : null}
      </div>
    </div>
  );
}

const ALIGN_CLASSES: Record<"left" | "center" | "right", string> = {
  left: "wz-dt-align-left",
  center: "wz-dt-align-center",
  right: "wz-dt-align-right",
};

export default function DataTable<T>({
  data,
  columns,
  keyExtractor,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filter criteria.",
  emptyIcon = "inbox",
  onRowClick,
  minWidthClassName = "min-w-[820px]",
  pageSize,
  className = "",
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = data.length;
  const effectivePageSize = pageSize && pageSize > 0 ? pageSize : totalItems || 1;
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = pageSize ? (safePage - 1) * pageSize : 0;
  const visibleData = pageSize
    ? data.slice(startIndex, startIndex + pageSize)
    : data;

  return (
    <div className={`wz-dt-card ${className}`}>
      <div className="wz-dt-scroll">
        <table className={`wz-dt-table ${minWidthClassName}`}>
          <thead>
            <tr className="wz-dt-thead-row">
              {columns.map((col) => {
                const alignClass = ALIGN_CLASSES[col.align || "left"];
                return (
                  <th
                    key={col.key}
                    className={`wz-dt-th ${alignClass} ${
                      col.headerClassName || ""
                    }`}
                  >
                    {col.header}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="wz-dt-tbody">
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="wz-dt-empty-td">
                  <div className="wz-dt-empty-box">
                    <div className="wz-dt-empty-icon">
                      <span className="material-symbols-outlined wz-ic-24">
                        {emptyIcon}
                      </span>
                    </div>
                    <p className="wz-dt-empty-title">{emptyTitle}</p>
                    <p className="wz-dt-empty-desc">{emptyDescription}</p>
                  </div>
                </td>
              </tr>
            ) : (
              visibleData.map((row, idx) => {
                const absoluteIndex = startIndex + idx;
                return (
                  <tr
                    key={keyExtractor(row, absoluteIndex)}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={`wz-dt-tr ${onRowClick ? "wz-dt-tr-click" : ""}`}
                  >
                    {columns.map((col) => {
                      const alignClass = ALIGN_CLASSES[col.align || "left"];
                      return (
                        <td
                          key={col.key}
                          className={`wz-dt-td ${alignClass} ${
                            col.className || ""
                          }`}
                        >
                          {col.render(row, absoluteIndex)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pageSize && totalItems > pageSize && (
        <div className="wz-dt-pager">
          <span>
            Showing <strong>{startIndex + 1}</strong> to{" "}
            <strong>{Math.min(startIndex + pageSize, totalItems)}</strong> of{" "}
            <strong>{totalItems}</strong> entries
          </span>

          <div className="wz-dt-pager-btns">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="wz-dt-pager-btn"
            >
              Previous
            </button>
            <span className="wz-dt-pager-page">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="wz-dt-pager-btn"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

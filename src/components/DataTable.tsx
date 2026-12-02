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
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-amber-100 text-amber-700",
  "bg-cyan-100 text-cyan-700",
  "bg-rose-100 text-rose-700",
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
    <div className="flex items-center gap-3.5">
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${palette}`}
      >
        {getInitials(name)}
      </div>
      <div className="min-w-0">
        <span className="font-semibold text-slate-900 block truncate">
          {name}
        </span>
        {subtitle ? (
          <span className="text-xs text-slate-400 block truncate">{subtitle}</span>
        ) : null}
      </div>
    </div>
  );
}

const ALIGN_CLASSES: Record<"left" | "center" | "right", string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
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
    <div
      className={`bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_16px_rgba(15,23,42,0.03)] overflow-hidden ${className}`}
    >
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse ${minWidthClassName}`}>
          <thead>
            <tr className="bg-white border-b border-slate-100">
              {columns.map((col) => {
                const alignClass = ALIGN_CLASSES[col.align || "left"];
                return (
                  <th
                    key={col.key}
                    className={`py-3.5 px-3.5 sm:py-4 sm:px-5 text-[12.5px] sm:text-[13px] font-semibold text-slate-700 whitespace-nowrap ${alignClass} ${col.headerClassName || ""
                      }`}
                  >
                    {col.header}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100/90 text-sm text-slate-700">
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-14 px-6 text-center">
                  <div className="flex flex-col items-center justify-center max-w-xs mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/70 text-slate-400 flex items-center justify-center mb-3">
                      <span className="material-symbols-outlined text-2xl">
                        {emptyIcon}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                      {emptyTitle}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {emptyDescription}
                    </p>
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
                    className={`transition-colors hover:bg-slate-50/70 ${onRowClick ? "cursor-pointer" : ""
                      }`}
                  >
                    {columns.map((col) => {
                      const alignClass = ALIGN_CLASSES[col.align || "left"];
                      return (
                        <td
                          key={col.key}
                          className={`py-3.5 px-3.5 sm:py-4 sm:px-5 whitespace-nowrap ${alignClass} ${col.className || ""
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
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="font-semibold text-slate-800">
              {startIndex + 1}
            </strong>{" "}
            to{" "}
            <strong className="font-semibold text-slate-800">
              {Math.min(startIndex + pageSize, totalItems)}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-800">
              {totalItems}
            </strong>{" "}
            entries
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Previous
            </button>
            <span className="px-2.5 font-semibold text-slate-700">
              Page {safePage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

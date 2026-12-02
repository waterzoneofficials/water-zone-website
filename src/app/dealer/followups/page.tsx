"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import { FOLLOWUP_ITEMS, type FollowupRecord } from "../dealerData";
import {
  deleteStoredFollowup,
  getStoredFollowups,
  upsertStoredFollowup,
} from "./followupStorage";

const PRIORITY_BADGE_MAP: Record<FollowupRecord["priority"], string> = {
  High: "bg-rose-50 text-rose-700",
  Medium: "bg-amber-50 text-amber-700",
  Routine: "bg-blue-50 text-blue-700",
};

const STATUS_BADGE_MAP: Record<FollowupRecord["status"], string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Scheduled: "bg-sky-50 text-sky-700",
  "Pending Call": "bg-amber-50 text-amber-700",
};

export default function DealerFollowupsPage() {
  const [followups, setFollowups] = useState<FollowupRecord[]>(FOLLOWUP_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedFollowup, setSelectedFollowup] =
    useState<FollowupRecord | null>(null);

  useEffect(() => {
    setFollowups(getStoredFollowups());
  }, []);

  function handleDelete(item: FollowupRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove follow-up for "${item.customer}"?`)
    ) {
      return;
    }
    const updated = deleteStoredFollowup(item.id);
    setFollowups(updated);
    if (selectedFollowup?.id === item.id) {
      setSelectedFollowup(null);
    }
  }

  function handleMarkCompleted(item: FollowupRecord) {
    const updatedItem: FollowupRecord = { ...item, status: "Completed" };
    const updatedList = upsertStoredFollowup(updatedItem);
    setFollowups(updatedList);
    setSelectedFollowup(updatedItem);
  }

  const totalCount = followups.length;
  const openCount = followups.filter((f) => f.status !== "Completed").length;
  const highPriorityCount = followups.filter(
    (f) => f.priority === "High"
  ).length;
  const completedCount = followups.filter(
    (f) => f.status === "Completed"
  ).length;

  const filteredFollowups = followups.filter((f) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      f.customer.toLowerCase().includes(q) ||
      f.type.toLowerCase().includes(q) ||
      f.area.toLowerCase().includes(q) ||
      (f.phone || "").toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns: DataTableColumn<FollowupRecord>[] = [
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
      render: (item) => (
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            title="View Follow-up"
            aria-label={`View follow-up for ${item.customer}`}
            onClick={() => setSelectedFollowup(item)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-sky-50/90 border border-sky-200/80 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/followups/new?id=${encodeURIComponent(item.id)}`}
            title="Edit Follow-up"
            aria-label={`Edit follow-up for ${item.customer}`}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-blue-50/90 border border-blue-200/80 text-primary-blue hover:bg-primary-blue hover:text-white hover:border-primary-blue shadow-2xs transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              edit
            </span>
          </Link>

          <button
            type="button"
            title="Delete Follow-up"
            aria-label={`Delete follow-up for ${item.customer}`}
            onClick={() => handleDelete(item)}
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
      key: "customer",
      header: "Customer Name",
      render: (item, index) => (
        <DataTableAvatar name={item.customer} index={index} />
      ),
    },
    {
      key: "type",
      header: "Follow-up Task",
      className: "text-slate-700 font-medium",
      render: (item) => item.type,
    },
    {
      key: "date",
      header: "Due Date",
      className: "text-slate-600",
      render: (item) => item.date,
    },
    {
      key: "area",
      header: "Location",
      className: "text-slate-600",
      render: (item) => item.area,
    },
    {
      key: "priority",
      header: "Priority",
      align: "center",
      render: (item) => (
        <span
          className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold ${
            PRIORITY_BADGE_MAP[item.priority] || "bg-slate-100 text-slate-700"
          }`}
        >
          {item.priority}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (item) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${
            STATUS_BADGE_MAP[item.status] || "bg-slate-100 text-slate-700"
          }`}
        >
          {item.status}
        </span>
      ),
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Follow-ups",
      value: totalCount,
      icon: "phone_in_talk",
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Pending & Active",
      value: openCount,
      icon: "pending_actions",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "High Priority",
      value: highPriorityCount,
      icon: "priority_high",
      iconWrap: "bg-rose-50 text-rose-500",
    },
    {
      label: "Completed",
      value: completedCount,
      icon: "task_alt",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Add Followup Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Customer Service &amp; AMC Follow-ups
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Track scheduled membrane replacements, AMC renewals, and periodic
            TDS service calls.
          </p>
        </div>

        <Link
          href="/dealer/followups/new"
          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            add_task
          </span>
          <span>Add Followup</span>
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

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
          {["All", "Pending Call", "Scheduled", "In Progress", "Completed"].map(
            (f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  statusFilter === f
                    ? "bg-primary-blue text-white shadow-xs"
                    : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                }`}
              >
                {f}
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
            placeholder="Search customer, task, area..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* Global Reusable DataTable */}
      <DataTable
        data={filteredFollowups}
        columns={columns}
        keyExtractor={(item) => item.id}
        pageSize={10}
        emptyTitle="No matching follow-ups"
        emptyDescription="Add a follow-up reminder or refine your status filters."
      />

      {/* Quick View Follow-up Details Modal */}
      {selectedFollowup && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedFollowup(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <DataTableAvatar
                name={selectedFollowup.customer}
                subtitle={`Follow-up #${selectedFollowup.id}`}
              />
              <button
                type="button"
                onClick={() => setSelectedFollowup(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm pt-3 border-t border-slate-100">
              <div className="col-span-2">
                <span className="text-xs text-slate-400 block">
                  Follow-up Task
                </span>
                <span className="font-semibold text-primary-blue">
                  {selectedFollowup.type}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Due Date</span>
                <span className="font-semibold text-slate-800">
                  {selectedFollowup.date}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Location</span>
                <span className="font-semibold text-slate-800">
                  {selectedFollowup.area}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Priority</span>
                <span
                  className={`inline-flex mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    PRIORITY_BADGE_MAP[selectedFollowup.priority] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {selectedFollowup.priority}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Status</span>
                <span
                  className={`inline-flex mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    STATUS_BADGE_MAP[selectedFollowup.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {selectedFollowup.status}
                </span>
              </div>
              {selectedFollowup.phone && (
                <div className="col-span-2">
                  <span className="text-xs text-slate-400 block">Phone</span>
                  <span className="font-semibold text-slate-800">
                    {selectedFollowup.phone}
                  </span>
                </div>
              )}
              {selectedFollowup.notes && (
                <div className="col-span-2">
                  <span className="text-xs text-slate-400 block">Notes</span>
                  <span className="text-slate-600 text-xs leading-relaxed">
                    {selectedFollowup.notes}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              {selectedFollowup.phone && (
                <a
                  href={`tel:${selectedFollowup.phone}`}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-sm">call</span>
                  Call
                </a>
              )}
              {selectedFollowup.status !== "Completed" && (
                <button
                  type="button"
                  onClick={() => handleMarkCompleted(selectedFollowup)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                  Mark Completed
                </button>
              )}
              <Link
                href={`/dealer/followups/new?id=${encodeURIComponent(
                  selectedFollowup.id
                )}`}
                className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Followup
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

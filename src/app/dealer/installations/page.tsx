"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import { INSTALLATION_QUEUE, type InstallationRecord } from "../dealerData";
import {
  deleteStoredInstallation,
  getStoredInstallations,
  upsertStoredInstallation,
} from "./installationStorage";

const STATUS_BADGE_MAP: Record<string, string> = {
  "Out for Installation": "bg-amber-50 text-amber-700",
  "Parts Dispatched": "bg-blue-50 text-blue-700",
  Scheduled: "bg-slate-100 text-slate-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

export default function DealerInstallationsPage() {
  const [installations, setInstallations] =
    useState<InstallationRecord[]>(INSTALLATION_QUEUE);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedJob, setSelectedJob] = useState<InstallationRecord | null>(
    null
  );

  useEffect(() => {
    setInstallations(getStoredInstallations());
  }, []);

  function handleDelete(job: InstallationRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove installation job "${job.id}" for ${job.customer}?`)
    ) {
      return;
    }
    const updated = deleteStoredInstallation(job.id);
    setInstallations(updated);
    if (selectedJob?.id === job.id) {
      setSelectedJob(null);
    }
  }

  function handleMarkCompleted(job: InstallationRecord) {
    const updatedItem: InstallationRecord = {
      ...job,
      status: "Completed",
      step: 4,
    };
    const updatedList = upsertStoredInstallation(updatedItem);
    setInstallations(updatedList);
    setSelectedJob(updatedItem);
  }

  const totalCount = installations.length;
  const outForInstallCount = installations.filter(
    (i) => i.status === "Out for Installation"
  ).length;
  const dispatchedCount = installations.filter(
    (i) => i.status === "Parts Dispatched"
  ).length;
  const scheduledCount = installations.filter(
    (i) => i.status === "Scheduled"
  ).length;

  const filteredInstallations = installations.filter((ins) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ins.id.toLowerCase().includes(q) ||
      ins.customer.toLowerCase().includes(q) ||
      ins.system.toLowerCase().includes(q) ||
      ins.engineer.toLowerCase().includes(q) ||
      ins.address.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || ins.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns: DataTableColumn<InstallationRecord>[] = [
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
      render: (ins) => (
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            title="View Job Details"
            aria-label={`View job ${ins.id}`}
            onClick={() => setSelectedJob(ins)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-sky-50/90 border border-sky-200/80 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/installations/new?id=${encodeURIComponent(ins.id)}`}
            title="Edit Installation"
            aria-label={`Edit job ${ins.id}`}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-blue-50/90 border border-blue-200/80 text-primary-blue hover:bg-primary-blue hover:text-white hover:border-primary-blue shadow-2xs transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              edit
            </span>
          </Link>

          <button
            type="button"
            title="Delete Job"
            aria-label={`Delete job ${ins.id}`}
            onClick={() => handleDelete(ins)}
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
      key: "jobId",
      header: "Job ID",
      className: "text-xs font-bold text-primary-blue",
      render: (ins) => ins.id,
    },
    {
      key: "customer",
      header: "Customer Name",
      render: (ins, index) => (
        <DataTableAvatar name={ins.customer} index={index} />
      ),
    },
    {
      key: "system",
      header: "RO System",
      className: "text-slate-700 font-medium",
      render: (ins) => ins.system,
    },
    {
      key: "engineer",
      header: "Technician",
      className: "text-slate-600",
      render: (ins) => ins.engineer,
    },
    {
      key: "timeSlot",
      header: "Time Slot",
      className: "text-slate-600",
      render: (ins) => ins.timeSlot,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (ins) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${
            STATUS_BADGE_MAP[ins.status] || "bg-slate-100 text-slate-700"
          }`}
        >
          {ins.status}
        </span>
      ),
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Installations",
      value: totalCount,
      icon: "engineering",
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Out for Install",
      value: outForInstallCount,
      icon: "local_shipping",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "Parts Dispatched",
      value: dispatchedCount,
      icon: "inventory_2",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Scheduled Queue",
      value: scheduledCount,
      icon: "event_available",
      iconWrap: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Add Installation Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Technician Field Installation Pipeline
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time technician tracking, parts dispatch status, and digital
            job sheets.
          </p>
        </div>

        <Link
          href="/dealer/installations/new"
          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            engineering
          </span>
          <span>Add Installation</span>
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
          {[
            "All",
            "Out for Installation",
            "Parts Dispatched",
            "Scheduled",
            "Completed",
          ].map((f) => (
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
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search job #, customer, engineer..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* Global Reusable DataTable */}
      <DataTable
        data={filteredInstallations}
        columns={columns}
        keyExtractor={(ins) => ins.id}
        pageSize={10}
        emptyTitle="No matching installations"
        emptyDescription="Add an installation job or refine your status filter."
      />

      {/* Quick View Job Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <DataTableAvatar
                name={selectedJob.customer}
                subtitle={`Job ${selectedJob.id}`}
              />
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm pt-3 border-t border-slate-100">
              <div className="col-span-2">
                <span className="text-xs text-slate-400 block">RO System</span>
                <span className="font-semibold text-primary-blue">
                  {selectedJob.system}
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-slate-400 block">Address</span>
                <span className="font-medium text-slate-800">
                  {selectedJob.address}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">
                  Assigned Tech
                </span>
                <span className="font-semibold text-slate-800">
                  {selectedJob.engineer}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Time Slot</span>
                <span className="font-semibold text-slate-800">
                  {selectedJob.timeSlot}
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-slate-400 block">Status</span>
                <span
                  className={`inline-flex mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    STATUS_BADGE_MAP[selectedJob.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {selectedJob.status}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              {selectedJob.status !== "Completed" && (
                <button
                  type="button"
                  onClick={() => handleMarkCompleted(selectedJob)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                  Mark Completed
                </button>
              )}
              <Link
                href={`/dealer/installations/new?id=${encodeURIComponent(
                  selectedJob.id
                )}`}
                className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Job
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

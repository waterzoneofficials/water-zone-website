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
  "Out for Installation": "df-pill-amber",
  "Parts Dispatched": "df-pill-blue",
  Scheduled: "df-pill-slate",
  Completed: "df-pill-emerald",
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
      render: (ins) => (
        <div className="df-table-actions">
          <button
            type="button"
            title="View Job Details"
            aria-label={`View job ${ins.id}`}
            onClick={() => setSelectedJob(ins)}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/installations/new?id=${encodeURIComponent(ins.id)}`}
            title="Edit Installation"
            aria-label={`Edit job ${ins.id}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Job"
            aria-label={`Delete job ${ins.id}`}
            onClick={() => handleDelete(ins)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
          </button>
        </div>
      ),
    },
    {
      key: "jobId",
      header: "Job ID",
      className: "df-cell-id",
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
      className: "df-cell-medium",
      render: (ins) => ins.system,
    },
    {
      key: "engineer",
      header: "Technician",
      className: "df-cell-muted",
      render: (ins) => ins.engineer,
    },
    {
      key: "timeSlot",
      header: "Time Slot",
      className: "df-cell-muted",
      render: (ins) => ins.timeSlot,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (ins) => (
        <span
          className={`df-pill ${
            STATUS_BADGE_MAP[ins.status] || "df-pill-slate"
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
      iconWrap: "df-tone-blue",
    },
    {
      label: "Out for Install",
      value: outForInstallCount,
      icon: "local_shipping",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Parts Dispatched",
      value: dispatchedCount,
      icon: "inventory_2",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Scheduled Queue",
      value: scheduledCount,
      icon: "event_available",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">
            Technician Field Installation Pipeline
          </h1>
          <p className="df-header-subtitle">
            Real-time technician tracking, parts dispatch status, and digital
            job sheets.
          </p>
        </div>

        <Link
          href="/dealer/installations/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">
            engineering
          </span>
          <span>Add Installation</span>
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
              className={`df-filter-tab ${
                statusFilter === f ? "df-filter-tab-active" : ""
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search job #, customer, engineer..."
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredInstallations}
        columns={columns}
        keyExtractor={(ins) => ins.id}
        pageSize={10}
        emptyTitle="No matching installations"
        emptyDescription="Add an installation job or refine your status filter."
      />

      {selectedJob && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="df-modal-card df-modal-card-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedJob.customer}
                subtitle={`Job ${selectedJob.id}`}
              />
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-20">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div className="df-modal-col-2">
                <span className="df-modal-label">RO System</span>
                <span className="df-modal-val-primary">
                  {selectedJob.system}
                </span>
              </div>
              <div className="df-modal-col-2">
                <span className="df-modal-label">Address</span>
                <span className="df-modal-val">{selectedJob.address}</span>
              </div>
              <div>
                <span className="df-modal-label">Assigned Tech</span>
                <span className="df-modal-val">{selectedJob.engineer}</span>
              </div>
              <div>
                <span className="df-modal-label">Time Slot</span>
                <span className="df-modal-val">{selectedJob.timeSlot}</span>
              </div>
              <div className="df-modal-col-2">
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedJob.status] || "df-pill-slate"
                  }`}
                >
                  {selectedJob.status}
                </span>
              </div>
            </div>

            <div className="df-modal-footer">
              {selectedJob.status !== "Completed" && (
                <button
                  type="button"
                  onClick={() => handleMarkCompleted(selectedJob)}
                  className="df-btn-outline df-btn-sm"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    check_circle
                  </span>
                  Mark Completed
                </button>
              )}
              <Link
                href={`/dealer/installations/new?id=${encodeURIComponent(
                  selectedJob.id
                )}`}
                className="df-btn-primary df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">edit</span>
                Edit Job
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

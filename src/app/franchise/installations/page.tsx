"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import {
  INITIAL_FRANCHISE_INSTALLATIONS,
  type InstallationRecord,
} from "../franchiseData";
import { franchiseInstallationsStore } from "../franchiseStorage";

const STATUS_BADGE_MAP: Record<string, string> = {
  "Out for Installation": "df-pill-amber",
  "Parts Dispatched": "df-pill-blue",
  Scheduled: "df-pill-slate",
  Completed: "df-pill-emerald",
};

export default function FranchiseInstallationsPage() {
  const [installations, setInstallations] = useState<InstallationRecord[]>(
    INITIAL_FRANCHISE_INSTALLATIONS
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedJob, setSelectedJob] = useState<InstallationRecord | null>(
    null
  );

  useEffect(() => {
    setInstallations(franchiseInstallationsStore.getAll());
  }, []);

  function handleDelete(job: InstallationRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove installation job "${job.id}" for ${job.customer}?`)
    ) {
      return;
    }
    const updated = franchiseInstallationsStore.remove(job.id);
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
    const updatedList = franchiseInstallationsStore.upsert(updatedItem);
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
            href={`/franchise/installations/new?id=${encodeURIComponent(
              ins.id
            )}`}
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
      header: "Scheduled Slot",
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
      label: "Total Active Jobs",
      value: totalCount,
      icon: "engineering",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Out for Installation",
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
      label: "Scheduled Pending",
      value: scheduledCount,
      icon: "calendar_today",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Installations Pipeline</h1>
          <p className="df-header-subtitle">
            Track field dispatch, parts staging, and on-site RO installation
            assignments.
          </p>
        </div>

        <Link
          href="/franchise/installations/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">add_circle</span>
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
          ].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`df-filter-tab ${
                statusFilter === st ? "df-filter-tab-active" : ""
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            placeholder="Search job ID, customer, tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredInstallations}
        columns={columns}
        keyExtractor={(ins) => ins.id}
        emptyTitle="No installation jobs found"
        emptyDescription="No jobs match your filter. Click 'Add Installation' to schedule one."
        emptyIcon="engineering"
      />

      {selectedJob && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedJob(null)}
        >
          <div className="df-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedJob.customer}
                subtitle={`${selectedJob.id} • ${selectedJob.timeSlot}`}
              />
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-18">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div>
                <span className="df-modal-label">RO System</span>
                <span className="df-modal-val-primary">
                  {selectedJob.system}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Assigned Engineer</span>
                <span className="df-modal-val">{selectedJob.engineer}</span>
              </div>
              <div className="df-modal-col-2">
                <span className="df-modal-label">Site Address</span>
                <span className="df-modal-val">{selectedJob.address}</span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedJob.status] || "df-pill-slate"
                  }`}
                >
                  {selectedJob.status}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Stage Progress</span>
                <span className="df-modal-val">
                  Step {selectedJob.step} of 4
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
                href={`/franchise/installations/new?id=${encodeURIComponent(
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

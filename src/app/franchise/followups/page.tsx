"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import {
  INITIAL_FRANCHISE_FOLLOWUPS,
  type FollowupRecord,
} from "../franchiseData";
import { franchiseFollowupsStore } from "../franchiseStorage";

const PRIORITY_BADGE_MAP: Record<FollowupRecord["priority"], string> = {
  High: "df-pill-rose",
  Medium: "df-pill-amber",
  Routine: "df-pill-blue",
};

const STATUS_BADGE_MAP: Record<FollowupRecord["status"], string> = {
  Completed: "df-pill-emerald",
  "In Progress": "df-pill-blue",
  Scheduled: "df-pill-sky",
  "Pending Call": "df-pill-amber",
};

export default function FranchiseFollowupsPage() {
  const [followups, setFollowups] = useState<FollowupRecord[]>(
    INITIAL_FRANCHISE_FOLLOWUPS
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedFollowup, setSelectedFollowup] =
    useState<FollowupRecord | null>(null);

  useEffect(() => {
    setFollowups(franchiseFollowupsStore.getAll());
  }, []);

  function handleDelete(item: FollowupRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove follow-up for "${item.customer}"?`)
    ) {
      return;
    }
    const updated = franchiseFollowupsStore.remove(item.id);
    setFollowups(updated);
    if (selectedFollowup?.id === item.id) {
      setSelectedFollowup(null);
    }
  }

  function handleMarkCompleted(item: FollowupRecord) {
    const updatedItem: FollowupRecord = { ...item, status: "Completed" };
    const updatedList = franchiseFollowupsStore.upsert(updatedItem);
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
      render: (item) => (
        <div className="df-table-actions">
          <button
            type="button"
            title="View Follow-up"
            aria-label={`View follow-up for ${item.customer}`}
            onClick={() => setSelectedFollowup(item)}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </button>

          <Link
            href={`/franchise/followups/new?id=${encodeURIComponent(item.id)}`}
            title="Edit Follow-up"
            aria-label={`Edit follow-up for ${item.customer}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Follow-up"
            aria-label={`Delete follow-up for ${item.customer}`}
            onClick={() => handleDelete(item)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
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
      className: "df-cell-medium",
      render: (item) => item.type,
    },
    {
      key: "date",
      header: "Due Date",
      className: "df-cell-muted",
      render: (item) => item.date,
    },
    {
      key: "area",
      header: "Location",
      className: "df-cell-muted",
      render: (item) => item.area,
    },
    {
      key: "priority",
      header: "Priority",
      align: "center",
      render: (item) => (
        <span
          className={`df-pill-sm ${
            PRIORITY_BADGE_MAP[item.priority] || "df-pill-slate"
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
          className={`df-pill ${
            STATUS_BADGE_MAP[item.status] || "df-pill-slate"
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
      iconWrap: "df-tone-blue",
    },
    {
      label: "Open Actions",
      value: openCount,
      icon: "pending_actions",
      iconWrap: "df-tone-amber",
    },
    {
      label: "High Priority",
      value: highPriorityCount,
      icon: "priority_high",
      iconWrap: "df-tone-rose",
    },
    {
      label: "Completed",
      value: completedCount,
      icon: "task_alt",
      iconWrap: "df-tone-emerald",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Customer Follow-ups</h1>
          <p className="df-header-subtitle">
            Track scheduled membrane replacements, AMC renewals, and service
            callbacks.
          </p>
        </div>

        <Link
          href="/franchise/followups/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">add_call</span>
          <span>Add Follow-up</span>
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
          {["All", "Pending Call", "Scheduled", "In Progress", "Completed"].map(
            (st) => (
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
            )
          )}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            placeholder="Search customer, task, area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredFollowups}
        columns={columns}
        keyExtractor={(item) => item.id}
        emptyTitle="No follow-ups scheduled"
        emptyDescription="Add a new service callback or adjust your status filter."
        emptyIcon="event_busy"
      />

      {selectedFollowup && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedFollowup(null)}
        >
          <div className="df-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedFollowup.customer}
                subtitle={`${selectedFollowup.id} • ${selectedFollowup.area}`}
              />
              <button
                type="button"
                onClick={() => setSelectedFollowup(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-18">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div>
                <span className="df-modal-label">Task</span>
                <span className="df-modal-val">{selectedFollowup.type}</span>
              </div>
              <div>
                <span className="df-modal-label">Due Date</span>
                <span className="df-modal-val">{selectedFollowup.date}</span>
              </div>
              <div>
                <span className="df-modal-label">Priority</span>
                <span
                  className={`df-pill-modal ${
                    PRIORITY_BADGE_MAP[selectedFollowup.priority]
                  }`}
                >
                  {selectedFollowup.priority}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedFollowup.status]
                  }`}
                >
                  {selectedFollowup.status}
                </span>
              </div>
            </div>

            {selectedFollowup.notes && (
              <div className="df-modal-note-block">
                {selectedFollowup.notes}
              </div>
            )}

            <div className="df-modal-footer">
              {selectedFollowup.phone && (
                <a
                  href={`tel:${selectedFollowup.phone}`}
                  className="df-btn-outline df-btn-sm"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    call
                  </span>
                  Call
                </a>
              )}
              {selectedFollowup.status !== "Completed" && (
                <button
                  type="button"
                  onClick={() => handleMarkCompleted(selectedFollowup)}
                  className="df-btn-outline df-btn-sm"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    check_circle
                  </span>
                  Mark Completed
                </button>
              )}
              <Link
                href={`/franchise/followups/new?id=${encodeURIComponent(
                  selectedFollowup.id
                )}`}
                className="df-btn-primary df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">edit</span>
                Edit Task
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

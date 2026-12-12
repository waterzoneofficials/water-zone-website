"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import {
  INITIAL_FRANCHISE_CUSTOMERS,
  type CustomerRecord,
} from "../franchiseData";
import { franchiseCustomersStore } from "../franchiseStorage";

const STATUS_BADGE_MAP: Record<CustomerRecord["status"], string> = {
  Active: "df-pill-emerald",
  Inactive: "df-pill-amber",
  "Filter Due": "df-pill-amber",
  "AMC Expired": "df-pill-rose",
};

export default function FranchiseCustomersPage() {
  const [customers, setCustomers] = useState<CustomerRecord[]>(
    INITIAL_FRANCHISE_CUSTOMERS
  );
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerFilter, setCustomerFilter] = useState<string>("All");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecord | null>(null);

  useEffect(() => {
    setCustomers(franchiseCustomersStore.getAll());
  }, []);

  function handleDelete(cust: CustomerRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove customer "${cust.name}"?`)
    ) {
      return;
    }
    const updated = franchiseCustomersStore.remove(cust.id);
    setCustomers(updated);
    if (selectedCustomer?.id === cust.id) {
      setSelectedCustomer(null);
    }
  }

  const totalCount = customers.length;
  const activeCount = customers.filter((c) => c.status === "Active").length;
  const inactiveCount = customers.filter(
    (c) => c.status === "Inactive" || c.status === "Filter Due"
  ).length;
  const overdueCount = customers.filter(
    (c) => c.status === "AMC Expired"
  ).length;

  const filteredCustomers = customers.filter((c) => {
    const q = customerSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      c.area.toLowerCase().includes(q);
    const matchesFilter =
      customerFilter === "All" || c.status === customerFilter;
    return matchesSearch && matchesFilter;
  });

  const columns: DataTableColumn<CustomerRecord>[] = [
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
      render: (cust) => (
        <div className="df-table-actions">
          <button
            type="button"
            title="View Customer"
            aria-label={`View ${cust.name}`}
            onClick={() => setSelectedCustomer(cust)}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </button>

          <Link
            href={`/franchise/customers/new?id=${encodeURIComponent(cust.id)}`}
            title="Edit Customer"
            aria-label={`Edit ${cust.name}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Customer"
            aria-label={`Delete ${cust.name}`}
            onClick={() => handleDelete(cust)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
          </button>
        </div>
      ),
    },
    {
      key: "name",
      header: "Customer Name",
      render: (cust, index) => (
        <DataTableAvatar name={cust.name} index={index} />
      ),
    },
    {
      key: "phone",
      header: "Phone",
      className: "df-cell-muted",
      render: (cust) => cust.phone,
    },
    {
      key: "email",
      header: "Email",
      className: "df-cell-muted",
      render: (cust) => cust.email || "—",
    },
    {
      key: "location",
      header: "Location",
      className: "df-cell-muted",
      render: (cust) => cust.area,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (cust) => (
        <span
          className={`df-pill ${
            STATUS_BADGE_MAP[cust.status] || "df-pill-slate"
          }`}
        >
          {cust.status}
        </span>
      ),
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Customers",
      value: totalCount,
      icon: "group",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Active",
      value: activeCount,
      icon: "how_to_reg",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Inactive",
      value: inactiveCount,
      icon: "person_off",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Overdue Reminders",
      value: overdueCount,
      icon: "error",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Franchise Customer Directory</h1>
          <p className="df-header-subtitle">
            Manage registered Water Zone RO customers, locations, and service
            status.
          </p>
        </div>

        <Link
          href="/franchise/customers/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">person_add</span>
          <span>Add Customer</span>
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
          {["All", "Active", "Inactive", "Filter Due", "AMC Expired"].map(
            (f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCustomerFilter(f)}
                className={`df-filter-tab ${
                  customerFilter === f ? "df-filter-tab-active" : ""
                }`}
              >
                {f}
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
            placeholder="Search name, phone, area..."
            value={customerSearch}
            onChange={(e) => setCustomerSearch(e.target.value)}
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredCustomers}
        columns={columns}
        keyExtractor={(cust) => cust.id}
        emptyTitle="No customers matched"
        emptyDescription="Try clearing the search query or click 'Add Customer' to register one."
        emptyIcon="person_search"
      />

      {selectedCustomer && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedCustomer(null)}
        >
          <div className="df-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedCustomer.name}
                subtitle={`${selectedCustomer.id} • Installed ${selectedCustomer.installDate}`}
              />
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-18">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div>
                <span className="df-modal-label">Phone Number</span>
                <span className="df-modal-val">{selectedCustomer.phone}</span>
              </div>
              <div>
                <span className="df-modal-label">Email</span>
                <span className="df-modal-val">
                  {selectedCustomer.email || "—"}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Location</span>
                <span className="df-modal-val">{selectedCustomer.area}</span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedCustomer.status]
                  }`}
                >
                  {selectedCustomer.status}
                </span>
              </div>
              <div>
                <span className="df-modal-label">RO Model</span>
                <span className="df-modal-val-primary">
                  {selectedCustomer.model}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Water TDS (Raw → Pure)</span>
                <span className="df-modal-val-emerald">
                  {selectedCustomer.tdsBefore} ppm →{" "}
                  {selectedCustomer.tdsAfter} ppm
                </span>
              </div>
            </div>

            <div className="df-modal-footer">
              <a
                href={`tel:${selectedCustomer.phone}`}
                className="df-btn-outline df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">call</span>
                Call Client
              </a>
              <Link
                href={`/franchise/customers/new?id=${encodeURIComponent(
                  selectedCustomer.id
                )}`}
                className="df-btn-primary df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">edit</span>
                Edit Customer
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

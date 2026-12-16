"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import { DealerApiError } from "@/models/dealerAuth";
import { DealerCustomer } from "@/models/dealerCustomer";
import { dealerApi } from "@/services/dealerApi";

const STATUS_BADGE_MAP: Record<string, string> = {
  active: "df-pill-emerald",
  inactive: "df-pill-amber",
};

function formatStatusLabel(status: string): string {
  if (!status) return "Active";
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export default function DealerCustomersPage() {
  const [customers, setCustomers] = useState<DealerCustomer[]>([]);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerFilter, setCustomerFilter] = useState<string>("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [apiError, setApiError] = useState("");

  const fetchCustomers = useCallback(async () => {
    setIsLoading(true);
    setApiError("");

    try {
      const trimmedSearch = customerSearch.trim();
      const statusParam = customerFilter === "all" ? "" : customerFilter;

      const response = trimmedSearch
        ? await dealerApi.searchCustomers({
            search: trimmedSearch,
            ...(statusParam ? { status: statusParam } : {}),
          })
        : await dealerApi.listCustomers({
            ...(fromDate ? { fromDate } : {}),
            ...(toDate ? { toDate } : {}),
            ...(statusParam ? { status: statusParam } : {}),
          });

      setCustomers(response.data);
    } catch (error) {
      const message =
        error instanceof DealerApiError
          ? error.message
          : "Unable to load customers from API.";
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  }, [customerSearch, customerFilter, fromDate, toDate]);

  useEffect(() => {
    const delayMs = customerSearch.trim() ? 300 : 0;
    const timer = window.setTimeout(() => {
      void fetchCustomers();
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [fetchCustomers, customerSearch]);

  async function handleDelete(cust: DealerCustomer) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove customer "${cust.customerName}"?`)
    ) {
      return;
    }

    setDeletingId(cust.customerId);
    setApiError("");
    try {
      await dealerApi.deleteCustomer(cust.customerId);
      setCustomers((prev) =>
        prev.filter((item) => item.customerId !== cust.customerId)
      );
    } catch (error) {
      const message =
        error instanceof DealerApiError
          ? error.message
          : "Unable to delete customer.";
      setApiError(message);
    } finally {
      setDeletingId(null);
    }
  }

  const totalCount = customers.length;
  const activeCount = customers.filter(
    (c) => c.status.toLowerCase() === "active"
  ).length;
  const inactiveCount = customers.filter(
    (c) => c.status.toLowerCase() === "inactive"
  ).length;
  const altContactCount = customers.filter((c) =>
    Boolean(c.alternateContactNumber.trim())
  ).length;

  const columns: DataTableColumn<DealerCustomer>[] = [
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
          <Link
            href={`/dealer/customers/new?id=${cust.customerId}&mode=view`}
            title="View Customer Details"
            aria-label={`View ${cust.customerName}`}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </Link>

          <Link
            href={`/dealer/customers/new?id=${cust.customerId}`}
            title="Edit Customer"
            aria-label={`Edit ${cust.customerName}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Customer"
            aria-label={`Delete ${cust.customerName}`}
            disabled={deletingId === cust.customerId}
            onClick={() => void handleDelete(cust)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
          </button>
        </div>
      ),
    },
    {
      key: "customerName",
      header: "Customer Name",
      render: (cust, index) => (
        <Link
          href={`/dealer/customers/new?id=${cust.customerId}&mode=view`}
          className="df-cell-link"
        >
          <DataTableAvatar name={cust.customerName} index={index} />
        </Link>
      ),
    },
    {
      key: "contactNumber",
      header: "Contact Number",
      className: "df-cell-muted",
      render: (cust) => cust.contactNumber || "—",
    },
    {
      key: "alternateContactNumber",
      header: "Alt. Contact",
      className: "df-cell-muted",
      render: (cust) => cust.alternateContactNumber || "—",
    },
    {
      key: "email",
      header: "Email",
      className: "df-cell-muted",
      render: (cust) => cust.email || "—",
    },
    {
      key: "address",
      header: "Address",
      className: "df-cell-muted",
      render: (cust) => cust.address || "—",
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (cust) => {
        const key = cust.status.toLowerCase();
        return (
          <span
            className={`df-pill ${STATUS_BADGE_MAP[key] || "df-pill-slate"}`}
          >
            {formatStatusLabel(cust.status)}
          </span>
        );
      },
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
      label: "Alt. Contacts",
      value: altContactCount,
      icon: "contact_phone",
      iconWrap: "df-tone-blue",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Customer Directory</h1>
          <p className="df-header-subtitle">
            Manage registered Water Zone customers, contact details, and status.
          </p>
        </div>

        <Link
          href="/dealer/customers/new"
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

      {apiError && (
        <div className="df-cust-banner-error">
          <div className="df-cust-banner-msg">
            <span className="material-symbols-outlined df-ic-18">error</span>
            <span>{apiError}</span>
          </div>
          <button
            type="button"
            onClick={() => void fetchCustomers()}
            className="df-btn-outline df-btn-sm"
          >
            Retry
          </button>
        </div>
      )}

      <div className="df-toolbar">
        <div className="df-filter-tabs">
          {[
            { id: "all", label: "All" },
            { id: "active", label: "Active" },
            { id: "inactive", label: "Inactive" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCustomerFilter(tab.id)}
              className={`df-filter-tab ${
                customerFilter === tab.id ? "df-filter-tab-active" : ""
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="df-cust-toolbar-controls">
          <div className="df-date-range-group">
            <label className="df-date-field">
              <span className="df-date-label">From</span>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="df-date-input"
              />
            </label>
            <label className="df-date-field">
              <span className="df-date-label">To</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="df-date-input"
              />
            </label>
            {(fromDate || toDate) && (
              <button
                type="button"
                onClick={() => {
                  setFromDate("");
                  setToDate("");
                }}
                className="df-btn-outline df-btn-sm"
              >
                Clear Dates
              </button>
            )}
          </div>

          <div className="df-search-wrap">
            <span className="material-symbols-outlined df-search-icon">
              search
            </span>
            <input
              type="text"
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
              placeholder="Search customer name..."
              className="df-search-input"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="df-loading-box">Loading customers...</div>
      ) : (
        <DataTable
          data={customers}
          columns={columns}
          keyExtractor={(cust) => String(cust.customerId || cust.contactNumber)}
          pageSize={10}
          emptyTitle="No matching customers"
          emptyDescription="Add a customer or refine your date, status, or search filters."
        />
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import { INITIAL_CUSTOMERS, type CustomerRecord } from "../dealerData";
import { deleteStoredCustomer, getStoredCustomers } from "./customerStorage";

const STATUS_BADGE_MAP: Record<CustomerRecord["status"], string> = {
  Active: "bg-emerald-50 text-emerald-700",
  Inactive: "bg-amber-50 text-amber-700",
  "Filter Due": "bg-amber-50 text-amber-700",
  "AMC Expired": "bg-rose-50 text-rose-700",
};

export default function DealerCustomersPage() {
  const [customers, setCustomers] =
    useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerFilter, setCustomerFilter] = useState<string>("All");
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecord | null>(null);

  useEffect(() => {
    setCustomers(getStoredCustomers());
  }, []);

  function handleDelete(cust: CustomerRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove customer "${cust.name}"?`)
    ) {
      return;
    }
    const updated = deleteStoredCustomer(cust.id);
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
      render: (cust) => (
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            title="View Customer"
            aria-label={`View ${cust.name}`}
            onClick={() => setSelectedCustomer(cust)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-sky-50/90 border border-sky-200/80 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/customers/new?id=${encodeURIComponent(cust.id)}`}
            title="Edit Customer"
            aria-label={`Edit ${cust.name}`}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-blue-50/90 border border-blue-200/80 text-primary-blue hover:bg-primary-blue hover:text-white hover:border-primary-blue shadow-2xs transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              edit
            </span>
          </Link>

          <button
            type="button"
            title="Delete Customer"
            aria-label={`Delete ${cust.name}`}
            onClick={() => handleDelete(cust)}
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
      key: "name",
      header: "Customer Name",
      render: (cust, index) => (
        <DataTableAvatar name={cust.name} index={index} />
      ),
    },
    {
      key: "phone",
      header: "Phone",
      className: "text-slate-600",
      render: (cust) => cust.phone,
    },
    {
      key: "email",
      header: "Email",
      className: "text-slate-600",
      render: (cust) => cust.email || "—",
    },
    {
      key: "location",
      header: "Location",
      className: "text-slate-600",
      render: (cust) => cust.area,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (cust) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${
            STATUS_BADGE_MAP[cust.status] || "bg-slate-100 text-slate-700"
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
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active",
      value: activeCount,
      icon: "how_to_reg",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Inactive",
      value: inactiveCount,
      icon: "person_off",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "Overdue Reminders",
      value: overdueCount,
      icon: "error",
      iconWrap: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Add Customer Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Customer Directory
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage registered Water Zone RO customers, locations, and service
            status.
          </p>
        </div>

        <Link
          href="/dealer/customers/new"
          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            person_add
          </span>
          <span>Add Customer</span>
        </Link>
      </div>

      {/* 4 Summary Metric Cards (Matching Screenshot Style) */}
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
          {["All", "Active", "Inactive", "Filter Due", "AMC Expired"].map(
            (f) => (
              <button
                key={f}
                type="button"
                onClick={() => setCustomerFilter(f)}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                  customerFilter === f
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
            value={customerSearch}
            onChange={(e) => setCustomerSearch(e.target.value)}
            placeholder="Search name, phone, email, area..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* Global Reusable DataTable */}
      <DataTable
        data={filteredCustomers}
        columns={columns}
        keyExtractor={(cust) => cust.id}
        pageSize={10}
        emptyTitle="No matching customers"
        emptyDescription="Add a customer or refine your search filters."
      />

      {/* Quick View Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <DataTableAvatar
                name={selectedCustomer.name}
                subtitle={selectedCustomer.id}
              />
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm pt-3 border-t border-slate-100">
              <div>
                <span className="text-xs text-slate-400 block">Phone</span>
                <span className="font-semibold text-slate-800">
                  {selectedCustomer.phone}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Email</span>
                <span className="font-semibold text-slate-800 break-all">
                  {selectedCustomer.email || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Location</span>
                <span className="font-semibold text-slate-800">
                  {selectedCustomer.area}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Status</span>
                <span
                  className={`inline-flex mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    STATUS_BADGE_MAP[selectedCustomer.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {selectedCustomer.status}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">RO Model</span>
                <span className="font-semibold text-primary-blue">
                  {selectedCustomer.model}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">
                  Purity Ratio
                </span>
                <span className="text-xs font-bold text-emerald-700">
                  {selectedCustomer.tdsBefore} → {selectedCustomer.tdsAfter} PPM
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <a
                href={`tel:${selectedCustomer.phone}`}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">call</span>
                Call Client
              </a>
              <Link
                href={`/dealer/customers/new?id=${encodeURIComponent(
                  selectedCustomer.id
                )}`}
                className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Customer
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

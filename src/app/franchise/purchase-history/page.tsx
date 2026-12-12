"use client";

import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import {
  INITIAL_PURCHASE_HISTORY,
  type PurchaseHistoryRecord,
  type PurchaseOrderStatus,
} from "../franchiseData";
import { franchisePurchasesStore } from "../franchiseStorage";

const STATUS_BADGE_MAP: Record<PurchaseOrderStatus, string> = {
  Delivered: "df-pill-emerald",
  "In Transit": "df-pill-blue",
  Processing: "df-pill-amber",
};

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function FranchisePurchaseHistoryPage() {
  const [purchases, setPurchases] = useState<PurchaseHistoryRecord[]>(
    INITIAL_PURCHASE_HISTORY
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] =
    useState<PurchaseHistoryRecord | null>(null);
  const [exportMessage, setExportMessage] = useState(false);

  useEffect(() => {
    setPurchases(franchisePurchasesStore.getAll());
  }, []);

  const totalOrders = purchases.length;
  const totalUnits = purchases.reduce((sum, p) => sum + p.quantity, 0);
  const totalSpend = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
  const deliveredOrders = purchases.filter(
    (p) => p.status === "Delivered"
  ).length;

  const filteredPurchases = purchases.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.poNumber.toLowerCase().includes(q) ||
      item.productName.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function handleExportCsv() {
    const headers = [
      "PO Number",
      "Product Name",
      "SKU",
      "Category",
      "Quantity",
      "Purchase Date",
      "Unit Price (INR)",
      "Total Amount (INR)",
      "Status",
    ];
    const rows = filteredPurchases.map((p) => [
      p.poNumber,
      p.productName,
      p.sku,
      p.category,
      `${p.quantity} ${p.unitLabel}`,
      p.purchaseDate,
      p.unitPrice,
      p.totalAmount,
      p.status,
    ]);
    const csvContent = [headers, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "waterzone-franchise-purchase-history.csv";
    link.click();
    URL.revokeObjectURL(url);

    setExportMessage(true);
    setTimeout(() => setExportMessage(false), 3000);
  }

  const columns: DataTableColumn<PurchaseHistoryRecord>[] = [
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
      className: "df-col-actions-narrow",
      headerClassName: "df-col-actions-narrow",
      render: (item) => (
        <button
          type="button"
          title="View Purchase Details"
          aria-label={`View purchase order ${item.poNumber}`}
          onClick={() => setSelectedOrder(item)}
          className="df-action-btn df-action-view"
        >
          <span className="material-symbols-outlined df-ic-14">visibility</span>
        </button>
      ),
    },
    {
      key: "poNumber",
      header: "PO / Order No",
      className: "df-cell-id",
      render: (item) => item.poNumber,
    },
    {
      key: "productName",
      header: "Product Name",
      render: (item, index) => (
        <DataTableAvatar
          name={item.productName}
          index={index}
          subtitle={`${item.sku} • ${item.category}`}
        />
      ),
    },
    {
      key: "quantity",
      header: "Quantity",
      align: "center",
      className: "df-cell-strong",
      render: (item) => `${item.quantity} ${item.unitLabel}`,
    },
    {
      key: "purchaseDate",
      header: "Purchase Date",
      className: "df-cell-muted",
      render: (item) => item.purchaseDate,
    },
    {
      key: "unitPrice",
      header: "Price (Unit)",
      align: "right",
      className: "df-cell-medium",
      render: (item) => formatCurrency(item.unitPrice),
    },
    {
      key: "totalAmount",
      header: "Total Amount",
      align: "right",
      className: "df-cell-bold",
      render: (item) => formatCurrency(item.totalAmount),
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
      label: "Admin Orders",
      value: totalOrders,
      icon: "shopping_bag",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Total Qty Purchased",
      value: `${totalUnits} Units`,
      icon: "inventory_2",
      iconWrap: "df-tone-indigo",
    },
    {
      label: "Total Spend (Admin)",
      value: formatCurrency(totalSpend),
      icon: "payments",
      iconWrap: "df-tone-purple",
    },
    {
      label: "Delivered Batches",
      value: deliveredOrders,
      icon: "local_shipping",
      iconWrap: "df-tone-emerald",
    },
  ];

  return (
    <div className="df-page">
      {/* Page Header Card */}
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Admin Purchase History</h1>
          <p className="df-header-subtitle">
            Products, RO systems, and OEM spares purchased by the Franchise from
            Water Zone Admin.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="df-btn-primary df-btn-header-csv"
        >
          <span className="material-symbols-outlined df-ic-18">download</span>
          <span>Export CSV</span>
        </button>
      </div>

      {exportMessage && (
        <div className="df-toast-success">
          <div className="df-toast-left">
            <span className="material-symbols-outlined df-ic-16 df-ic-emerald">
              check_circle
            </span>
            <span>Purchase history ledger exported successfully.</span>
          </div>
        </div>
      )}

      {/* 4 Summary Metric Cards */}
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

      {/* Status Filter Pills & Search */}
      <div className="df-toolbar">
        <div className="df-filter-tabs">
          {["All", "Delivered", "In Transit", "Processing"].map((st) => (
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

        <div className="df-search-wrap-wide">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            placeholder="Search product name, PO, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="df-search-input"
          />
        </div>
      </div>

      {/* Purchase History Table */}
      <DataTable
        data={filteredPurchases}
        columns={columns}
        keyExtractor={(item) => item.id}
        minWidthClassName="min-w-[920px]"
        emptyTitle="No purchase records found"
        emptyDescription="Try clearing your search input or switching the delivery status filter."
        emptyIcon="shopping_bag"
      />

      {/* Purchase Order Detail Modal */}
      {selectedOrder && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedOrder(null)}
        >
          <div className="df-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedOrder.productName}
                subtitle={`${selectedOrder.poNumber} • SKU ${selectedOrder.sku}`}
              />
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-18">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div>
                <span className="df-modal-label">Supplier Hub</span>
                <span className="df-modal-val">{selectedOrder.supplier}</span>
              </div>
              <div>
                <span className="df-modal-label">Purchase Date</span>
                <span className="df-modal-val">
                  {selectedOrder.purchaseDate}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Quantity</span>
                <span className="df-modal-val">
                  {selectedOrder.quantity} {selectedOrder.unitLabel}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Unit Price</span>
                <span className="df-modal-val">
                  {formatCurrency(selectedOrder.unitPrice)}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Total Amount</span>
                <span className="df-modal-val-lg-primary">
                  {formatCurrency(selectedOrder.totalAmount)}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedOrder.status]
                  }`}
                >
                  {selectedOrder.status}
                </span>
              </div>
              <div className="df-modal-col-2">
                <span className="df-modal-label">Payment Reference</span>
                <span className="df-modal-val">{selectedOrder.paymentRef}</span>
              </div>
            </div>

            {selectedOrder.notes && (
              <div className="df-modal-note-block">{selectedOrder.notes}</div>
            )}

            <div className="df-modal-footer">
              <button
                type="button"
                onClick={() => window.print()}
                className="df-btn-outline df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">
                  print
                </span>
                Print PO Receipt
              </button>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="df-btn-primary df-btn-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DealerApiError } from "@/models/dealerAuth";
import {
  DealerCustomer,
  type DealerCustomerStatus,
} from "@/models/dealerCustomer";
import { dealerApi } from "@/services/dealerApi";

const STATUS_OPTIONS: { value: DealerCustomerStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

function formatDateTime(value: string): string {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function CustomerFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const modeParam = searchParams.get("mode");
  const parsedId = idParam ? Number(idParam) : 0;
  const hasCustomerId = Number.isFinite(parsedId) && parsedId > 0;
  const isViewOnly = hasCustomerId && modeParam === "view";

  const [customerDetails, setCustomerDetails] = useState<DealerCustomer | null>(
    null
  );
  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [alternateContactNumber, setAlternateContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<DealerCustomerStatus>("active");

  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hasCustomerId) {
      return;
    }

    let cancelled = false;
    async function loadDetails() {
      setIsLoadingDetails(true);
      setError("");
      try {
        const res = await dealerApi.getCustomerDetails(parsedId);
        if (cancelled) return;

        if (res.data) {
          setCustomerDetails(res.data);
          setCustomerName(res.data.customerName);
          setContactNumber(res.data.contactNumber);
          setEmail(res.data.email);
          setAlternateContactNumber(res.data.alternateContactNumber);
          setAddress(res.data.address);
          setStatus(res.data.status || "active");
        } else {
          setError("Customer details not found.");
        }
      } catch (err) {
        if (cancelled) return;
        const message =
          err instanceof DealerApiError
            ? err.message
            : "Unable to load customer details from API.";
        setError(message);
      } finally {
        if (!cancelled) {
          setIsLoadingDetails(false);
        }
      }
    }

    void loadDetails();
    return () => {
      cancelled = true;
    };
  }, [hasCustomerId, parsedId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !contactNumber.trim() || !address.trim()) {
      setError(
        "Please fill in Customer Name, Contact Number, and Address."
      );
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      if (hasCustomerId) {
        await dealerApi.updateCustomer({
          customerId: parsedId,
          customerName: customerName.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim(),
          alternateContactNumber: alternateContactNumber.trim(),
          address: address.trim(),
          status,
        });
      } else {
        await dealerApi.addCustomer({
          customerName: customerName.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim(),
          alternateContactNumber: alternateContactNumber.trim(),
          address: address.trim(),
          status,
        });
      }

      router.push("/dealer/customers");
    } catch (err) {
      const message =
        err instanceof DealerApiError
          ? err.message
          : "Unable to save customer. Please check your details and try again.";
      setError(message);
      setIsSubmitting(false);
    }
  }

  const pageTitle = isViewOnly
    ? "Customer Details"
    : hasCustomerId
      ? "Edit Customer Profile"
      : "Add New Customer";

  const pageSubtitle = isViewOnly
    ? `Viewing full API profile details for customer #${parsedId}.`
    : hasCustomerId
      ? `Review details and update customer record #${parsedId}.`
      : "Register a new Water Zone customer via Customers API.";

  return (
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/dealer/customers" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Customer List</span>
          </Link>
          <h1 className="df-header-title">{pageTitle}</h1>
          <p className="df-header-subtitle">{pageSubtitle}</p>
        </div>

        {isViewOnly && customerDetails && (
          <Link
            href={`/dealer/customers/new?id=${customerDetails.customerId}`}
            className="df-btn-primary df-btn-header-action"
          >
            <span className="material-symbols-outlined df-ic-18">edit</span>
            <span>Edit Customer</span>
          </Link>
        )}
      </div>

      {isLoadingDetails && (
        <div className="df-loading-box">Loading customer details...</div>
      )}

      {isViewOnly && error && (
        <div className="df-form-error">
          <span className="material-symbols-outlined df-ic-16">error</span>
          <span>{error}</span>
        </div>
      )}

      {!isLoadingDetails && hasCustomerId && customerDetails && (
        <section className="df-cust-detail-card">
          <div className="df-cust-detail-head">
            <div className="df-cust-detail-identity">
              <div className="df-cust-detail-avatar">
                {(customerDetails.customerName || "WZ")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h2 className="df-cust-detail-name">
                  {customerDetails.customerName || "Unnamed Customer"}
                </h2>
                <p className="df-cust-detail-sub">
                  Customer ID: #{customerDetails.customerId}
                </p>
              </div>
            </div>

            <span
              className={`df-pill ${
                customerDetails.isActive ? "df-pill-emerald" : "df-pill-amber"
              }`}
            >
              {customerDetails.status.toUpperCase()}
            </span>
          </div>

          <div className="df-cust-detail-grid">
            <div className="df-cust-detail-item">
              <span className="df-cust-detail-label">Contact Number</span>
              <span className="df-cust-detail-val">
                {customerDetails.contactNumber || "—"}
              </span>
            </div>

            <div className="df-cust-detail-item">
              <span className="df-cust-detail-label">
                Alternate Contact Number
              </span>
              <span className="df-cust-detail-val">
                {customerDetails.alternateContactNumber || "—"}
              </span>
            </div>

            <div className="df-cust-detail-item">
              <span className="df-cust-detail-label">Email Address</span>
              <span className="df-cust-detail-val">
                {customerDetails.email || "—"}
              </span>
            </div>

            <div className="df-cust-detail-item df-cust-detail-item-wide">
              <span className="df-cust-detail-label">Address</span>
              <span className="df-cust-detail-val">
                {customerDetails.address || "—"}
              </span>
            </div>

            {customerDetails.createdAt && (
              <div className="df-cust-detail-item">
                <span className="df-cust-detail-label">Created At</span>
                <span className="df-cust-detail-val">
                  {formatDateTime(customerDetails.createdAt)}
                </span>
              </div>
            )}

            {customerDetails.updatedAt && (
              <div className="df-cust-detail-item">
                <span className="df-cust-detail-label">Last Updated</span>
                <span className="df-cust-detail-val">
                  {formatDateTime(customerDetails.updatedAt)}
                </span>
              </div>
            )}
          </div>

          {isViewOnly && (
            <div className="df-cust-detail-actions">
              {customerDetails.contactNumber && (
                <a
                  href={`tel:${customerDetails.contactNumber}`}
                  className="df-btn-outline df-btn-md"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    call
                  </span>
                  <span>Call Customer</span>
                </a>
              )}
              {customerDetails.email && (
                <a
                  href={`mailto:${customerDetails.email}`}
                  className="df-btn-outline df-btn-md"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    mail
                  </span>
                  <span>Email Customer</span>
                </a>
              )}
              <Link
                href={`/dealer/customers/new?id=${customerDetails.customerId}`}
                className="df-btn-primary df-btn-md"
              >
                <span className="material-symbols-outlined df-ic-15">edit</span>
                <span>Edit Details</span>
              </Link>
            </div>
          )}
        </section>
      )}

      {!isViewOnly && (
        <form onSubmit={handleSubmit} className="df-form-card">
          {error && (
            <div className="df-form-error">
              <span className="material-symbols-outlined df-ic-16">error</span>
              <span>{error}</span>
            </div>
          )}

          <div className="df-form-grid">
            <div>
              <label className="df-field-label">
                Customer Name <span className="df-required">*</span>
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g., Ramesh Kumar"
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">
                Contact Number <span className="df-required">*</span>
              </label>
              <input
                type="tel"
                required
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="e.g., 9876543210"
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., ramesh@example.com"
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">Alternate Contact Number</label>
              <input
                type="tel"
                value={alternateContactNumber}
                onChange={(e) => setAlternateContactNumber(e.target.value)}
                placeholder="e.g., 9876543211"
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">Account Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="df-select"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="df-form-span-2">
              <label className="df-field-label">
                Address <span className="df-required">*</span>
              </label>
              <textarea
                rows={3}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g., 12 Anna Nagar, Chennai"
                className="df-textarea"
              />
            </div>
          </div>

          <div className="df-form-actions">
            <Link href="/dealer/customers" className="df-btn-outline df-btn-md">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting || isLoadingDetails}
              className="df-btn-primary df-btn-lg"
            >
              <span className="material-symbols-outlined df-ic-18">
                {hasCustomerId ? "save" : "person_add"}
              </span>
              <span>
                {isSubmitting
                  ? "Saving..."
                  : hasCustomerId
                    ? "Update Customer"
                    : "Save Customer"}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default function AddCustomerPage() {
  return (
    <Suspense
      fallback={
        <div className="df-loading-box">Loading customer form...</div>
      }
    >
      <CustomerFormContent />
    </Suspense>
  );
}

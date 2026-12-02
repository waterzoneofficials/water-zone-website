"use client";

import { DealerLoginView } from "../layout";

export default function DealerLoginPage() {
  return (
    <div className="min-h-screen w-full">
      <DealerLoginView
        onSuccess={() => {
          sessionStorage.setItem("wz_dealer_auth", "true");
          window.location.href = "/dealer/dashboard";
        }}
      />
    </div>
  );
}

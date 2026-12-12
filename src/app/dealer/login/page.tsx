"use client";

import { DealerLoginView } from "../layout";

export default function DealerLoginPage() {
  return (
    <div className="df-login-page">
      <DealerLoginView
        onSuccess={() => {
          sessionStorage.setItem("wz_dealer_auth", "true");
          window.location.href = "/dealer/dashboard";
        }}
      />
    </div>
  );
}

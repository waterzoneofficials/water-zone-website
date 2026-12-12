"use client";

import { DealerLoginView } from "../layout";

export default function DealerLoginPage() {
  return (
    <div className="df-login-page">
      <DealerLoginView
        onSuccess={() => {
          window.location.href = "/dealer/dashboard";
        }}
      />
    </div>
  );
}

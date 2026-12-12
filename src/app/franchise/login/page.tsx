"use client";

import { FranchiseLoginView } from "../layout";
import { setFranchiseSession } from "../franchiseStorage";

export default function FranchiseLoginPage() {
  return (
    <div className="df-login-page">
      <FranchiseLoginView
        onSuccess={() => {
          setFranchiseSession("franchise@waterzone.in");
          window.location.href = "/franchise/dashboard";
        }}
      />
    </div>
  );
}

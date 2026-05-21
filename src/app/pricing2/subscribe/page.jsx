"use client";

import { useState } from "react";

export default function SubscribePage() {
  const [isLoading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);

    const response = await fetch("/api/cashfree/createOrder", {
      method: "POST",
      body: JSON.stringify({ userId: "USER_ID", plan: "PRO", amount: 100 }),
    });

    const data = await response.json();
    if (data.success) {
      window.location.href = data.orderUrl; // Redirect to Cashfree payment page
    } else {
      alert("Failed to initiate subscription");
    }

    setLoading(false);
  };

  return (
    <div>
      <h1>Subscribe</h1>
      <button onClick={handleSubscribe} disabled={isLoading}>
        {isLoading ? "Processing..." : "Subscribe Now"}
      </button>
    </div>
  );
}

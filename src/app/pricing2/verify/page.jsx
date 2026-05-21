"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isVerifying, setVerifying] = useState(true);

  useEffect(() => {
    const verifyPayment = async () => {
      const orderId = searchParams.get("orderId");
      const paymentStatus = searchParams.get("paymentStatus");

      const response = await fetch("/api/cashfree/verifyPayment", {
        method: "POST",
        body: JSON.stringify({ orderId, paymentStatus }),
      });

      const data = await response.json();
      if (data.success) {
        router.push("/pricing?status=success");
      } else {
        router.push("/pricing?status=failure");
      }

      setVerifying(false);
    };

    verifyPayment();
  }, [searchParams, router]);

  return (
    <div>
      <h1>{isVerifying ? "Verifying Payment..." : "Subscription Status"}</h1>
    </div>
  );
}

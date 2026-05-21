import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { CashfreeSDK } from "cashfree-sdk";

const prisma = new PrismaClient();

export async function POST(req ) {
  const { userId, plan, amount } = await req.json();

  // Initialize Cashfree SDK
  const cashfree = new CashfreeSDK({
    appId: process.env.CASHFREE_APP_ID,
    secretKey: process.env.CASHFREE_SECRET_KEY,
    environment: process.env.CASHFREE_ENVIRONMENT,
  });

  const orderId = `order_${Date.now()}`;
  const order = await cashfree.orders.createOrder({
    orderId,
    orderAmount: amount,
    customerEmail: "user@example.com", // Fetch from user
    customerPhone: "9999999999", // Placeholder for now
    returnUrl: "https://your-site.com/pricing/verify",
  });

  // Save to DB
  await prisma.transaction.create({
    data: {
      id: orderId,
      userId,
      subscriptionId: "", // Empty for now
      amount,
      provider: "CASHFREE",
      status: "PENDING",
    },
  });

  return NextResponse.json({ success: true, orderUrl: order.paymentLink });
}

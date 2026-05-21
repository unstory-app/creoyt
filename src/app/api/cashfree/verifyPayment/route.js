import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req) {
  const { orderId, paymentStatus } = await req.json();

  if (paymentStatus === "SUCCESS") {
    // Update the transaction and subscription
    const transaction = await prisma.transaction.update({
      where: { id: orderId },
      data: { status: "COMPLETED" },
    });

    const subscription = await prisma.subscription.create({
      data: {
        userId: transaction.userId,
        plan: "PRO", // Customize as needed
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
        status: "ACTIVE",
      },
    });

    return NextResponse.json({ success: true, subscription });
  }

  return NextResponse.json({ success: false });
}
